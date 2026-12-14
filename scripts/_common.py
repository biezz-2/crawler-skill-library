"""Fungsi bersama pipeline crawler-skill-library.

Hanya memakai pustaka standar Python 3. Modul ini dipakai oleh
ingest.py, validate.py, dan make_examples.py agar aturan slug,
klasifikasi, warna kategori, dan pembuatan SVG konsisten.
"""

from __future__ import annotations

import hashlib
import json
import os
import re
import tempfile
import textwrap
import unicodedata
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlparse
from xml.sax.saxutils import escape as xml_escape

KATEGORI_VALID = ("video", "motion-3d", "web-ui", "histori", "referensi")
VERIFIKASI_VALID = ("verified", "partial", "unreachable")

# Warna per kategori: (latar gelap, aksen, teks lembut di atas latar).
WARNA_KATEGORI = {
    "video": ("#2b1208", "#e4572e", "#ffd8c2"),
    "motion-3d": ("#1b1035", "#8b5cf6", "#ddd0ff"),
    "web-ui": ("#0a1f33", "#2f9eec", "#c7e6ff"),
    "histori": ("#2e0f22", "#d6498b", "#ffd0e4"),
    "referensi": ("#0d2818", "#35b26f", "#c9f2da"),
}
WARNA_DEFAULT = ("#1c1c22", "#9a9aad", "#e4e4ec")

POLA_SLUG = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")


def sekarang_iso() -> str:
    """Kembalikan waktu UTC saat ini dalam format ISO 8601 berakhiran Z."""
    return datetime.now(timezone.utc).isoformat().replace("+00:00", "Z")


def slugify(teks: str, maks: int = 60) -> str:
    """Ubah teks menjadi slug kebab-case ASCII yang aman untuk path.

    Contoh: "Blender 3D: Panduan!" menjadi "blender-3d-panduan".
    Teks kosong / tanpa huruf-angka menghasilkan "skill".
    """
    if not teks:
        return "skill"
    normal = unicodedata.normalize("NFKD", str(teks))
    ascii_saja = normal.encode("ascii", "ignore").decode("ascii").lower()
    slug = re.sub(r"[^a-z0-9]+", "-", ascii_saja).strip("-")
    slug = re.sub(r"-{2,}", "-", slug)
    if len(slug) > maks:
        slug = slug[:maks].rstrip("-")
        # Potong di batas kata bila masih cukup panjang, agar tidak menggantung.
        if "-" in slug and len(slug) > 20:
            slug = slug.rsplit("-", 1)[0]
    return slug or "skill"


def slug_unik(slug_dasar: str, slug_terpakai: set[str]) -> str:
    """Kembalikan slug_dasar, atau varian -2, -3, ... bila sudah terpakai."""
    if slug_dasar not in slug_terpakai:
        return slug_dasar
    nomor = 2
    while f"{slug_dasar}-{nomor}" in slug_terpakai:
        nomor += 1
    return f"{slug_dasar}-{nomor}"


# Kata kunci klasifikasi. Histori sengaja tidak diklasifikasikan otomatis:
# kategori itu untuk entri lama/manual, bukan hasil tebakan dari judul.
KATA_KUNCI = {
    "video": (
        "video", "youtube", "vimeo", "tiktok", "reels", "ffmpeg",
        "capcut", "premiere", "video editing", "edit video", "mp4",
        "subtitle", "narasi video",
    ),
    "motion-3d": (
        "3d", "blender", "three.js", "threejs", "webgl", "spline",
        "rive", "lottie", "motion design", "motion graphic",
        "animasi 3d", "model 3d", "render 3d", "shader",
    ),
    "web-ui": (
        "ui", "ux", "css", "tailwind", "react", "component", "komponen",
        "design system", "figma", "landing page", "dashboard",
        "frontend", "front-end", "antarmuka", "website", "web design",
        "desain web", "html",
    ),
    "referensi": (
        "docs", "documentation", "dokumentasi", "reference", "referensi",
        "api", "mdn", "wiki", "manual", "panduan resmi", "changelog",
        "spesifikasi",
    ),
}

# Sinyal domain yang kuat: substring domain -> kategori.
DOMAIN_KUAT = (
    ("youtube.com", "video"), ("youtu.be", "video"),
    ("vimeo.com", "video"), ("tiktok.com", "video"),
    ("blender.org", "motion-3d"), ("sketchfab.com", "motion-3d"),
    ("threejs.org", "motion-3d"), ("spline.design", "motion-3d"),
    ("figma.com", "web-ui"), ("dribbble.com", "web-ui"),
    ("developer.mozilla.org", "referensi"), ("wikipedia.org", "referensi"),
)

