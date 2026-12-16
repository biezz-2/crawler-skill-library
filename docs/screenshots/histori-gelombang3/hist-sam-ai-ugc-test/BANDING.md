# Banding demo hist-sam-ai-ugc-test — histori gelombang 3

Tanggal: 2026-12-16. Sumber: `~/workspace/your_files/sam-ai-ugc-test/`
diverifikasi ulang hari ini: `ai-ugc-test.mp4` 6.201.720 byte, H.264
1080×1920@30, AAC, 9,967 dtk, SHA-256
`35e92dcde6fa198a5221634ae8d94946739344933139468e53d49065aa875e06`
(cocok katalog + dossier). Creator 1152×2048, Sheet 1792×1344,
Start1 1152×2048, Start2 1184×2096. Kit Sam/@sammgrowth diringkas dari
dossier; isi/prompt PDF tidak disalin.

## Vonis demo lama: bukan slop total, tapi peragaan setengah palsu

- `00-sebelum-screenshot-lama.png` — gambar Creator/Sheet/Start1 asli dan
  angka spesifikasi persis, label presenter AI ada.
- Tetapi beat "Question / Answer" memakai ulang gambar Start1 (bukan frame
  klip/final), caption ponsel karangan parafrase ("Pose berubah, wajah
  tetap"), bukan caption terbakar asli.
- Sheet dipaksa crop 9:16 `object-fit:cover` di bingkai ponsel sehingga
  panel samping terpotong — menyembunyikan bentuk 4:3 dan cacatnya.
- Start2 tidak pernah ditampilkan; frame final + overlay sheet tidak ada.
- Playhead timeline berputar 9,967 dtk tanpa hubungan ke beat/caption.

## Demo baru

Identitas diganti kertas hangat mengikuti cahaya jendela artefak (bukan
template gelap generik). Semua visual dari berkas asli.

1. **Banner + chip label presenter AI fiktif** di paling atas dan menempel
   di frame — karakter fiktif, bukan orang nyata, wajib label AI bila
   diposting.
2. **Player tersinkron 9,967 dtk** — frame asli diekstrak dari final
   (360×640) t=1,5 Ask / 4,2 Answer / 6,0 Show overlay / 8,8 Return,
   caption terbakar asli ikut terbawa. Baris naskah persis kit menyala
   mengikuti segmen trim (Q 0–3,70; A1 3,70–6,35; A2 6,35–9,97, diturunkan
   dari parameter trim dossier). Timeline bisa diklik, pita overlay
   t=5,0–7,3 ditandai arsir. Deep-link `?t=6` membuka keadaan SHOW.
3. **Rantai bahan 6 tahap** Creator → Sheet → Start1 → Start2 → Question →
   Show overlay, klik untuk detail; sheet ditampilkan utuh 4:3 dengan
   deviasi lutut + garis panel disebut.
4. **Tabel substitusi + parameter edit terukur** (Flow/CapCut vs generator
   Muse/FFmpeg, overlay 1040×560 di (20,300), caption 54px, loudnorm
   −16 LUFS, mentah 704×1248@24) dan **struktur kit 8 bab** ringkasan kata
   sendiri.
5. **Batas jujur** diperluas: kesamaan suara belum terverifikasi telinga,
   Turn tidak dibuat, overlay pita putih menutupi wajah 2,3 dtk, koreksi
   warna −3/+2/−6 dan pace 1,15× tidak diterapkan.

Bukti: `01-desktop-awal.png` (1280×800), `02-desktop-show-overlay.png`
(?t=6), `03-mobile-390.png`, `frame-final-contact.jpg` (4 frame final).
Screenshot katalog diperbarui via `scripts/demo_screenshots.py`
(1200×800, 86 KB). Demo 347.158 byte, tanpa dependensi eksternal.

Status fidelitas **tetap "1:1 dengan deviasi tercatat"** — tidak dinaikkan:
suara antar klip belum terverifikasi telinga dan sheet/overlay menyimpang
dari syarat kit.
