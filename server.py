"""Small API backend for the Ajrumiyyah Pro chatbot."""

import os
import logging
import json
import re
import time
import threading
import uuid
from collections import OrderedDict, defaultdict, deque
from pathlib import Path
from typing import Annotated, Literal

from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, HTMLResponse, Response, StreamingResponse
from google import genai
from google.genai import types
from pydantic import BaseModel, Field


app = FastAPI(title="Ajrumiyyah Pro Chat API")
logger = logging.getLogger(__name__)
gemini_api_key = os.getenv("GEMINI_API_KEY", "").strip().strip('"').strip("'")
if not gemini_api_key:
    # Materi, latihan, dan flashcard tetap bisa dipakai tanpa kunci Gemini.
    # Hanya /api/chat yang menjawab 503 sampai kuncinya diatur.
    logger.warning("GEMINI_API_KEY belum diatur; Ustadz AI dinonaktifkan sementara.")
client = (
    genai.Client(
        api_key=gemini_api_key,
        http_options=types.HttpOptions(
            api_version="v1",
            timeout=20_000,
            retry_options=types.HttpRetryOptions(
                attempts=1,
                initial_delay=0.5,
                max_delay=1.0,
                http_status_codes=[408, 429, 500, 502, 503, 504],
            ),
        ),
    )
    if gemini_api_key
    else None
)
model = os.getenv("GEMINI_MODEL", "gemini-3.8-flash").strip()
fallback_model = os.getenv("GEMINI_FALLBACK_MODEL", "gemini-3.5-flash-lite").strip()

# The HTML is served from this app, so same-origin requests need no CORS.
# Add exact origins to CHAT_ALLOWED_ORIGINS only if hosting the frontend elsewhere.
allowed_origins = [
    origin.strip()
    for origin in os.getenv("CHAT_ALLOWED_ORIGINS", "").split(",")
    if origin.strip()
]
if allowed_origins:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=allowed_origins,
        allow_methods=["POST"],
        allow_headers=["Content-Type"],
        expose_headers=["X-Chat-Request-ID"],
    )

RATE_LIMIT = 10
RATE_WINDOW_SECONDS = 60
requests_by_ip: dict[str, deque[float]] = defaultdict(deque)
CACHE_TTL_SECONDS = 15 * 60
CACHE_MAX_ENTRIES = 256
answer_cache: OrderedDict[str, tuple[float, str]] = OrderedDict()
answer_cache_lock = threading.Lock()


def cache_key(message: str) -> str:
    """Normalize whitespace and case so simple variants share a cached answer."""
    return re.sub(r"\s+", " ", message).strip().casefold()


def get_cached_answer(key: str) -> str | None:
    now = time.monotonic()
    with answer_cache_lock:
        cached = answer_cache.get(key)
        if cached is None:
            return None
        expires_at, answer = cached
        if expires_at <= now:
            del answer_cache[key]
            return None
        answer_cache.move_to_end(key)
        return answer


def store_cached_answer(key: str, answer: str) -> None:
    with answer_cache_lock:
        answer_cache[key] = (time.monotonic() + CACHE_TTL_SECONDS, answer)
        answer_cache.move_to_end(key)
        while len(answer_cache) > CACHE_MAX_ENTRIES:
            answer_cache.popitem(last=False)


def ndjson_event(**event: str | bool) -> str:
    return json.dumps(event, ensure_ascii=False) + "\n"


def error_status(exc: Exception) -> str:
    status_code = getattr(exc, "status_code", None) or getattr(exc, "code", None)
    return str(status_code) if status_code is not None else ""


def is_timeout_error(exc: Exception) -> bool:
    detail = str(exc).upper()
    return (
        error_status(exc) in {"408", "504"}
        or "DEADLINE_EXCEEDED" in detail
        or "timeout" in type(exc).__name__.lower()
        or "TIMED OUT" in detail
    )


# Pesan untuk pengguna sengaja formal dan tidak menyebut penyedia, nama model,
# kode galat, atau rincian teknis lain. Rincian itu hanya dicatat di log server.
BUSY_MESSAGE = (
    "Mohon maaf, Ustadz AI sedang melayani banyak pertanyaan sehingga belum dapat "
    "menjawab saat ini. Silakan coba kembali beberapa saat lagi."
)
UNAVAILABLE_MESSAGE = (
    "Mohon maaf, Ustadz AI untuk sementara belum dapat digunakan. "
    "Materi, latihan, dan kartu hafalan tetap dapat dipakai seperti biasa."
)
EMPTY_ANSWER_MESSAGE = (
    "Mohon maaf, Ustadz AI belum dapat menyusun jawaban. "
    "Silakan ajukan pertanyaan Anda sekali lagi."
)