# Prioritas bila skor seri: yang lebih spesifik menang.
PRIORITAS = {"motion-3d": 4, "video": 3, "referensi": 2, "web-ui": 1}


def klasifikasi_kategori(url: str, judul: str = "", deskripsi: str = ""):
    """Klasifikasikan kategori dari domain, judul, dan deskripsi.

    Mengembalikan (kategori, catatan). Catatan terisi bila hasil tebakan
    lemah/seri sehingga perlu tinjau manual. Default tanpa sinyal apa pun
    adalah "web-ui" dengan catatan perlu tinjau, sesuai spesifikasi.
    """
    domain = (urlparse(url).hostname or "").lower() if url else ""
    teks = f"{domain} {judul} {deskripsi}".lower()
    # Versi berjarak agar kata kunci seperti "ui" tidak kena di tengah kata.
    teks_kata = re.sub(r"[^a-z0-9.]+", " ", teks)

    skor = {kategori: 0 for kategori in KATA_KUNCI}
    for substring, kategori in DOMAIN_KUAT:
        if substring in domain:
            skor[kategori] += 5
    for kategori, kata_kunci in KATA_KUNCI.items():
        for kata in kata_kunci:
            if " " in kata or "." in kata:
                if kata in teks:
                    skor[kategori] += 2
            elif re.search(rf"(?<![a-z0-9]){re.escape(kata)}(?![a-z0-9])", teks_kata):
                skor[kategori] += 2 if len(kata) > 2 else 1

    terbaik = max(skor, key=lambda k: (skor[k], PRIORITAS[k]))
    if skor[terbaik] == 0:
        return "web-ui", "perlu tinjau: tidak ada sinyal kata kunci, default web-ui"
    seri = [k for k, v in skor.items() if v == skor[terbaik]]
    if len(seri) > 1:
        return terbaik, (
            "perlu tinjau: skor klasifikasi seri antara "
            + ", ".join(sorted(seri))
        )
    return terbaik, None


def url_valid(url) -> bool:
    """True bila url berupa string http/https dengan host dan tanpa spasi."""
    if not isinstance(url, str) or not url or any(c.isspace() for c in url):
        return False
    try:
        hasil = urlparse(url)
    except ValueError:
        return False
    return hasil.scheme in ("http", "https") and bool(hasil.netloc)


def muat_katalog(path: Path) -> dict:
    """Muat katalog JSON dari path. Melempar ValueError bila bentuknya salah."""
    data = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(data, dict):
        raise ValueError("katalog harus berupa objek JSON")
    if not isinstance(data.get("entries"), list):
        raise ValueError("katalog harus punya field 'entries' berupa daftar")
    return data


def simpan_katalog(path: Path, katalog: dict) -> None:
    """Simpan katalog secara atomik (tulis temp lalu ganti) dan perbarui waktu."""
    katalog["generated_at"] = sekarang_iso()
    path.parent.mkdir(parents=True, exist_ok=True)
    isi = json.dumps(katalog, ensure_ascii=False, indent=2) + "\n"
    fd, nama_temp = tempfile.mkstemp(dir=str(path.parent), suffix=".tmp")
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as berkas:
            berkas.write(isi)
        os.replace(nama_temp, path)
    except BaseException:
        try:
            os.unlink(nama_temp)
        except OSError:
            pass
        raise


def bungkus_judul(judul: str, lebar_px: int = 680):
    """Bungkus judul jadi maks 3 baris, kecilkan font sampai muat.

    Mengembalikan (daftar_baris, ukuran_font). Baris terakhir dipotong
    dengan elipsis bila judul tetap terlalu panjang pada font terkecil.
    """
    bersih = " ".join(str(judul or "Tanpa judul").split()) or "Tanpa judul"
    for ukuran in (46, 42, 38, 34, 30, 26):
        maks_karakter = max(10, int(lebar_px / (ukuran * 0.52)))
        baris = textwrap.wrap(
            bersih, width=maks_karakter, break_long_words=True,
            break_on_hyphens=False,
        ) or [bersih]
        if len(baris) <= 3:
            return baris, ukuran
    maks_karakter = max(10, int(lebar_px / (26 * 0.52)))
    baris = textwrap.wrap(
        bersih, width=maks_karakter, break_long_words=True,
        break_on_hyphens=False,
    )[:3]
    if baris:
        terakhir = baris[-1]
        if len(terakhir) >= maks_karakter:
            terakhir = terakhir[: maks_karakter - 1].rstrip()
        baris[-1] = terakhir + "…"
    return baris, 26


