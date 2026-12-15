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
