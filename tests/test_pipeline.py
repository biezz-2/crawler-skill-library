"""Uji pipeline crawler-skill-library tanpa bergantung jaringan.

Jalankan dari root proyek:
    python3 -m unittest discover -s tests -v
"""

import io
import json
import sys
import tempfile
import unittest
import xml.etree.ElementTree as ET
from contextlib import redirect_stderr, redirect_stdout
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "scripts"))

import _common  # noqa: E402
import ingest  # noqa: E402
import make_examples  # noqa: E402
import validate  # noqa: E402


def hasil_fetch_ok(**timpa):
    """Hasil fetch tiruan yang terjangkau dan lengkap."""
    hasil = {
        "resolved_url": "https://contoh.example/artikel-final",
        "http_status": 200,
        "title": "Panduan Blender 3D untuk Pemula",
        "description": "Belajar model 3D dan render di Blender.",
        "content_type": "text/html",
        "error": None,
        "unreachable": False,
    }
    hasil.update(timpa)
    return hasil


def entri_contoh(**timpa):
    """Entri katalog contoh yang valid."""
    entri = {
        "slug": "panduan-blender-3d",
        "title": "Panduan Blender 3D",
        "category": "motion-3d",
        "source_url": "https://contoh.example/blender",
        "resolved_url": "https://contoh.example/blender",
        "http_status": 200,
        "description_id": "Panduan model dan render 3D.",
        "tags": ["blender", "3d"],
        "license": "CC-BY",
        "verification": "verified",
        "flow": ["Buka Blender", "Buat model", "Render"],
        "inputs": ["Berkas .blend"],
        "outputs": ["Gambar render"],
        "example_use": "Render kubus pertama.",
        "pitfalls": ["Render lama di CPU."],
        "skill_path": "skills/panduan-blender-3d/SKILL.md",
        "example_path": "skills/panduan-blender-3d/example.svg",
        "demo": "demos/panduan-blender-3d/index.html",
        "demo_screenshot": "demos/panduan-blender-3d/screenshot.png",
    }
    entri.update(timpa)
    return entri


def tulis_katalog(root: Path, entries):
    path = root / "data" / "catalog.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(
        json.dumps({"generated_at": "2026-01-01T00:00:00Z",
                    "entries": entries}),
        encoding="utf-8",
    )
    return path


class UjiSlugify(unittest.TestCase):
    def test_slugify_dasar(self):
        self.assertEqual(ingest.slugify("Blender 3D: Panduan!"),
                         "blender-3d-panduan")

    def test_slugify_aksen_dan_spasi(self):
        self.assertEqual(ingest.slugify("  Café   Déjà Vu  "), "cafe-deja-vu")

    def test_slugify_kosong(self):
        self.assertEqual(ingest.slugify(""), "skill")
        self.assertEqual(ingest.slugify("!!!"), "skill")

    def test_slugify_panjang_dipotong_rapi(self):
        slug = ingest.slugify("kata " * 40)
        self.assertLessEqual(len(slug), 60)
        self.assertRegex(slug, r"^[a-z0-9]+(?:-[a-z0-9]+)*$")

    def test_slug_unik(self):
        self.assertEqual(_common.slug_unik("abc", {"abc", "abc-2"}), "abc-3")
        self.assertEqual(_common.slug_unik("xyz", {"abc"}), "xyz")


class UjiKlasifikasi(unittest.TestCase):
    def test_domain_youtube_video(self):
        kategori, catatan = ingest.klasifikasi_kategori(
            "https://www.youtube.com/watch?v=abc", "Apa pun", "")
        self.assertEqual(kategori, "video")
        self.assertIsNone(catatan)

    def test_judul_blender_motion_3d(self):
        kategori, _ = ingest.klasifikasi_kategori(
            "https://contoh.example/x", "Tutorial Blender 3D", "render 3d")
        self.assertEqual(kategori, "motion-3d")

    def test_dokumentasi_referensi(self):
        kategori, _ = ingest.klasifikasi_kategori(
            "https://developer.mozilla.org/id/docs/Web",
            "Dokumentasi API", "reference")
        self.assertEqual(kategori, "referensi")

    def test_ui_web_ui(self):
        kategori, _ = ingest.klasifikasi_kategori(
            "https://contoh.example/x", "Komponen UI React dan Tailwind CSS", "")
        self.assertEqual(kategori, "web-ui")

    def test_tanpa_sinyal_default_web_ui_perlu_tinjau(self):
        kategori, catatan = ingest.klasifikasi_kategori(
            "https://contoh.example/xyz", "Halaman Biasa", "isi biasa")
        self.assertEqual(kategori, "web-ui")
        self.assertIn("perlu tinjau", catatan)


