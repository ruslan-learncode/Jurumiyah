# Backend chatbot

The HTML frontend and `/api/chat` endpoint are served from the same FastAPI app.
The endpoint uses Gemini's stable Generate Content streaming API and returns
newline-delimited JSON, so the browser can show text as it arrives. Gemini
requests have a 20-second HTTP timeout. If the selected model returns HTTP 429,
500, 502, 503 or 504 (including `DEADLINE_EXCEEDED`), or times out before
sending any text, the backend tries `GEMINI_FALLBACK_MODEL` (defaults to
`gemini-3.5-flash-lite`). If both fail, the browser receives one formal
Indonesian message ("Mohon maaf, Ustadz AI sedang melayani banyak pertanyaan
..."), followed by a summary from the local material when one exists. Messages
shown to users never name the AI provider, the model, an error code or other
technical detail; those stay in the server log, and the system instruction tells
the model to introduce itself only as Ustadz AI. Successful
answers are cached in memory for 15 minutes (up to 256 entries); cached answers
are returned immediately. The cache is local to each process and clears when
the backend restarts.
The Gemini API key stays in the server environment and is never sent to the browser.
The browser checks its local knowledge base first. When it has no local answer,
the backend receives the latest question and up to six completed chat exchanges
so follow-up questions can use the conversation context. The API also accepts
requests without history for backward compatibility.

Questions that ask for a count, a list, a comparison or a reason (for example
"sebutkan", "berapa", "perbedaan", "mengapa") skip the general local answers and
go to the backend. The browser also sends up to three chapter ids it recognizes
in the question (`babs`, such as `["bab-06"]`). The backend adds those chapters'
matan and Indonesian translation from `js/data-materi.js` to the prompt, so the
answer follows the text of Matn al-Ajurrumiyyah. If the backend fails, the
browser shows the error message followed by the general local answer, when one
exists.

## Inspect chat latency

Open the browser developer console to see `Chat latency` measurements for the
time to response headers, first text, and completion. The backend log reports
`gemini_stream_open_ms`, `first_text_ms`, and `total_ms` for each uncached request.
Compare these measurements: a long `gemini_stream_open_ms` points to setup/network
time before Gemini starts streaming; a large gap from stream open to first text
points to model time-to-first-token; a large gap from first text to total points
to generation time or a buffered stream. `cacheHit: true` should complete quickly.

## Run locally (PowerShell)

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
$env:GEMINI_API_KEY = "your-gemini-api-key"
$env:GEMINI_MODEL = "gemini-3.8-flash"
$env:GEMINI_FALLBACK_MODEL = "gemini-3.5-flash-lite"
.\.venv\Scripts\python.exe -m uvicorn server:app --reload
```

Open <http://127.0.0.1:8000>. Do not open the HTML directly as a `file://` URL;
the chat calls the same-origin `/api/chat` route.

## Hosting the frontend separately

Set `CHAT_ALLOWED_ORIGINS` on the backend to a comma-separated list of exact
frontend origins, such as `https://example.com`. Before the main script in the
HTML, set `window.CHAT_API_URL = "https://your-backend.example/api/chat"`.
Do not use `*` for production origins.

Configure `GEMINI_API_KEY` and, optionally, `GEMINI_MODEL` and
`GEMINI_FALLBACK_MODEL` in the hosting provider's server-side environment
settings. Never put the API key in HTML, JavaScript, or a public `.env` file.
The endpoint currently limits each IP to 10 requests per minute and each
message to 2,000 characters; the in-memory rate limit resets when the process
restarts and is per worker.

## Tanpa kunci Gemini

Server tetap menyala walaupun `GEMINI_API_KEY` belum diatur. Materi, latihan,
dan flashcard tetap bisa dipakai; hanya `/api/chat` yang menjawab 503 dengan
pesan bahwa Ustadz AI belum aktif.

## Berkas statis dan aplikasi di HP (PWA)

FastAPI melayani daftar berkas tetap: `/favicon.svg`, `/manifest.webmanifest`,
`/sw.js`, `/og-image.png`, `/icons/*.png` (gambar ada di folder `assets/`), dan
skrip aplikasi `/js/*.js`.
`sw.js` menyimpan halaman utama, ikon, huruf, dan KaTeX agar aplikasi bisa
dipasang di HP dan dibuka tanpa internet. Setelah mengubah `sw.js`, naikkan
`VERSION` di dalamnya agar cache lama dibersihkan. Tautan pratinjau (`og:image`)
dibuat absolut oleh server berdasarkan alamat situs yang diminta.

## Struktur berkas aplikasi

- `ajrumiyyah-pro.html`: kerangka halaman dan CSS.
- `js/data-materi.js`: matan, terjemah, syarah, dan pembahasan tiap bab.
- `js/data-latihan.js`: flashcard dan bank soal kuis.
- `js/data-ustadz.js`: basis pengetahuan lokal Ustadz AI.
- `js/app.js`: logika aplikasi. Dimuat terakhir karena memakai data di atas.
- `arsip/`: berkas lama yang tidak dipakai aplikasi.

HTML memuat skrip dengan penanda versi, misalnya `js/app.js?v=1a2b3c4d5e`.
Setelah mengubah berkas di `js/`, perbarui penandanya:

```powershell
python tools/perbarui_versi.py
```

Berkas baru di `js/` juga perlu ditambahkan ke `STATIC_FILES` di `server.py`
dan ke daftar `PRECACHE` di `sw.js`.

## CSS Tailwind

Tailwind tidak lagi dimuat dari CDN. CSS-nya sudah dibangun dan ditanam di
`<style id="tailwind-build">` pada `ajrumiyyah-pro.html`. Setelah menambah kelas
Tailwind baru di HTML atau di `js/*.js`, bangun ulang dengan Node.js terpasang:

```powershell
python tools/build_tailwind.py
```
