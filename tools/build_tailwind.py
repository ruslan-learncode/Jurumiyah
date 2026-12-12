"""Bangun ulang CSS Tailwind yang ditanam di ajrumiyyah-pro.html.

Jalankan setelah menambah atau mengubah kelas Tailwind di HTML atau di js/*.js:

    python tools/build_tailwind.py

Butuh Node.js (npx). Skrip memindai kelas yang dipakai di HTML dan js/*.js, membuat CSS
yang sudah diperkecil, lalu menggantikan isi <style id="tailwind-build">.
"""

import re
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HTML = ROOT / "ajrumiyyah-pro.html"
CONFIG = Path(__file__).resolve().parent / "tailwind.config.js"
BLOCK = re.compile(r'(<style id="tailwind-build">)(.*?)(</style>)', re.S)


def main() -> int:
    html = HTML.read_text(encoding="utf-8")
    if not BLOCK.search(html):
        print('Blok <style id="tailwind-build"> tidak ditemukan.', file=sys.stderr)
        return 1
    with tempfile.TemporaryDirectory() as tmp:
        tmp_path = Path(tmp)
        # Pindai HTML tanpa CSS lama, agar kelas yang sudah tidak dipakai ikut hilang.
        source = tmp_path / "source.html"
        source.write_text(BLOCK.sub(r"\1\3", html), encoding="utf-8")
        entry = tmp_path / "input.css"
        entry.write_text("@tailwind base;\n@tailwind components;\n@tailwind utilities;\n", encoding="utf-8")
        output = tmp_path / "output.css"
        subprocess.run(
            ["npx", "--yes", "tailwindcss@3.4.17", "-c", str(CONFIG),
             # Templat HTML di js/*.js juga memakai kelas Tailwind.
             "--content", ",".join([source.as_posix(), (ROOT / "js" / "*.js").as_posix()]),
             "-i", str(entry), "-o", str(output), "--minify"],
            check=True,
            shell=sys.platform == "win32",
        )
        css = output.read_text(encoding="utf-8").strip()
    HTML.write_text(BLOCK.sub(lambda m: m.group(1) + css + m.group(3), html), encoding="utf-8")
    print(f"CSS Tailwind diperbarui ({len(css):,} karakter).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
