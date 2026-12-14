#!/usr/bin/env python3
"""Ingest satu URL menjadi entri katalog + scaffold skill.

Contoh:
    python3 scripts/ingest.py https://example.com/artikel
    python3 scripts/ingest.py https://youtube.com/watch?v=x \
        --title "Judul Sendiri" --category video --tags video,edit
    python3 scripts/ingest.py https://example.com --dry-run

Perilaku:
- Redirect diikuti (urllib, timeout 15 detik), <title> dan meta
  description diambil dari HTML tujuan akhir.
- Kategori ditebak dari kata kunci domain/judul/deskripsi bila
  --category tidak diberikan; tanpa sinyal, default web-ui dengan
  catatan perlu tinjau di pitfalls.
- Slug dari judul (atau domain), tabrakan slug diberi akhiran -2, -3;
  URL sumber yang sama persis ditolak sebagai duplikat.
- URL tidak terjangkau (DNS/timeout/koneksi gagal): berhenti dengan
  exit 2, kecuali --force yang tetap membuat scaffold dengan
  verification=unreachable.
- --dry-run mencetak JSON entri saja, tanpa menulis berkas apa pun.
- --force juga menimpa SKILL.md/example.svg scaffold yang sudah ada.
"""

from __future__ import annotations

import argparse
import json
import sys
import urllib.error
import urllib.request
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse

sys.path.insert(0, str(Path(__file__).resolve().parent))

from _common import (  # noqa: E402
    KATEGORI_VALID,
    buat_demo_stub,
    buat_png_placeholder,
    buat_svg,
    klasifikasi_kategori,
    muat_katalog,
    sekarang_iso,
    simpan_katalog,
    slug_unik,
    slugify,
    url_valid,
)

# Diekspos ulang agar mudah diuji / dipakai ulang.
__all__ = ["slugify", "klasifikasi_kategori", "fetch_url", "main"]

USER_AGENT = (
    "Mozilla/5.0 (compatible; CrawlerSkillLibrary/1.0; "
    "+https://localhost/crawler-skill-library)"
)
TIMEOUT_DETIK = 15
MAKS_BYTE_HTML = 512 * 1024