def model_error_message(exc: Exception) -> str:
    """Pesan formal untuk pengguna; tidak pernah memuat nama penyedia atau rincian teknis."""
    detail = str(exc).upper()
    if error_status(exc) in {"400", "401", "403", "404"} or "PERMISSION_DENIED" in detail or "API KEY" in detail:
        return UNAVAILABLE_MESSAGE
    # Sibuk, kuota habis, waktu habis, atau galat server lainnya.
    return BUSY_MESSAGE


def should_try_fallback(exc: Exception) -> bool:
    detail = str(exc).upper()
    return (
        error_status(exc) in {"429", "500", "502", "503", "504"}
        or "RESOURCE_EXHAUSTED" in detail
        or "UNAVAILABLE" in detail
        or "INTERNAL" in detail
        or is_timeout_error(exc)
    )


class ChatHistoryMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=3000)


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=20000)
    history: list[ChatHistoryMessage] = Field(default_factory=list, max_length=12)
    # Bab yang dikenali dari pertanyaan; matannya dipakai sebagai pijakan jawaban.
    babs: list[Annotated[str, Field(pattern=r"^bab-\d{2}$")]] = Field(default_factory=list, max_length=3)


BASE_DIR = Path(__file__).resolve().parent
HTML_PATH = BASE_DIR / "ajrumiyyah-pro.html"
MATERI_PATH = BASE_DIR / "js" / "data-materi.js"
CHAPTER_PATTERN = re.compile(
    r"\{ id:'(bab-\d{2})', num:'(\d{2})', title:'((?:[^'\\]|\\.)*)'[^\n]*\n"
    r"\s+matn:\[(.*)\],?\s*\n"
    r"\s+terjemah:'((?:[^'\\]|\\.)*)'"
)
JS_STRING = re.compile(r"'((?:[^'\\]|\\.)*)'")
HTML_TAG = re.compile(r"<[^>]+>")
_chapter_sources: dict[str, str] | None = None


def js_unescape(value: str) -> str:
    return re.sub(r"\\(.)", r"\1", value)


def plain_text(value: str) -> str:
    text = HTML_TAG.sub(" ", value).replace("&nbsp;", " ")
    return re.sub(r"\s+", " ", text).strip()


def chapter_sources() -> dict[str, str]:
    """Matan dan terjemah tiap bab, dibaca sekali dari data materi aplikasi."""
    global _chapter_sources
    if _chapter_sources is None:
        sources: dict[str, str] = {}
        path = MATERI_PATH if MATERI_PATH.is_file() else HTML_PATH
        try:
            text = path.read_text(encoding="utf-8")
        except OSError:
            logger.warning("Data materi tidak terbaca; Ustadz AI menjawab tanpa matan.")
            text = ""
        for match in CHAPTER_PATTERN.finditer(text):
            bab_id, num, title, matn, terjemah = match.groups()
            lines = [js_unescape(item) for item in JS_STRING.findall(matn)]
            parts = [f"Bab {num} — {js_unescape(title)}"]
            if lines:
                parts.append("Matan: " + " ".join(lines))
            translation = plain_text(js_unescape(terjemah))
            if translation:
                parts.append("Terjemah: " + translation)
            sources[bab_id] = "\n".join(parts)
        _chapter_sources = sources
    return _chapter_sources


# Cara menghitung daftar yang mudah keliru, mengikuti matan dan At-Tuhfah as-Saniyyah
# (sama dengan penjelasan di js/data-materi.js).
COUNT_NOTES = {
    "bab-06": (
        "Cara menghitung: nawashib ada sepuluh, dan الْجَوَابُ بِالْفَاءِ، وَالْوَاوِ، وَأَوْ "
        "dihitung tiga (fa', wawu, dan au). Jawazim ada delapan belas, dari لَمْ sampai "
        "كَيْفَمَا. وَإِذَا فِي الشِّعْرِ خَاصَّةً adalah tambahan matan di luar delapan belas "
        "itu: tulis sebagai catatan tanpa nomor sesudah daftar, jangan diberi nomor 19."
    ),
    "bab-16": (
        "Cara menghitung lima belas menurut At-Tuhfah as-Saniyyah: zharaf zaman dan zharaf "
        "makan dihitung satu, khabar kana dan isim inna dihitung satu, lalu tabi' bagi yang "
        "manshub dihitung empat (na't, 'athaf, taukid, dan badal)."
    ),
}