class UjiIngest(unittest.TestCase):
    def jalankan_ingest(self, argumen, hasil_fetch):
        keluaran, galat = io.StringIO(), io.StringIO()
        with mock.patch.object(ingest, "fetch_url", return_value=hasil_fetch), \
                redirect_stdout(keluaran), redirect_stderr(galat):
            kode = ingest.main(argumen)
        return kode, keluaran.getvalue(), galat.getvalue()

    def test_dry_run_tidak_menulis(self):
        with tempfile.TemporaryDirectory() as tmp:
            kode, keluaran, _ = self.jalankan_ingest(
                ["https://contoh.example/artikel", "--dry-run",
                 "--root", tmp, "--tags", "blender,3d"],
                hasil_fetch_ok(),
            )
            self.assertEqual(kode, 0)
            entri = json.loads(keluaran)  # harus JSON murni
            self.assertEqual(entri["slug"], "panduan-blender-3d-untuk-pemula")
            self.assertEqual(entri["category"], "motion-3d")
            self.assertEqual(entri["verification"], "verified")
            self.assertEqual(entri["http_status"], 200)
            self.assertEqual(entri["tags"], ["blender", "3d"])
            self.assertEqual(
                entri["resolved_url"],
                "https://contoh.example/artikel-final")
            # Dry-run: tidak ada berkas yang dibuat.
            self.assertEqual(list(Path(tmp).rglob("*")), [])

    def test_scaffold_menulis_dan_lolos_validasi(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            kode, keluaran, _ = self.jalankan_ingest(
                ["https://contoh.example/artikel", "--root", tmp],
                hasil_fetch_ok(),
            )
            self.assertEqual(kode, 0, keluaran)
            katalog = json.loads(
                (root / "data" / "catalog.json").read_text(encoding="utf-8"))
            self.assertEqual(len(katalog["entries"]), 1)
            entri = katalog["entries"][0]
            skill = root / entri["skill_path"]
            contoh = root / entri["example_path"]
            self.assertTrue(skill.exists())
            self.assertTrue(contoh.exists())
            self.assertTrue((root / entri["demo"]).exists())
            self.assertTrue((root / entri["demo_screenshot"]).exists())
            isi_skill = skill.read_text(encoding="utf-8")
            self.assertIn("TODO spesifik", isi_skill)
            self.assertIn("https://contoh.example/artikel", isi_skill)
            ET.fromstring(contoh.read_text(encoding="utf-8"))  # SVG valid
            errors, _, _ = validate.validasi_katalog(katalog, root)
            self.assertEqual(errors, [])

    def test_tabrakan_slug_diberi_akhiran_dan_duplikat_url_ditolak(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            tulis_katalog(root, [entri_contoh(
                slug="panduan-blender-3d-untuk-pemula",
                source_url="https://lain.example/x",
            )])
            kode, _, _ = self.jalankan_ingest(
                ["https://contoh.example/artikel", "--root", tmp],
                hasil_fetch_ok(),
            )
            self.assertEqual(kode, 0)
            katalog = json.loads(
                (root / "data" / "catalog.json").read_text(encoding="utf-8"))
            self.assertEqual(katalog["entries"][1]["slug"],
                             "panduan-blender-3d-untuk-pemula-2")
            # URL yang sama persis ditolak.
            kode, _, galat = self.jalankan_ingest(
                ["https://contoh.example/artikel", "--root", tmp],
                hasil_fetch_ok(),
            )
            self.assertEqual(kode, 1)
            self.assertIn("sudah ada", galat)

    def test_tidak_terjangkau_butuh_force(self):
        hasil = hasil_fetch_ok(
            resolved_url="https://mati.example/", http_status=None,
            title="", description="", error="tidak terjangkau: DNS gagal",
            unreachable=True,
        )
        with tempfile.TemporaryDirectory() as tmp:
            kode, _, galat = self.jalankan_ingest(
                ["https://mati.example/", "--root", tmp], hasil)
            self.assertEqual(kode, 2)
            self.assertIn("--force", galat)
            self.assertEqual(list(Path(tmp).rglob("*")), [])

            kode, _, _ = self.jalankan_ingest(
                ["https://mati.example/", "--root", tmp, "--force",
                 "--title", "Sumber Mati", "--category", "referensi"],
                hasil,
            )
            self.assertEqual(kode, 0)
            katalog = json.loads(
                (Path(tmp) / "data" / "catalog.json").read_text(
                    encoding="utf-8"))
            self.assertEqual(katalog["entries"][0]["verification"],
                             "unreachable")
            self.assertIsNone(katalog["entries"][0]["http_status"])

    def test_url_tidak_valid(self):
        with tempfile.TemporaryDirectory() as tmp:
            kode, _, galat = self.jalankan_ingest(
                ["bukan-url", "--root", tmp], hasil_fetch_ok())
            self.assertEqual(kode, 2)
            self.assertIn("tidak valid", galat)


class UjiValidate(unittest.TestCase):
    def test_katalog_valid_dengan_berkas(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            entri = entri_contoh()
            for kunci in ("skill_path", "example_path", "demo",
                          "demo_screenshot"):
                path = root / entri[kunci]
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_text("isi", encoding="utf-8")
            tulis_katalog(root, [entri])
            with redirect_stdout(io.StringIO()) as keluaran:
                kode = validate.main(["--root", tmp])
            self.assertEqual(kode, 0)
            self.assertIn("motion-3d    1", keluaran.getvalue())
            self.assertIn("HASIL: OK", keluaran.getvalue())

    def test_error_slug_duplikat_kategori_dan_berkas_hilang(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            katalog = {"generated_at": "2026-01-01T00:00:00Z", "entries": [
                entri_contoh(),
                entri_contoh(category="aneh", source_url="bukan url"),
            ]}
            errors, _, _ = validate.validasi_katalog(katalog, root)
            gabungan = "\n".join(errors)
            self.assertIn("slug duplikat", gabungan)
            self.assertIn("kategori 'aneh' tidak sah", gabungan)
            self.assertIn("source_url tidak valid", gabungan)
            self.assertIn("tidak ada", gabungan)  # berkas hilang

    def test_histori_existing_skill_dikecualikan(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            lama = root / "skills-lama" / "SKILL.md"
            lama.parent.mkdir(parents=True)
            lama.write_text("# lama", encoding="utf-8")
            entri = entri_contoh(
                slug="skill-lama", category="histori",
                skill_path="", example_path="",
                existing_skill="skills-lama/SKILL.md",
            )
            for kunci in ("demo", "demo_screenshot"):
                path = root / entri[kunci]
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_text("isi", encoding="utf-8")
            errors, _, _ = validate.validasi_katalog(
                {"generated_at": "x", "entries": [entri]}, root)
            self.assertEqual(errors, [])
            # existing_skill menunjuk path yang tidak ada -> error.
            entri["existing_skill"] = "tidak/ada.md"
            errors, _, _ = validate.validasi_katalog(
                {"generated_at": "x", "entries": [entri]}, root)
            self.assertTrue(any("existing_skill" in e for e in errors))

    def test_katalog_hilang_exit_1(self):
        with tempfile.TemporaryDirectory() as tmp:
            with redirect_stdout(io.StringIO()):
                self.assertEqual(validate.main(["--root", tmp]), 1)


class UjiMakeExamples(unittest.TestCase):
    def test_svg_valid_dan_teks_diescape(self):
        entri = entri_contoh(
            title='Judul <b>Berbahaya</b> & "Kutip" ' + "sangat panjang " * 12)
        svg = _common.buat_svg(entri)
        akar = ET.fromstring(svg)  # melempar bila XML tidak valid
        self.assertEqual(akar.get("width"), "800")
        self.assertEqual(akar.get("height"), "500")
        self.assertIn("&lt;b&gt;", svg)
        self.assertIn("&amp;", svg)
        baris, _ = _common.bungkus_judul(entri["title"])
        self.assertLessEqual(len(baris), 3)

    def test_warna_berbeda_per_kategori(self):
        svg_video = _common.buat_svg(entri_contoh(category="video"))
        svg_ui = _common.buat_svg(entri_contoh(category="web-ui"))
        self.assertNotEqual(svg_video, svg_ui)
        self.assertIn(_common.WARNA_KATEGORI["video"][1], svg_video)
        self.assertIn("VIDEO", svg_video)

    def test_massal_lewati_yang_ada_dan_force(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            entries = [
                entri_contoh(),
                entri_contoh(
                    slug="kedua", title="Kedua",
                    skill_path="skills/kedua/SKILL.md",
                    example_path="skills/kedua/example.svg"),
                entri_contoh(
                    slug="lama", title="Lama", category="histori",
                    skill_path="", example_path="", existing_skill=True),
            ]
            tulis_katalog(root, entries)
            with redirect_stdout(io.StringIO()) as keluaran:
                kode = make_examples.main(["--root", tmp])
            self.assertEqual(kode, 0)
            self.assertIn("2 dibuat, 1 dilewati, 0 gagal",
                          keluaran.getvalue())
            for entri in entries[:2]:
                ET.fromstring(
                    (root / entri["example_path"]).read_text(
                        encoding="utf-8"))
            # Tanpa --force: tidak dibuat ulang.
            with redirect_stdout(io.StringIO()) as keluaran:
                make_examples.main(["--root", tmp])
            self.assertIn("0 dibuat, 3 dilewati", keluaran.getvalue())
            # Dengan --force: dua SVG dibuat ulang.
            with redirect_stdout(io.StringIO()) as keluaran:
                make_examples.main(["--root", tmp, "--force"])
            self.assertIn("2 dibuat, 1 dilewati", keluaran.getvalue())


if __name__ == "__main__":
    unittest.main()