class _PenguraiMeta(HTMLParser):
    """Ambil <title>, meta description, dan fallback Open Graph."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.judul = ""
        self.deskripsi = ""
        self.judul_og = ""
        self.deskripsi_og = ""
        self._di_judul = False
        self._potongan_judul = []

    def handle_starttag(self, tag, attrs):
        atribut = {k.lower(): (v or "") for k, v in attrs}
        if tag == "title":
            self._di_judul = True
        elif tag == "meta":
            isi = atribut.get("content", "").strip()
            if not isi:
                return
            nama = atribut.get("name", "").lower()
            properti = atribut.get("property", "").lower()
            if nama == "description" and not self.deskripsi:
                self.deskripsi = isi
            elif properti == "og:description" and not self.deskripsi_og:
                self.deskripsi_og = isi
            elif properti == "og:title" and not self.judul_og:
                self.judul_og = isi

    def handle_endtag(self, tag):
        if tag == "title":
            self._di_judul = False

    def handle_data(self, data):
        if self._di_judul:
            self._potongan_judul.append(data)

    def hasil(self):
        judul = " ".join("".join(self._potongan_judul).split()) or self.judul_og
        deskripsi = " ".join((self.deskripsi or self.deskripsi_og).split())
        return judul.strip(), deskripsi.strip()


def _urai_html(teks_html: str):
    pengurai = _PenguraiMeta()
    try:
        pengurai.feed(teks_html)
        pengurai.close()
    except Exception:
        # HTML rusak: kembalikan apa yang sempat terkumpul.
        pass
    return pengurai.hasil()


def fetch_url(url: str, timeout: int = TIMEOUT_DETIK) -> dict:
    """Fetch URL mengikuti redirect; tidak melempar untuk galat jaringan.

    Mengembalikan dict: resolved_url, http_status (int|None), title,
    description, content_type, error (str|None), unreachable (bool).
    HTTP 4xx/5xx dianggap terjangkau (error terisi, unreachable False)
    karena server memang menjawab; yang unreachable adalah kegagalan
    DNS/koneksi/timeout.
    """
    permintaan = urllib.request.Request(
        url,
        headers={
            "User-Agent": USER_AGENT,
            "Accept": "text/html,application/xhtml+xml,*/*;q=0.5",
            "Accept-Language": "id,en;q=0.8",
        },
    )
    try:
        with urllib.request.urlopen(permintaan, timeout=timeout) as respons:
            status = respons.getcode()
            resolved = respons.geturl()
            tipe = (respons.headers.get_content_type() or "").lower()
            mentah = respons.read(MAKS_BYTE_HTML)
            charset = respons.headers.get_content_charset() or "utf-8"
            judul, deskripsi = "", ""
            if "html" in tipe or tipe in ("", "text/plain"):
                judul, deskripsi = _urai_html(
                    mentah.decode(charset, errors="replace")
                )
            return {
                "resolved_url": resolved,
                "http_status": status,
                "title": judul,
                "description": deskripsi,
                "content_type": tipe,
                "error": None,
                "unreachable": False,
            }
    except urllib.error.HTTPError as galat:
        judul, deskripsi = "", ""
        try:
            mentah = galat.read(MAKS_BYTE_HTML)
            charset = (
                galat.headers.get_content_charset() if galat.headers else None
            ) or "utf-8"
            judul, deskripsi = _urai_html(mentah.decode(charset, errors="replace"))
        except Exception:
            pass
        return {
            "resolved_url": galat.geturl() or url,
            "http_status": galat.code,
            "title": judul,
            "description": deskripsi,
            "content_type": "",
            "error": f"HTTP {galat.code} {galat.reason}",
            "unreachable": False,
        }
    except (urllib.error.URLError, TimeoutError, OSError, ValueError) as galat:
        alasan = getattr(galat, "reason", galat)
        return {
            "resolved_url": url,
            "http_status": None,
            "title": "",
            "description": "",
            "content_type": "",
            "error": f"tidak terjangkau: {alasan}",
            "unreachable": True,
        }


def _akar_default() -> Path:
    """Root proyek: induk folder scripts/ bila skrip dijalankan dari sana."""
    induk = Path(__file__).resolve().parent
    return induk.parent if induk.name == "scripts" else Path.cwd()


def _template_skill(entri: dict, catatan_klasifikasi: str | None) -> str:
    """Susun SKILL.md scaffold terisi data nyata, workflow ditandai TODO."""
    domain = urlparse(entri["source_url"]).hostname or entri["source_url"]
    deskripsi = entri["description_id"] or (
        "TODO: tulis deskripsi Bahasa Indonesia dari sumbernya "
        "(meta description kosong saat ingest)."
    )
    baris_catatan = (
        f"- Klasifikasi: {catatan_klasifikasi}\n" if catatan_klasifikasi else ""
    )
    pitfalls = "\n".join(f"- {p}" for p in entri["pitfalls"]) or "- TODO: isi."
    return f"""---
name: {entri['slug']}
description: {deskripsi}
category: {entri['category']}
---

# {entri['title']}

## Ringkasan sumber

- Sumber: {entri['source_url']}
- URL akhir (setelah redirect): {entri['resolved_url']}
- Status HTTP saat ingest: {entri['http_status']}
- Kategori: {entri['category']}
- Verifikasi: {entri['verification']}
- Lisensi: {entri['license']}
{baris_catatan}
## Deskripsi

{deskripsi}

## Workflow

TODO spesifik untuk {domain}: baca sumbernya, lalu ganti daftar ini
dengan langkah nyata yang bisa diulang (bukan ringkasan umum).

1. TODO: langkah pertama memakai {entri['title']} — sebut alat/menu/
   perintah persisnya.
2. TODO: langkah inti — parameter dan nilai yang dipakai.
3. TODO: langkah verifikasi hasil — cara membuktikan output benar.

## Input

- TODO: sebut input yang dibutuhkan workflow ini (berkas, URL, data).