def buat_svg(entri: dict) -> str:
    """Buat cover SVG orisinal 800x500 untuk satu entri katalog.

    Warna mengikuti kategori, pola geometris dan flow mini diturunkan
    deterministik dari hash slug, judul terbungkus maks 3 baris, dan
    semua teks di-escape XML agar SVG selalu valid.
    """
    slug = str(entri.get("slug") or "skill")
    judul = str(entri.get("title") or slug)
    kategori = str(entri.get("category") or "web-ui")
    latar, aksen, lembut = WARNA_KATEGORI.get(kategori, WARNA_DEFAULT)

    digest = hashlib.sha256(slug.encode("utf-8")).digest()

    # Pola lingkaran konsentris + titik-titik, posisi dari hash slug.
    cx = 620 + digest[0] % 120
    cy = 60 + digest[1] % 90
    lingkaran = []
    for i, radius in enumerate((150, 112, 76, 44)):
        lingkaran.append(
            f'<circle cx="{cx}" cy="{cy}" r="{radius}" fill="none" '
            f'stroke="{aksen}" stroke-width="2" opacity="{0.16 + i * 0.1:.2f}"/>'
        )
    titik = []
    geser_x, geser_y = digest[2] % 18, digest[3] % 18
    for baris in range(4):
        for kolom in range(7):
            if digest[(baris * 7 + kolom) % len(digest)] % 3 == 0:
                continue
            titik.append(
                f'<circle cx="{560 + geser_x + kolom * 30}" '
                f'cy="{300 + geser_y + baris * 30}" r="3" '
                f'fill="{aksen}" opacity="0.35"/>'
            )
    garis_diagonal = (
        f'<line x1="0" y1="{430 + digest[4] % 40}" x2="800" '
        f'y2="{330 + digest[5] % 40}" stroke="{aksen}" '
        f'stroke-width="1.5" opacity="0.18"/>'
    )

    # Badge kategori, lebar mengikuti panjang teksnya.
    label = kategori.upper()
    lebar_badge = 36 + len(label) * 10
    badge = (
        f'<rect x="60" y="46" width="{lebar_badge}" height="36" rx="18" '
        f'fill="{aksen}"/>'
        f'<text x="{60 + lebar_badge // 2}" y="70" text-anchor="middle" '
        f'font-family="system-ui, -apple-system, Segoe UI, sans-serif" '
        f'font-size="15" font-weight="700" letter-spacing="2" '
        f'fill="#ffffff">{xml_escape(label)}</text>'
    )

    baris_judul, ukuran = bungkus_judul(judul)
    tinggi_baris = round(ukuran * 1.18)
    y_awal = 168
    teks_judul = []
    for i, baris in enumerate(baris_judul):
        teks_judul.append(
            f'<text x="60" y="{y_awal + i * tinggi_baris}" '
            f'font-family="system-ui, -apple-system, Segoe UI, sans-serif" '
            f'font-size="{ukuran}" font-weight="800" fill="#ffffff">'
            f'{xml_escape(baris)}</text>'
        )

    # Flow mini: 3-5 node terhubung, jumlah dan naik-turun dari hash.
    jumlah_node = 3 + digest[6] % 3
    x_node = [60 + round(i * (620 / max(1, jumlah_node - 1))) for i in range(jumlah_node)]
    y_node = [392 + (digest[7 + i] % 25) - 12 for i in range(jumlah_node)]
    titik_flow = " ".join(f"{x},{y}" for x, y in zip(x_node, y_node))
    flow = [
        f'<polyline points="{titik_flow}" fill="none" stroke="{aksen}" '
        f'stroke-width="3" stroke-linecap="round" opacity="0.8"/>'
    ]
    for i, (x, y) in enumerate(zip(x_node, y_node)):
        flow.append(
            f'<circle cx="{x}" cy="{y}" r="15" fill="{latar}" '
            f'stroke="{aksen}" stroke-width="3"/>'
            f'<text x="{x}" y="{y + 5}" text-anchor="middle" '
            f'font-family="system-ui, sans-serif" font-size="14" '
            f'font-weight="700" fill="{lembut}">{i + 1}</text>'
        )

    footer = (
        f'<text x="60" y="468" font-family="ui-monospace, Consolas, monospace" '
        f'font-size="16" fill="{lembut}">{xml_escape(slug)}</text>'
        f'<text x="740" y="468" text-anchor="end" '
        f'font-family="system-ui, sans-serif" font-size="13" '
        f'letter-spacing="1" fill="{lembut}" opacity="0.75">'
        f'crawler-skill-library</text>'
    )

    bagian = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" '
        'viewBox="0 0 800 500" role="img">',
        f"<title>{xml_escape(judul)}</title>",
        f'<rect width="800" height="500" fill="{latar}"/>',
        garis_diagonal,
        *lingkaran,
        *titik,
        badge,
        *teks_judul,
        *flow,
        footer,
        "</svg>",
        "",
    ]
    return "\n".join(bagian)
