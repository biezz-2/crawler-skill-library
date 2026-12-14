#!/usr/bin/env python3
"""Validasi katalog crawler-skill-library.

Contoh:
    python3 scripts/validate.py
    python3 scripts/validate.py --catalog data/catalog.json --root .

Yang diperiksa (error -> exit 1):
- JSON valid, berbentuk {"generated_at": ..., "entries": [...]}
- field wajib tiap entri ada dan tipenya benar
- slug unik dan berformat kebab-case
- kategori dan verification dari daftar yang sah
- source_url valid; resolved_url valid bila terisi
- berkas skill_path dan example_path ada di bawah --root,
  kecuali entri kategori histori dengan field existing_skill:
  bila existing_skill berupa string path, path itu yang dicek;
  bila true, pemeriksaan berkas dilewati.

Peringatan (tidak mengubah exit code) terpisah dari error, mis.
deskripsi kosong, lisensi belum diketahui, flow masih TODO,
verification partial/unreachable, tags kosong.
"""

from __future__ import annotations

import argparse
import json
import sys
from collections import Counter
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from _common import (  # noqa: E402
    KATEGORI_VALID,
    POLA_SLUG,
    VERIFIKASI_VALID,
    url_valid,
)

FIELD_WAJIB = (
    "slug", "title", "category", "source_url", "resolved_url",
    "http_status", "description_id", "tags", "license", "verification",
    "flow", "inputs", "outputs", "example_use", "pitfalls",
    "skill_path", "example_path", "demo", "demo_screenshot",
)
FIELD_TEKS = (
    "slug", "title", "category", "source_url", "description_id",
    "license", "verification", "example_use",
)
FIELD_DAFTAR_TEKS = ("tags", "flow", "inputs", "outputs", "pitfalls")


def _mengandung_todo(nilai) -> bool:
    if isinstance(nilai, str):
        return "TODO" in nilai
    if isinstance(nilai, list):
        return any(isinstance(x, str) and "TODO" in x for x in nilai)
    return False