## Output

- TODO: sebut output yang dihasilkan (format, lokasi, ukuran).

## Contoh penggunaan

TODO: satu contoh konkret end-to-end dari sumber di atas, dengan
input dan hasil yang bisa diperiksa.

## Pitfalls

{pitfalls}
"""


def bangun_entri(url, hasil_fetch, judul_override, kategori_override,
                 tags, slug_terpakai):
    """Bangun dict entri katalog dari hasil fetch. Mengembalikan (entri, catatan)."""
    domain = urlparse(url).hostname or "sumber"
    judul = (judul_override or hasil_fetch["title"] or domain).strip()
    deskripsi = hasil_fetch["description"].strip()

    if kategori_override:
        kategori, catatan = kategori_override, None
    else:
        kategori, catatan = klasifikasi_kategori(url, judul, deskripsi)

    slug = slug_unik(slugify(judul if judul != domain else domain), slug_terpakai)

    if hasil_fetch["unreachable"]:
        verifikasi = "unreachable"
    elif (
        hasil_fetch["http_status"] is not None
        and 200 <= hasil_fetch["http_status"] < 300
        and hasil_fetch["title"]
    ):
        verifikasi = "verified"
    else:
        verifikasi = "partial"

    pitfalls = []
    if catatan:
        pitfalls.append(f"Kategori hasil tebakan otomatis — {catatan}.")
    if hasil_fetch["error"]:
        pitfalls.append(f"Fetch saat ingest: {hasil_fetch['error']}.")
    if not deskripsi:
        pitfalls.append(
            "Meta description kosong saat ingest; description_id perlu "
            "ditulis manual dari sumbernya."
        )
    else:
        pitfalls.append(
            "description_id masih teks meta description apa adanya; "
            "terjemahkan/tinjau ke Bahasa Indonesia."
        )
    pitfalls.append("Lisensi belum diperiksa; cek halaman sumber sebelum memakai ulang aset/kode.")
    if verifikasi != "verified":
        pitfalls.append(
            f"Verifikasi baru '{verifikasi}'; buka sumbernya manual sebelum "
            "workflow dianggap final."
        )

    entri = {
        "slug": slug,
        "title": judul,
        "category": kategori,
        "source_url": url,
        "resolved_url": hasil_fetch["resolved_url"] or url,
        "http_status": hasil_fetch["http_status"],
        "description_id": deskripsi,
        "tags": tags,
        "license": "belum diketahui",
        "verification": verifikasi,
        "flow": [
            f"TODO: petakan alur dari {domain} menjadi langkah-langkah "
            "nyata di SKILL.md, lalu salin ringkasannya ke sini."
        ],
        "inputs": ["TODO: sebut input workflow ini."],
        "outputs": ["TODO: sebut output workflow ini."],
        "example_use": (
            f"TODO: contoh penggunaan konkret dari {judul}."
        ),
        "pitfalls": pitfalls,
        "skill_path": f"skills/{slug}/SKILL.md",
        "example_path": f"skills/{slug}/example.svg",
        "demo": f"demos/{slug}/index.html",
        "demo_screenshot": f"demos/{slug}/screenshot.png",
    }
    return entri, catatan


def main(argv=None) -> int:
    pengurai = argparse.ArgumentParser(
        description="Ingest URL menjadi entri katalog + scaffold skill."
    )
    pengurai.add_argument("url", help="URL sumber (http/https)")
    pengurai.add_argument("--title", default=None, help="judul manual (mengalahkan <title>)")
    pengurai.add_argument(
        "--category", default=None, choices=KATEGORI_VALID,
        help="kategori manual (mengalahkan tebakan otomatis)",
    )
    pengurai.add_argument("--tags", default="", help="tag dipisah koma, mis. video,edit")
    pengurai.add_argument(
        "--dry-run", action="store_true",
        help="cetak JSON entri saja, tanpa menulis berkas",
    )
    pengurai.add_argument(
        "--force", action="store_true",
        help="tetap scaffold walau URL tidak terjangkau; timpa scaffold lama",
    )
    pengurai.add_argument(
        "--root", default=None,
        help="root proyek (default: induk folder scripts/)",
    )
    pengurai.add_argument(
        "--catalog", default=None,
        help="path katalog (default: <root>/data/catalog.json)",
    )
    argumen = pengurai.parse_args(argv)

    url = argumen.url.strip()
    if not url_valid(url):
        print(f"Galat: URL tidak valid: {url!r} (harus http/https dengan host)",
              file=sys.stderr)
        return 2

    root = Path(argumen.root).resolve() if argumen.root else _akar_default()
    path_katalog = (
        Path(argumen.catalog)
        if argumen.catalog and Path(argumen.catalog).is_absolute()
        else root / (argumen.catalog or "data/catalog.json")
    )

    # Muat katalog lama (bila ada) untuk cek duplikat dan tabrakan slug.
    if path_katalog.exists():
        try:
            katalog = muat_katalog(path_katalog)
        except (OSError, ValueError) as galat:
            print(f"Galat: katalog lama tidak bisa dibaca ({path_katalog}): {galat}",
                  file=sys.stderr)
            return 1
    else:
        katalog = {"generated_at": sekarang_iso(), "entries": []}

    for lama in katalog["entries"]:
        if isinstance(lama, dict) and lama.get("source_url") == url:
            print(
                f"Galat: URL sudah ada di katalog sebagai "
                f"'{lama.get('slug', '?')}', tidak ditambah lagi.",
                file=sys.stderr,
            )
            return 1
    slug_terpakai = {
        e["slug"] for e in katalog["entries"]
        if isinstance(e, dict) and isinstance(e.get("slug"), str)
    }

    hasil_fetch = fetch_url(url)
    if hasil_fetch["unreachable"] and not argumen.force:
        print(
            f"Galat: {hasil_fetch['error']} ({url}). "
            "Tidak ada yang ditulis; pakai --force untuk tetap scaffold "
            "dengan verification=unreachable.",
            file=sys.stderr,
        )
        return 2

    tags = [t.strip() for t in argumen.tags.split(",") if t.strip()]
    entri, catatan = bangun_entri(
        url, hasil_fetch, argumen.title, argumen.category, tags, slug_terpakai
    )

    if argumen.dry_run:
        print(json.dumps(entri, ensure_ascii=False, indent=2))
        return 0

    path_skill = root / entri["skill_path"]
    path_contoh = root / entri["example_path"]
    path_demo = root / entri["demo"]
    path_shot = root / entri["demo_screenshot"]
    for path in (path_skill, path_contoh, path_demo):
        if path.exists() and not argumen.force:
            print(
                f"Galat: {path} sudah ada; pakai --force untuk menimpa. "
                "Katalog tidak diubah.",
                file=sys.stderr,
            )
            return 1

    path_skill.parent.mkdir(parents=True, exist_ok=True)
    path_skill.write_text(_template_skill(entri, catatan), encoding="utf-8")
    path_contoh.write_text(buat_svg(entri), encoding="utf-8")
    path_demo.parent.mkdir(parents=True, exist_ok=True)
    path_demo.write_text(buat_demo_stub(entri), encoding="utf-8")
    path_shot.write_bytes(buat_png_placeholder(entri))
    katalog["entries"].append(entri)
    simpan_katalog(path_katalog, katalog)

    print(f"OK: {entri['slug']} [{entri['category']}] "
          f"verification={entri['verification']} "
          f"http_status={entri['http_status']}")
    print(f"  judul       : {entri['title']}")
    print(f"  URL akhir   : {entri['resolved_url']}")
    print(f"  katalog     : {path_katalog} ({len(katalog['entries'])} entri)")
    print(f"  skill       : {path_skill}")
    print(f"  contoh      : {path_contoh}")
    print(f"  demo (TODO) : {path_demo}")
    print(f"  screenshot  : {path_shot} (placeholder, ganti via "
          "scripts/demo_screenshots.py)")
    if catatan:
        print(f"  catatan     : {catatan}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
