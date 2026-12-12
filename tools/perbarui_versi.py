"""Perbarui penanda versi (?v=...) pada <script src="js/..."> di ajrumiyyah-pro.html.

Jalankan setiap kali mengubah berkas di folder js/:

    python tools/perbarui_versi.py

Penanda versi diambil dari isi berkas, sehingga browser dan service worker
langsung memuat berkas yang baru, bukan salinan lama dari cache.
"""

import hashlib
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HTML = ROOT / "ajrumiyyah-pro.html"
SCRIPT_SRC = re.compile(r'(<script src="js/)([\w.-]+\.js)(?:\?v=[0-9a-f]*)?(">)')


def main() -> int:
    html = HTML.read_text(encoding="utf-8")
    missing = []

    def stamp(match: re.Match) -> str:
        path = ROOT / "js" / match.group(2)
        if not path.is_file():
            missing.append(match.group(2))
            return match.group(0)
        digest = hashlib.sha256(path.read_bytes()).hexdigest()[:10]
        return f"{match.group(1)}{match.group(2)}?v={digest}{match.group(3)}"

    updated = SCRIPT_SRC.sub(stamp, html)
    if missing:
        print("Berkas tidak ditemukan: " + ", ".join(missing), file=sys.stderr)
        return 1
    HTML.write_text(updated, encoding="utf-8")
    print("Penanda versi skrip diperbarui.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
