# Dossier: recreate-animation-page-astra

Penulis sumber: Bruno (@BrunoF566). Judul katalog: "How to recreate ANY ANIMATION PAGE with
GPT 6.3 ASTRA (FREE prompts)". Sumber: https://x.com/BrunoF566/status/2132221526166683784
Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat** (bukan
terverifikasi penuh — tidak ada perbandingan screenshot sumber-vs-demo).

## Sumber yang dibuka

| Sumber | Tanggal | Hasil |
|---|---|---|
| Artikel X Bruno 14 Des 2026 | 2026-12-15 02:32–02:36 WIB | Dibuka penuh di live browser Maringai (hanya-baca), tanpa login wall/captcha. Ringkasan sah di `deep-dive-browser/x-findings.md`; prompt panjang tidak disalin utuh. |

Catatan koreksi: dossier lama menafsirkan artikel ini sebagai rekreasi *halaman web* animasi
(Record→Rebuild→Review) karena artikel tidak terbaca. Isi sebenarnya adalah sistem
**merekreasi format halaman/akun animasi vertikal** (episode animasi pendek), bukan halaman
web. Tafsir lama dibuang.

## Sistem penulis

Animasi sebagai kode, karakter = fungsi, caption font asli, kamera = angka.

Bahan: "GPT 6.3 Astra" (**klaim penulis**), Codex/ChatGPT desktop, Python + Cairo **atau**
HTML Canvas + FFmpeg, JSON per episode, **720×1280 30fps**, SFX disintesis di kode sinkron
timestamp JSON, **6 still QC** sebelum render penuh.

Aturan: curi **format**, bukan karakter/cerita; hook di detik pertama; caption <6 kata;
penutup dua opsi/pelajaran.

## 4 prompt inti (diringkas berparameter)

1. **Style bible JSON** dari 4 video: canvas, palette hex, character, backgrounds, camera,
   captions, audio, structure beat/detik, engagement, fixed vs variable; tulis `unsure`,
   jangan menebak.
2. **Renderer** MP4 vertikal: satu fungsi per scene, satu JSON per episode.
3. **Diff loop**: 10 perbedaan terbesar vs referensi, perbaiki 5 teratas, ulangi sampai
   sisa <3.
4. **Episode baru hanya JSON**: caption <6 kata, penutup dua opsi/pelajaran.

## Contoh format

- **oddhourtales** — horor vektor datar: kamera tetap + slow push-in, notepad aturan,
  HUD game, caption lower-third 1 kata aksen, kartu voting.
- **allyollyo** — menyetir low-poly malam: 16:9 di dalam frame vertikal dengan bar hitam
  caption, 4 shot hard cut, tanpa voice, audio kejadian layar.

Demo merekreasi kedua format prosedural dalam canvas 720×1280: (a) kamar horor vektor datar
dengan push-in, notepad, HUD nyawa/sanity, caption <6 kata 1 kata aksen merah, kartu voting
interaktif; (b) menyetir malam low-poly prosedural (jalan perspektif, lampu jalan, dashboard,
setir) 16:9 dalam bar hitam, 4 shot hard cut tiap 3 detik, caption di bar bawah, tanpa voice.

## Monetisasi (klaim penulis, bukan rekomendasi)

Artikel menyebut Glitchy afiliasi + ManyChat DM keyword (tautan article.affiliateops.uk,
starterpack.affiliateops.uk). Dicatat sebagai klaim penulis saja; bukan rekomendasi dan
tidak diuji.

## Lisensi / klaim belum terverifikasi

- "GPT 6.3 Astra" dan klaim judul "ANY ANIMATION PAGE": klaim penulis.
- Prompt "FREE" bukan lisensi atas format/karakter akun contoh; aturan penulis sendiri:
  curi format, bukan karakter/cerita. Font caption asli tunduk lisensi fontnya.
- Artikel X: tidak ada lisensi pakai ulang terbaca — ringkasan berkredit.

## Deviasi