def validasi_katalog(katalog, root: Path):
    """Validasi dict katalog terhadap root. Kembalikan (errors, warnings, hitungan)."""
    errors: list[str] = []
    warnings: list[str] = []
    hitungan_kategori: Counter = Counter()
    hitungan_verifikasi: Counter = Counter()

    if not isinstance(katalog, dict):
        return ["katalog harus berupa objek JSON"], warnings, (
            hitungan_kategori, hitungan_verifikasi)
    if "generated_at" not in katalog:
        warnings.append("katalog: field 'generated_at' tidak ada")
    entries = katalog.get("entries")
    if not isinstance(entries, list):
        errors.append("katalog: field 'entries' harus berupa daftar")
        return errors, warnings, (hitungan_kategori, hitungan_verifikasi)

    slug_terlihat: dict[str, int] = {}
    for indeks, entri in enumerate(entries):
        label = f"entri[{indeks}]"
        if not isinstance(entri, dict):
            errors.append(f"{label}: harus berupa objek")
            continue
        slug = entri.get("slug")
        if isinstance(slug, str) and slug:
            label = f"{label} '{slug}'"

        for field in FIELD_WAJIB:
            if field not in entri:
                errors.append(f"{label}: field wajib '{field}' tidak ada")

        for field in FIELD_TEKS:
            # Entri histori/kit unggahan lokal: source_url boleh null.
            if field == "source_url" and (entri.get("category") == "histori"
                    or entri.get("local_path")) \
                    and entri.get(field) is None:
                continue
            if field in entri and not isinstance(entri[field], str):
                errors.append(f"{label}: field '{field}' harus teks")
        for field in FIELD_DAFTAR_TEKS:
            if field in entri:
                nilai = entri[field]
                if not isinstance(nilai, list) or not all(
                    isinstance(x, str) for x in nilai
                ):
                    errors.append(
                        f"{label}: field '{field}' harus daftar teks")

        # Slug: format + unik.
        if isinstance(slug, str):
            if not POLA_SLUG.match(slug):
                errors.append(
                    f"{label}: slug '{slug}' bukan kebab-case "
                    "([a-z0-9] dipisah tanda hubung tunggal)")
            if slug in slug_terlihat:
                errors.append(
                    f"{label}: slug duplikat, sudah dipakai "
                    f"entri[{slug_terlihat[slug]}]")
            else:
                slug_terlihat[slug] = indeks

        kategori = entri.get("category")
        if isinstance(kategori, str):
            hitungan_kategori[kategori] += 1
            if kategori not in KATEGORI_VALID:
                errors.append(
                    f"{label}: kategori '{kategori}' tidak sah "
                    f"(pilihan: {', '.join(KATEGORI_VALID)})")

        verifikasi = entri.get("verification")
        if isinstance(verifikasi, str):
            hitungan_verifikasi[verifikasi] += 1
            if verifikasi not in VERIFIKASI_VALID:
                errors.append(
                    f"{label}: verification '{verifikasi}' tidak sah "
                    f"(pilihan: {', '.join(VERIFIKASI_VALID)})")
            elif verifikasi != "verified":
                warnings.append(
                    f"{label}: verification '{verifikasi}', "
                    "belum terverifikasi penuh")

        # URL.
        if "source_url" in entri and entri.get("source_url") is not None \
                and not url_valid(entri.get("source_url")):
            errors.append(
                f"{label}: source_url tidak valid: "
                f"{entri.get('source_url')!r}")
        resolved = entri.get("resolved_url")
        if resolved not in (None, "") and not url_valid(resolved):
            errors.append(f"{label}: resolved_url tidak valid: {resolved!r}")
        elif resolved in (None, "") and kategori != "histori":
            warnings.append(f"{label}: resolved_url kosong")

        status = entri.get("http_status")
        if status is not None:
            if isinstance(status, bool) or not isinstance(status, int) \
                    or not 100 <= status <= 599:
                errors.append(
                    f"{label}: http_status harus bilangan 100-599 atau null, "
                    f"bukan {status!r}")
            elif status >= 400:
                warnings.append(f"{label}: http_status {status} (>= 400)")

        # Berkas skill/contoh, dengan pengecualian histori+existing_skill.
        existing = entri.get("existing_skill")
        pengecualian = kategori == "histori" and bool(existing)
        if pengecualian and isinstance(existing, str):
            path_existing = Path(existing).expanduser()
            di_luar_repo = existing.startswith("~") or path_existing.is_absolute()
            if not path_existing.is_absolute():
                path_existing = root / path_existing
            if not path_existing.exists():
                pesan = (f"{label}: existing_skill tidak ditemukan: "
                         f"{existing}")
                # Path absolut/~/ menunjuk workspace asal; di klon lain
                # wajar tidak ada, jadi cukup peringatan.
                (warnings if di_luar_repo else errors).append(pesan)
            # skill_path/example_path wrapper tetap wajib ada bila terisi.
            for field in ("skill_path", "example_path"):
                nilai = entri.get(field)
                if isinstance(nilai, str) and nilai and not (root / nilai).exists():
                    errors.append(
                        f"{label}: berkas {field} tidak ada: {root / nilai}")
        elif not pengecualian:
            for field in ("skill_path", "example_path"):
                nilai = entri.get(field)
                if nilai in (None, ""):
                    errors.append(f"{label}: field '{field}' kosong")
                elif not isinstance(nilai, str):
                    errors.append(f"{label}: field '{field}' harus teks path")
                elif not (root / nilai).exists():
                    errors.append(
                        f"{label}: berkas {field} tidak ada: {root / nilai}")

        # Demo hidup + screenshot wajib untuk semua entri.
        for field in ("demo", "demo_screenshot"):
            nilai = entri.get(field)
            if nilai in (None, ""):
                errors.append(f"{label}: field '{field}' kosong")
            elif not isinstance(nilai, str):
                errors.append(f"{label}: field '{field}' harus teks path")
            elif not (root / nilai).exists():
                errors.append(
                    f"{label}: berkas {field} tidak ada: {root / nilai}")

        # Field deep dive (opsional sampai gelombang entri selesai).
        FIDELITAS_VALID = ("1:1 terverifikasi", "1:1 dengan deviasi tercatat",
                           "partial terhalang", "belum deep dive")
        fid = entri.get("fidelity")
        if fid is not None and fid not in FIDELITAS_VALID:
            errors.append(f"{label}: fidelity tidak sah: {fid!r}")
        mats = entri.get("materials")
        if mats is not None and (not isinstance(mats, list)
                or not all(isinstance(x, str) for x in mats)):
            errors.append(f"{label}: materials harus daftar teks")
        for field in ("research", "comparison", "example_video"):
            nilai = entri.get(field)
            if nilai not in (None, ""):
                if not isinstance(nilai, str):
                    errors.append(f"{label}: field '{field}' harus teks path")
                elif not (root / nilai).exists():
                    errors.append(
                        f"{label}: berkas {field} tidak ada: {root / nilai}")
        if fid in ("1:1 terverifikasi", "1:1 dengan deviasi tercatat"):
            if not entri.get("research"):
                errors.append(f"{label}: fidelity 1:1 tanpa dossier research")
            if not mats:
                errors.append(f"{label}: fidelity 1:1 tanpa materials")

        # Peringatan kualitas isi.
        if isinstance(entri.get("title"), str) and not entri["title"].strip():
            warnings.append(f"{label}: title kosong")
        if isinstance(entri.get("description_id"), str) \
                and not entri["description_id"].strip():
            warnings.append(f"{label}: description_id kosong")
        lisensi = entri.get("license")
        if isinstance(lisensi, str) and lisensi.strip().lower() in (
            "", "belum diketahui", "unknown", "tidak diketahui",
        ):
            warnings.append(f"{label}: lisensi belum diketahui")
        if isinstance(entri.get("tags"), list) and not entri["tags"]:
            warnings.append(f"{label}: tags kosong")
        for field in ("flow", "inputs", "outputs", "example_use"):
            if _mengandung_todo(entri.get(field)):
                warnings.append(f"{label}: '{field}' masih mengandung TODO")
            elif entri.get(field) == []:
                warnings.append(f"{label}: '{field}' kosong")

    return errors, warnings, (hitungan_kategori, hitungan_verifikasi)


