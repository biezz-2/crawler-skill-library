#!/usr/bin/env python3
"""Generate example.svg massal untuk entri katalog yang belum punya.

Contoh:
    python3 scripts/make_examples.py
    python3 scripts/make_examples.py --force
    python3 scripts/make_examples.py --catalog data/catalog.json --root .

SVG 800x500 orisinal per entri: warna per kategori, judul besar
terbungkus maks 3 baris, badge kategori, pola geometris + flow mini
dari hash slug, footer slug. Teks di-escape XML. Entri histori dengan
existing_skill dan tanpa example_path dilewati. Exit 1 bila ada entri
yang gagal dibuat (mis. slug/title/example_path tidak ada).
"""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from _common import buat_svg, muat_katalog  # noqa: E402


def main(argv=None) -> int:
    pengurai = argparse.ArgumentParser(
        description="Buat example.svg untuk entri katalog yang belum punya."
    )
    pengurai.add_argument(
        "--catalog", default="data/catalog.json",
        help="path katalog, relatif terhadap --root bila tidak absolut "
             "(default: data/catalog.json)",
    )
    pengurai.add_argument(
        "--root", default=".",
        help="root proyek tempat example_path berada (default: .)",
    )
    pengurai.add_argument(
        "--force", action="store_true",
        help="buat ulang semua example.svg, termasuk yang sudah ada",
    )
    argumen = pengurai.parse_args(argv)

    root = Path(argumen.root).resolve()
    path_katalog = Path(argumen.catalog)
    if not path_katalog.is_absolute():
        path_katalog = root / path_katalog

    if not path_katalog.exists():
        print(f"Galat: katalog tidak ditemukan: {path_katalog}", file=sys.stderr)
        return 1
    try:
        katalog = muat_katalog(path_katalog)
    except (OSError, ValueError) as galat:
        print(f"Galat: katalog tidak bisa dibaca ({path_katalog}): {galat}",
              file=sys.stderr)
        return 1

    dibuat = dilewati = gagal = 0
    for indeks, entri in enumerate(katalog["entries"]):
        label = f"entri[{indeks}]"
        if not isinstance(entri, dict):
            print(f"  GAGAL {label}: bukan objek", file=sys.stderr)
            gagal += 1
            continue
        slug = entri.get("slug")
        if isinstance(slug, str) and slug:
            label = f"'{slug}'"

        example_path = entri.get("example_path")
        if not example_path:
            if entri.get("category") == "histori" and entri.get("existing_skill"):
                print(f"  lewati {label}: histori dengan existing_skill, "
                      "tanpa example_path")
                dilewati += 1
            else:
                print(f"  GAGAL {label}: example_path kosong", file=sys.stderr)
                gagal += 1
            continue
        if not slug or not entri.get("title"):
            print(f"  GAGAL {label}: slug/title kosong", file=sys.stderr)
            gagal += 1
            continue

        tujuan = root / example_path
        if tujuan.exists() and not argumen.force:
            dilewati += 1
            continue
        try:
            tujuan.parent.mkdir(parents=True, exist_ok=True)
            tujuan.write_text(buat_svg(entri), encoding="utf-8")
        except OSError as galat:
            print(f"  GAGAL {label}: {galat}", file=sys.stderr)
            gagal += 1
            continue
        dibuat += 1

    print(f"Selesai: {dibuat} dibuat, {dilewati} dilewati, {gagal} gagal "
          f"dari {len(katalog['entries'])} entri.")
    return 1 if gagal else 0


if __name__ == "__main__":
    raise SystemExit(main())