- Adegan, caption, dan angka voting demo adalah rekonstruksi kami mengikuti parameter
  format temuan; bukan frame asli oddhourtales/allyollyo, dan karakter/cerita tidak disalin.
- Demo tanpa audio: SFX sintesis sinkron JSON adalah parameter sistem penulis, tidak
  direproduksi di halaman demo.
- Palet/hex demo dipilih kami; style bible hex persis akun contoh tidak tercatat di temuan.

## Status fidelitas

**1:1 dengan deviasi tercatat** — sistem, 4 prompt inti, parameter render, dan dua format
contoh mengikuti temuan live browser; belum terverifikasi penuh karena tidak ada
perbandingan screenshot sumber-vs-demo.

## Audit 1:1 2026-12-15 (sore)

Fetch teks X terblokir policy alat dan subagen tanpa live browser, jadi
tidak ada screenshot sumber baru; bukti isi tetap temuan live browser
02:32–02:36 WIB. Demo ditingkatkan: strip **6 still QC** dari fungsi scene
yang sama, label timecode, glow+grain bingkai, perbaikan bug jeda/resume.
Frame berurutan membuktikan sosok muncul bertahap, sanity menurun, shot
hard cut 2→3→4→1. Laporan: `docs/audit-1-1/recreate-animation-page-astra.md`.
Vonis: **1:1 dengan deviasi tercatat** (bukan terverifikasi penuh).

## Gelombang 1 motion 2026-12-16 (bangun ulang demo)

Demo dibangun ulang anti-templat: canvas 720×1280 digerakkan **JSON episode yang bisa
diedit di halaman** (editor + validator aturan penulis: caption <6 kata, kata aksen ada,
hook beat pertama ≤1 dtk, beat urut — penolakan caption 6 kata terverifikasi headless),
karakter siluet = fungsi berparameter `figure`, kamera = angka `camera.pushFrom/pushTo`,
caption lower-third sinkron timestamp beat (1 kata aksen, auto-fit), SFX disintesis
WebAudio per timestamp beat (toggle, mati default), strip 6 still QC dari fungsi scene
yang sama, tabel style bible dengan `unsure` untuk font/hex sumber, checklist diff loop
interaktif (target sisa <3), kartu voting lokal mulai 0 suara (bukan data penonton).
Dua format tetap: (a) horor notepad+HUD sanity/hati+push-in+voting, cerita orisinal
"Kamar 13"; (b) menyetir malam 16:9 dalam bar hitam, 4 shot hard cut (kokpit, dashboard
dekat, spion, rambu), caption di bar bawah, tanpa voice, penutup pelajaran.

Render lokal `demos/recreate-animation-page-astra/example.mp4` dari fungsi `draw()` yang
sama (450 frame headless Chromium + FFmpeg): 720×1280, 30fps, 15,0 dtk, H.264+AAC,
SFX sintesis sinkron timestamp beat, 2.894.155 byte, SHA256 `65d79e71…f3b39c`.
Bukti visual: `docs/screenshots/motion-gelombang1/recreate-animation-page-astra/`
(desktop horor/voting/drive, mobile drive, JSON diedit, frame-horor-1..6,
frame-drive-1..4, comparison-sheet, mp4-frames). Cacat yang ditemukan & diperbaiki
sebelum selesai: caption 5 kata terpotong (auto-fit), glyph hati HUD tidak render
(digambar path), glow lampu jalan berlebihan, sosok terlalu besar di beat tengah.

Deviasi tetap jujur: adegan/caption/palet/font adalah rekonstruksi kami (font caption
asli & hex persis akun contoh `unsure`, tidak tercatat di temuan); karakter/cerita
oddhourtales/allyollyo tidak disalin; tidak ada screenshot sumber X baru (subagen tanpa
live browser), jadi vonis tetap **1:1 dengan deviasi tercatat**, bukan terverifikasi
penuh. "GPT 6.3 Astra" dan monetisasi afiliasi = klaim penulis.