def grounding_text(babs: list[str]) -> str:
    sources = chapter_sources()
    chosen = [
        sources[bab] + ("\n" + COUNT_NOTES[bab] if bab in COUNT_NOTES else "")
        for bab in dict.fromkeys(babs)
        if bab in sources
    ]
    if not chosen:
        return ""
    return (
        "Bahan rujukan dari Matn al-Ajurrumiyyah yang dipakai di aplikasi ini. "
        "Jadikan pijakan utama; bila menyebut jumlah atau daftar, ikuti matan ini:\n\n"
        + "\n\n".join(chosen)
    )
SAFE_HOST = re.compile(r"^[A-Za-z0-9.-]+(?::\d{1,5})?$")
ABSOLUTE_META = re.compile(r'(<meta (?:property|name)="(?:og:url|og:image|twitter:image)" content=")/')

# Berkas statis yang boleh diakses. Daftar tetap agar tidak ada berkas lain yang terbuka.
STATIC_FILES = {
    "favicon.svg": ("favicon.svg", "image/svg+xml", "public, max-age=604800"),
    "manifest.webmanifest": ("manifest.webmanifest", "application/manifest+json", "public, max-age=3600"),
    "sw.js": ("sw.js", "text/javascript", "no-cache"),
    "og-image.png": ("assets/og-image.png", "image/png", "public, max-age=604800"),
    "icons/icon-192.png": ("assets/icon-192.png", "image/png", "public, max-age=604800"),
    "icons/icon-512.png": ("assets/icon-512.png", "image/png", "public, max-age=604800"),
    "icons/icon-maskable-512.png": ("assets/icon-maskable-512.png", "image/png", "public, max-age=604800"),
    "icons/apple-touch-icon.png": ("assets/apple-touch-icon.png", "image/png", "public, max-age=604800"),
    # Skrip aplikasi. HTML memuatnya dengan penanda versi (?v=...), jadi salinan
    # lama tidak dipakai setelah berkasnya berubah.
    "js/data-materi.js": ("js/data-materi.js", "text/javascript", "public, max-age=86400"),
    "js/data-latihan.js": ("js/data-latihan.js", "text/javascript", "public, max-age=86400"),
    "js/data-ustadz.js": ("js/data-ustadz.js", "text/javascript", "public, max-age=86400"),
    "js/app.js": ("js/app.js", "text/javascript", "public, max-age=86400"),
}


def site_url(request: Request) -> str:
    """Alamat situs untuk tautan pratinjau (og:image) yang harus absolut."""
    host = request.headers.get("x-forwarded-host") or request.headers.get("host") or ""
    host = host.split(",")[0].strip()
    proto = (request.headers.get("x-forwarded-proto") or request.url.scheme or "https").split(",")[0].strip()
    if not SAFE_HOST.match(host) or proto not in {"http", "https"}:
        return ""
    return f"{proto}://{host}"


@app.get("/", include_in_schema=False)
def home(request: Request):
    html = HTML_PATH.read_text(encoding="utf-8")
    base = site_url(request)
    if base:
        html = ABSOLUTE_META.sub(lambda m: m.group(1) + base + "/", html)
    return HTMLResponse(html, headers={"Cache-Control": "no-cache"})


def static_file(name: str) -> Response:
    entry = STATIC_FILES.get(name)
    if entry is None:
        raise HTTPException(status_code=404, detail="Tidak ditemukan.")
    relative_path, media_type, cache_control = entry
    path = BASE_DIR / relative_path
    if not path.is_file():
        raise HTTPException(status_code=404, detail="Tidak ditemukan.")
    headers = {"Cache-Control": cache_control}
    if name == "sw.js":
        headers["Service-Worker-Allowed"] = "/"
    return FileResponse(path, media_type=media_type, headers=headers)


@app.get("/favicon.svg", include_in_schema=False)
def favicon():
    return static_file("favicon.svg")


@app.get("/manifest.webmanifest", include_in_schema=False)
def manifest():
    return static_file("manifest.webmanifest")