def main(argv=None) -> int:
    pengurai = argparse.ArgumentParser(
        description="Validasi data/catalog.json dan berkas skill/contohnya."
    )
    pengurai.add_argument(
        "--catalog", default="data/catalog.json",
        help="path katalog, relatif terhadap --root bila tidak absolut "
             "(default: data/catalog.json)",
    )
    pengurai.add_argument(
        "--root", default=".",
        help="root proyek tempat skill_path/example_path berada (default: .)",
    )
    argumen = pengurai.parse_args(argv)

    root = Path(argumen.root).resolve()
    path_katalog = Path(argumen.catalog)
    if not path_katalog.is_absolute():
        path_katalog = root / path_katalog

    if not path_katalog.exists():
        print(f"ERROR: katalog tidak ditemukan: {path_katalog}")
        return 1
    try:
        katalog = json.loads(path_katalog.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as galat:
        print(f"ERROR: katalog bukan JSON valid ({path_katalog}): {galat}")
        return 1

    errors, warnings, (per_kategori, per_verifikasi) = validasi_katalog(
        katalog, root)
    jumlah = len(katalog.get("entries", [])) if isinstance(katalog, dict) else 0

    print(f"Katalog: {path_katalog}")
    print(f"Root   : {root}")
    print(f"Entri  : {jumlah}")
    print("Per kategori:")
    for kategori in KATEGORI_VALID:
        print(f"  {kategori:<12} {per_kategori.get(kategori, 0)}")
    for kategori in sorted(set(per_kategori) - set(KATEGORI_VALID)):
        print(f"  {kategori:<12} {per_kategori[kategori]}  (tidak sah)")
    print("Per verification:")
    for verifikasi in VERIFIKASI_VALID:
        print(f"  {verifikasi:<12} {per_verifikasi.get(verifikasi, 0)}")
    for verifikasi in sorted(set(per_verifikasi) - set(VERIFIKASI_VALID)):
        print(f"  {verifikasi:<12} {per_verifikasi[verifikasi]}  (tidak sah)")

    if warnings:
        print(f"\nPeringatan ({len(warnings)}):")
        for peringatan in warnings:
            print(f"  - {peringatan}")
    if errors:
        print(f"\nError ({len(errors)}):")
        for galat in errors:
            print(f"  - {galat}")
        print(f"\nHASIL: GAGAL — {len(errors)} error, "
              f"{len(warnings)} peringatan.")
        return 1
    print(f"\nHASIL: OK — 0 error, {len(warnings)} peringatan.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
