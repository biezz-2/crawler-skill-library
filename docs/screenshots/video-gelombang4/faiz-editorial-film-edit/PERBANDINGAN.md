# Bukti banding gelombang 4 — faiz-editorial-film-edit (2026-12-16)

## Sumber yang benar-benar dibuka hari ini

- https://github.com/julianromli/ai-skills/tree/main/skills/faiz-editorial-film-edit —
  clone dangkal sparse ke `/tmp/faiz-src`, HEAD repo `328d3d9` (folder skill 39 MB,
  71 berkas) [VERIFIED]. Kode/skrip sumber **tidak dijalankan**; dibaca sebagai teks:
  `README.md`, `SKILL.md`, `references/style-guide.md`, `references/reference-map.md`,
  `templates/style.json`, `templates/timeline.example.json`,
  `templates/captions_config.example.json`, kepala `sfx/library.json`, judul bagian
  `pipeline.md`/`revision-checklist.md`/`first-time-setup.md`.
- Dilihat sebagai gambar (tidak disalin ke repo): frame sheet
  `DduIcDJI3vP_contact.jpg` + `DduIcDJI3vP_dense.jpg` (kata menumpuk di belakang
  presenter 0,72–3,00 dtk, split B&W ±2,28 dtk), `DeL0qoEvYmD_contact.jpg`
  (tipografi lembut, kata mengelilingi figur ±55 dtk), foto `eye_collage.png`
  (mata B&W, garis registrasi merah, label mono) dan `computer_paper_collage.png`
  (kertas oker, potret + CRT, tepi taktil).
- Aset referensi sumber (4 video reel kreator lain, 4 foto, 24 SFX) tidak disalin:
  README sumber menyatakan itu referensi gaya saja tanpa lisensi pakai ulang, dan
  lisensi SFX tidak terverifikasi.

## Vonis demo lama: papan cerita generik

`sebelum-desktop-1440x900.png`: empat kotak berwarna datar berlabel SCENE 01–04 di
panggung gelap template bersama, tombol "Putar urutan" hanya memindahkan outline.
Tidak ada presenter, tidak ada teks di belakang orang, tidak ada split, kolase,
caption per kata, grain, atau bloom — padahal itulah seluruh isi skill.

## Perbaikan gelombang 4

| Aspek | Sumber asli | Demo lama | Demo gelombang 4 |
|---|---|---|---|
| Scene | presenter / split / full / collage / montage (timeline.example) | 4 kotak label | 5 scene 18 dtk: presenter → split → full B-roll → collage → presenter |
| Teks di belakang presenter | lapis latar → teks → mask orang; kata teroklusi sebagian | tidak ada | kata sans bold + serif italic di lapis tengah, presenter SVG orisinal di depan; "ARSIP"/"BELAKANG" terpotong kepala |
| Split | panel masuk 0,42 dtk, keluar 0,36 dtk, presenter reframe | tidak ada | panel CRT B&W terang masuk dari kanan 0,42 dtk, presenter bergeser + mengecil |
| B&W arsip | terang netral: black 0,075, white 0,955, gamma 0,86 | kotak abu datar | CRT/kabel/patch-wall + mesin tik prosedural terang netral, kredit mono |
| Kolase | kertas krem/oker, tepi sobek, garis registrasi merah, label mono | tidak ada | kartu foto B&W (keyboard, lensa), siluet kepala, strip film, garis + label merah orisinal |
| Tipografi | Helvetica Neue / Didot italic / Menlo, 3 peran | Georgia + system | tiga peran sama (padanan Liberation di Linux, dicatat), aksen serif italic |
| Gerak teks | masuk 0,38 dtk rise+blur, keluar 0,22 dtk, drift, stepped 12 fps | outline pindah | persis parameter style.json; numeral serif "3" berlanjut melintasi potongan full→collage |
| Caption | sans medium, aksen serif italic, y 0,905, fade 0,12/0,14, timing kata | tidak ada | 5 cue Bahasa Indonesia, kata menyala per kata, aksen italic |
| Grain/bloom | grain halus monokrom pola baru tiap frame (insert 0,034, collage 0,028, presenter 0,011); bloom threshold 0,72 amount 0,16 | tidak ada | canvas grain seed indeks frame per scene + lapisan bloom; toggle keduanya |
| SFX | 24 klip whoosh/shutter/click, halus ≈14 dB di bawah suara | tidak ada | sintesis WebAudio orisinal (whoosh/shutter/pop/shine) di titik transisi; toggle, mati default |
| Format | master lalu 9:16/4:5/5:4; split jadi cut penuh di 9:16/4:5 | tidak ada | tombol 16:9/9:16/4:5/5:4, split jadi layar penuh di portrait, caption lebih pendek |
| Alur skill | setup → wawancara 3 ronde → studi gaya → bangun → format → cek ekspor → deliver | 5 baris ringkas | panel alur 6 langkah + tabel parameter style.json + deviasi + lisensi |

## Bukti MP4 lokal

`demos/faiz-editorial-film-edit/example.mp4` dirender dari demo yang sama:
432 frame 960×540 @24 fps ditangkap headless Chromium lewat CDP dengan
`render(t)` deterministik (grain seed indeks frame), audio SFX sintesis
numpy (whoosh/shutter/pop/shine, tanpa suara ucapan), encode ffmpeg 8.1.2
libx264 CRF 19 + AAC 96k:

```
codec_name=h264  width=960  height=540  r_frame_rate=24/1
codec_name=aac   sample_rate=48000  channels=1
duration=18.000000  size=3809236  bit_rate=1684751 (render pertama)
mean_volume=-33.1 dB  max_volume=-1.1 dB  decode penuh OK
sha256 01f2cd94393f58725e38f6c041ada8f84eda8466eaba672621524145b01a5544
```

Frame ekstrak detik 1,0/2,6/3,81 (split masuk)/5,6/9,0/10,2 (numeral 3)/
11,2 (3 melintasi potongan)/12,6/16,6: `sesudah-contact-sheet-mp4.jpg`.

## File bukti

- `sebelum-desktop-1440x900.png` — demo lama sebelum dibangun ulang.
- `sesudah-desktop-1440x900.png` — halaman baru, scene split (t=5,6).
- `sesudah-mobile-390x844.png` — mobile, scene presenter (t=2,6), tanpa overflow.
- `sesudah-contact-sheet-mp4.jpg` — 9 frame dari MP4 final.
- Screenshot sumber asli tidak disimpan di repo (aset kreator lain, tanpa lisensi
  pakai ulang); banding dilakukan terhadap frame sheet yang dibuka hari ini.

## Deviasi yang tersisa (jujur)

1. Mesin raea (macOS Apple Silicon/GPU), mask BiRefNet, face-tracking YuNet, dan
   transkrip AssemblyAI tidak dijalankan; urutan lapis meniru hasil mask.
2. Presenter/ruang/arsip/kolase ilustrasi SVG prosedural orisinal, bukan footage
   atau foto arsip; tidak ada ucapan, caption menampilkan naskah demo.
3. Font Helvetica Neue/Didot/Menlo diganti padanan lokal Liberation di Linux.
4. Reframe format lain CSS, bukan face-tracking; grain overlay-blend canvas,
   bloom gradien+blur — pendekatan visual parameter style.json, bukan pipeline
   Python/raea sumber.