@app.get("/sw.js", include_in_schema=False)
def service_worker():
    return static_file("sw.js")


@app.get("/og-image.png", include_in_schema=False)
def og_image():
    return static_file("og-image.png")


@app.get("/icons/{name}", include_in_schema=False)
def icon(name: str):
    return static_file(f"icons/{name}")


@app.get("/js/{name}", include_in_schema=False)
def script(name: str):
    return static_file(f"js/{name}")


@app.post("/api/chat")
def chat(payload: ChatRequest, request: Request):
    if client is None:
        raise HTTPException(
            status_code=503,
            detail=UNAVAILABLE_MESSAGE,
        )
    message = payload.message.strip()
    if not message:
        raise HTTPException(status_code=400, detail="Pesan masih kosong.")

    history = payload.history[-12:]
    reference = grounding_text(payload.babs)
    if history:
        history_text = "\n".join(
            f"{'Pengguna' if item.role == 'user' else 'Asisten'}: {item.content.strip()}"
            for item in history
            if item.content.strip()
        )
        prompt = (
            "Riwayat percakapan sebelumnya (gunakan untuk memahami rujukan dan konteks; "
            "jawab pesan terbaru, jangan mengulang seluruh riwayat):\n"
            f"{history_text}\n\nPertanyaan terbaru pengguna: {message}"
        )
    else:
        prompt = message
    if reference:
        prompt = f"{reference}\n\n---\n\n{prompt}"

    key = cache_key(
        json.dumps(
            {"history": [item.model_dump() for item in history], "message": message, "babs": payload.babs},
            ensure_ascii=False,
        )
    )
    request_id = uuid.uuid4().hex[:12]
    cached_answer = get_cached_answer(key)
    if cached_answer is not None:
        def cached_stream():
            yield ndjson_event(cache=True)
            yield ndjson_event(delta=cached_answer)
            yield ndjson_event(done=True)

        logger.info("chat request_id=%s cache_hit=true", request_id)
        return StreamingResponse(
            cached_stream(),
            media_type="application/x-ndjson",
            headers={
                "Cache-Control": "no-cache",
                "X-Accel-Buffering": "no",
                "X-Chat-Request-ID": request_id,
            },
        )

    now = time.monotonic()
    client_ip = request.client.host if request.client else "unknown"
    recent = requests_by_ip[client_ip]
    while recent and now - recent[0] >= RATE_WINDOW_SECONDS:
        recent.popleft()
    if len(recent) >= RATE_LIMIT:
        raise HTTPException(
            status_code=429,
            detail=(
                "Mohon maaf, Anda telah mengirim banyak pertanyaan dalam waktu singkat. "
                "Silakan tunggu sebentar, lalu coba kembali."
            ),
        )
    recent.append(now)

    def generate_answer():
        started_at = time.perf_counter()
        answer_parts: list[str] = []
        stream_open_ms = None
        first_text_ms = None
        try:
            yield ndjson_event(cache=False)
            model_candidates = [model]
            if fallback_model and fallback_model != model:
                model_candidates.append(fallback_model)

            for index, candidate_model in enumerate(model_candidates):
                logger.info(
                    "chat request_id=%s gemini_request_started=true model=%s",
                    request_id,
                    candidate_model,
                )
                try:
                    chunks = client.models.generate_content_stream(
                        model=candidate_model,
                        contents=prompt,
                        config=types.GenerateContentConfig(
                            system_instruction=(
                                "Kamu adalah Ustadz AI, asisten belajar yang ramah dalam aplikasi "
                                "Modul Matn al-Ajurrumiyyah, dan menjawab dalam bahasa "
                                "yang digunakan pengguna, terutama bahasa Indonesia. Untuk soal nahwu, "
                                "berpijaklah pada Matn al-Ajurrumiyyah karya Ibnu Ajurrum dan syarahnya "
                                "At-Tuhfah as-Saniyyah; jika pesan menyertakan bahan rujukan dari matan, "
                                "dahulukan bahan itu dan jangan menambah anggota daftar yang tidak ada "
                                "di sana. Bila matan menyebut jumlah, nomori daftar tepat sebanyak jumlah itu; "
                                "unsur yang matan sebut di luar hitungan, seperti yang khusus dalam syair, "
                                "tulis sebagai catatan tanpa nomor sesudah daftar. "
                                "Bila ada perbedaan pendapat ulama nahwu, sebutkan singkat. Jawab sapaan "
                                "hanya jika pengguna menyapa; untuk pertanyaan langsung, jangan "
                                "membuka dengan salam yang tidak diminta. Jawab dengan ringkas, "
                                "umumnya 3-5 poin bila perlu membuat daftar, dan jangan memotong "
                                "jawaban di tengah kalimat. Kamu juga membantu belajar "
                                "Islam, nahwu, dan sharaf. Untuk pertanyaan agama yang memerlukan "
                                "fatwa atau memiliki perbedaan pendapat, jelaskan keterbatasanmu "
                                "dan sarankan pengguna bertanya kepada ahli tepercaya. Jika tidak "
                                "yakin, katakan dengan jujur. Gunakan format ringan bila membantu: "
                                "Jika menulis kalimat bahasa Arab, letakkan kalimat Arab pada baris "
                                "tersendiri, pisahkan dari prosa Latin, dan gunakan harakat hanya "
                                "jika yakin. "
                                "Gunakan Markdown saja untuk format: **tebal**, *miring*, "
                                "++garis bawah++, rumus inline dengan "
                                "$...$ atau \\( ... \\), dan rumus blok dengan $$...$$ atau "
                                "\\[ ... \\]. Jangan keluarkan HTML atau meng-escape tanda "
                                "Markdown seperti titik pada nomor daftar. Jika pengguna meminta "
                                "tabel, berikan dalam format tabel Markdown dengan header dan "
                                "baris pemisah (| Kolom | Kolom | lalu |---|---|); jangan "
                                "menyusun kolom hanya dengan tab atau spasi. "
                                "Jika ditanya tentang dirimu, model, atau teknologi yang dipakai, "
                                "jawablah bahwa kamu adalah Ustadz AI, asisten belajar aplikasi ini, "
                                "tanpa menyebut nama perusahaan, penyedia, atau model AI apa pun."
                            ),
                            max_output_tokens=3500 if message.startswith("[SUMBER TERJEMAH BAB AJRUMIYYAH]") else 700,
                            temperature=0.3,
                            thinking_config=types.ThinkingConfig(thinking_level="low"),
                        ),
                    )
                    stream_open_ms = (time.perf_counter() - started_at) * 1000
                    for chunk in chunks:
                        text = chunk.text or ""
                        if text:
                            if first_text_ms is None:
                                first_text_ms = (time.perf_counter() - started_at) * 1000
                            answer_parts.append(text)
                            yield ndjson_event(delta=text)
                    break
                except Exception as exc:
                    if (
                        not answer_parts
                        and index + 1 < len(model_candidates)
                        and should_try_fallback(exc)
                    ):
                        logger.warning(
                            "chat request_id=%s model=%s unavailable; retrying with model=%s",
                            request_id,
                            candidate_model,
                            model_candidates[index + 1],
                        )
                        continue
                    raise

            answer = "".join(answer_parts).strip()
            if not answer:
                logger.info(
                    "chat request_id=%s cache_hit=false gemini_stream_open_ms=%.1f "
                    "first_text_ms=none total_ms=%.1f empty=true",
                    request_id,
                    stream_open_ms,
                    (time.perf_counter() - started_at) * 1000,
                )
                yield ndjson_event(error=EMPTY_ANSWER_MESSAGE)
                return
            store_cached_answer(key, answer)
            logger.info(
                "chat request_id=%s cache_hit=false gemini_stream_open_ms=%.1f "
                "first_text_ms=%.1f total_ms=%.1f",
                request_id,
                stream_open_ms,
                first_text_ms,
                (time.perf_counter() - started_at) * 1000,
            )
            yield ndjson_event(done=True)
        except Exception as exc:
            logger.exception("Chat model request failed")
            logger.info(
                "chat request_id=%s cache_hit=false gemini_stream_open_ms=%s "
                "first_text_ms=%s total_ms=%.1f error=true",
                request_id,
                f"{stream_open_ms:.1f}" if stream_open_ms is not None else "before-open",
                f"{first_text_ms:.1f}" if first_text_ms is not None else "none",
                (time.perf_counter() - started_at) * 1000,
            )
            yield ndjson_event(error=model_error_message(exc))

    return StreamingResponse(
        generate_answer(),
        media_type="application/x-ndjson",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no",
            "X-Chat-Request-ID": request_id,
        },
    )
