#!/usr/bin/env python3
"""Screenshot massal demo hidup + contact sheet QA.

Contoh:
    python3 scripts/demo_screenshots.py            # semua entri katalog
    python3 scripts/demo_screenshots.py gsap three-js
    python3 scripts/demo_screenshots.py --contact-sheet

Memakai Chromium headless yang tersedia (env CHROME_BIN, PATH, atau
cache Playwright). Tiap demo difoto 1200x800 ke
demos/<slug>/screenshot.png lalu dioptimasi (kuantisasi PIL bila ada).
Contact sheet semua screenshot ditulis ke
docs/screenshots/demo-contact-sheet.jpg untuk QA visual.
"""

from __future__ import annotations

import argparse
import glob
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LEBAR, TINGGI = 1200, 800


def cari_chromium() -> str | None:
    kandidat = [os.environ.get("CHROME_BIN", "")]
    kandidat += [shutil.which(n) or "" for n in
                 ("chromium", "chromium-browser", "google-chrome",
                  "chrome-headless-shell")]
    kandidat += sorted(glob.glob(str(
        Path.home() / ".cache/ms-playwright/*/chrome-headless-shell-linux64"
        / "chrome-headless-shell")), reverse=True)
    kandidat += sorted(glob.glob(str(
        Path.home() / ".cache/ms-playwright/*/chrome-linux/chrome")),
        reverse=True)
    for k in kandidat:
        if k and Path(k).exists():
            return k
    return None


def optimasi_png(path: Path) -> None:
    try:
        from PIL import Image
    except ImportError:
        return
    with Image.open(path) as img:
        img = img.convert("RGB")
        img = img.quantize(colors=256, method=Image.Quantize.MEDIANCUT,
                           dither=Image.Dither.FLOYDSTEINBERG)
        img.save(path, optimize=True)


def foto_satu(chromium: str, slug: str) -> tuple[bool, str]:
    demo = ROOT / "demos" / slug / "index.html"
    shot = ROOT / "demos" / slug / "screenshot.png"
    if not demo.exists():
        return False, f"{slug}: demo tidak ada"
    hasil = subprocess.run(
        [chromium, "--headless", "--disable-gpu", "--no-sandbox",
         "--hide-scrollbars", f"--window-size={LEBAR},{TINGGI}",
         "--virtual-time-budget=4000", f"--screenshot={shot}",
         demo.as_uri()],
        capture_output=True, text=True, timeout=60)
    if not shot.exists() or shot.stat().st_size < 3000:
        return False, f"{slug}: screenshot gagal ({hasil.stderr.strip()[-200:]})"
    optimasi_png(shot)
    return True, f"{slug}: {shot.stat().st_size // 1024} KB"


def contact_sheet(slugs: list[str]) -> Path:
    from PIL import Image, ImageDraw

    kolom, lebar_sel, tinggi_sel, label_h = 4, 400, 267, 24
    baris = (len(slugs) + kolom - 1) // kolom
    lembar = Image.new("RGB", (kolom * lebar_sel,
                               baris * (tinggi_sel + label_h)), "#1a1712")
    gambar = ImageDraw.Draw(lembar)
    for i, slug in enumerate(slugs):
        x = (i % kolom) * lebar_sel
        y = (i // kolom) * (tinggi_sel + label_h)
        shot = ROOT / "demos" / slug / "screenshot.png"
        if shot.exists():
            with Image.open(shot) as img:
                lembar.paste(img.convert("RGB").resize(
                    (lebar_sel, tinggi_sel)), (x, y))
        gambar.rectangle([x, y + tinggi_sel, x + lebar_sel,
                          y + tinggi_sel + label_h], fill="#1a1712")
        gambar.text((x + 8, y + tinggi_sel + 6),
                    f"{i + 1}. {slug}", fill="#f5efe3")
    tujuan = ROOT / "docs" / "screenshots" / "demo-contact-sheet.jpg"
    tujuan.parent.mkdir(parents=True, exist_ok=True)
    lembar.save(tujuan, quality=76)
    return tujuan


def main(argv=None) -> int:
    pengurai = argparse.ArgumentParser(description=__doc__)
    pengurai.add_argument("slugs", nargs="*",
                          help="slug tertentu; kosong = semua katalog")
    pengurai.add_argument("--contact-sheet", action="store_true",
                          help="buat juga contact sheet QA")
    argumen = pengurai.parse_args(argv)

    katalog = json.loads((ROOT / "data/catalog.json").read_text("utf-8"))
    slugs = argumen.slugs or [e["slug"] for e in katalog["entries"]]
    chromium = cari_chromium()
    if not chromium:
        print("Chromium headless tidak ditemukan (set CHROME_BIN).",
              file=sys.stderr)
        return 2
    gagal = []
    for slug in slugs:
        ok, pesan = foto_satu(chromium, slug)
        print(("OK  " if ok else "GAGAL ") + pesan)
        if not ok:
            gagal.append(slug)
    if argumen.contact_sheet:
        semua = [e["slug"] for e in katalog["entries"]]
        tujuan = contact_sheet(semua)
        print(f"Contact sheet: {tujuan} "
              f"({tujuan.stat().st_size // 1024} KB, {len(semua)} sel)")
    print(f"Selesai: {len(slugs) - len(gagal)}/{len(slugs)} screenshot.")
    return 1 if gagal else 0


if __name__ == "__main__":
    raise SystemExit(main())
