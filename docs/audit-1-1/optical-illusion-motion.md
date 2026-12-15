# Audit 1:1 — optical-illusion-motion

Tanggal audit: 2026-12-15. Vonis: **partial terhalang** (tetap; tidak naik kelas).

## Bukti sumber yang dibuka

- [VERIFIED segar] https://gpt6-3-library.vercel.app/data.json dibuka ulang
  2026-12-15 (crawl browser 08:56 UTC): meta updated 2026-12-13, count 528.
  Item @Elizaveta_ai (Elizaveta Zabrodskaya) persis dossier: 2026-12-12 21:58,
  motion/other, judul "This is wild.", deskripsi terpotong "…GPT-6.3 Astra
  shotted this viral optical illusion. Pause the video. The dog disappears",
  prompt kosong, durasi 14,1 dtk, 1206×1106, views 9.209.259, likes 49.321.
- Video penulis tidak ditonton dan frame-nya tidak disalin ke repo (lisensi
  karya tidak jelas; aturan entri: karya penulis tidak disalin). Teknik persis
  "anjing menghilang" tetap tidak diketahui.
- Screenshot sumber: **terhalang egress**. Chromium headless lokal tidak bisa
  membuka situs eksternal (proxy VM: `ERR_NO_SUPPORTED_PROXIES`, lalu
  `ERR_TUNNEL_CONNECTION_FAILED` setelah auth CDP). PNG blank hasil percobaan
  dihapus agar tidak jadi bukti palsu. Perbandingan sumber bersandar teks
  data.json di atas, bukan screenshot.
- Screenshot hasil (1200×800, Chromium headless lokal):
  `docs/screenshots/audit-1-1/optical-illusion-motion-hasil-drift-t0.png`,
  `-hasil-snakes.png`, `-hasil-after-0s.png`, `-hasil-after-5s.png`,
  `-hasil-after-10s.png`, `-hasil-after-uji.png`.

## Frame berurutan + timing terukur (demo, CDP, waktu nyata)

- Peripheral drift diam terbukti: hash canvas t0 = t+2 dtk
  (`c9af6e0a:323642`, identik). Cincin 4 nada sama (`f5fd97fb:344290`).
- Motion aftereffect: frame 0/5/10 dtk berbeda (berputar nyata, timer
  15,0 → 10,0 → 5,0 dtk tepat di target), pola uji muncul pada
  **15.031,7 ms** dari klik Mulai (target 15.000 ms; selisih 31,7 ms ≈
  2 frame). Kecepatan putar kode: 0,0016 rad/ms = 1,6 rad/dtk, periode
  3,93 dtk, total 24 rad ≈ 3,82 putaran selama adaptasi.
- Pola uji diam terbukti: hash canvas uji = uji+2 dtk (`c85bd257:161714`).
- Parameter kode cocok dossier/skill: drift 6 cakram × 3 gelang × 28 segmen,
  ramp sawtooth 7 langkah, arah cakram tetangga berlawanan, slider kontras
  15–100%; 4 nada 12 cakram × 3 gelang × 16 segmen, nada
  #111111/#2e4a8a/#ffffff/#f2e39a; aftereffect 6 gelang × 24 sektor.

## Perbedaan ditemukan

1. Skill entri ini mewajibkan "peringatan fotosensitivitas + tombol berhenti
   selalu ada" dan menghormati `prefers-reduced-motion`, tetapi demo tidak
   punya tombol berhenti (hanya ganti tab) dan tidak membaca
   `prefers-reduced-motion` di JS.
2. Sumber tetap hanya metadata terpotong tanpa prompt; tidak ada anjing,
   tidak ada mekanisme persis penulis di demo — tiga mekanisme literatur
   publik (peripheral drift, urutan 4 nada, motion aftereffect) adalah
   pengganti yang dinyatakan terbuka di demo dan dossier.

## Perbaikan (slug ini saja)

- Tombol **Berhenti** di panel aftereffect: membatalkan rAF, reset timer ke
  15,0 dtk, pola kembali siap. Terverifikasi headless: timer berjalan
  12,5 dtk → klik Berhenti → 15,0 dtk / tag "Motion aftereffect · siap",
  dan tetap berhenti setelah 1,5 dtk.
- Catatan `prefers-reduced-motion` tampil bila media query aktif: adaptasi
  hanya berputar atas klik Mulai eksplisit, Berhenti selalu tersedia.
- `demos/optical-illusion-motion/screenshot.png` disegarkan
  (`scripts/demo_screenshots.py`, OK 152 KB).

## Deviasi yang tersisa + alasan

1. Tidak ada anjing/frame penulis: lisensi tidak jelas + deskripsi terpotong;
   diganti tiga mekanisme publik prosedural sendiri (atribusi peneliti).
2. Cincin 4 nada susunan sendiri, bukan salinan rotating snakes Kitaoka.
3. Adaptasi 15 dtk (literatur sering 20–30 dtk) agar demo selesai; dicatat.
4. Screenshot sumber tidak ada: egress Chromium lokal terhalang proxy VM
   (bukti error di atas); sumber diverifikasi lewat teks data.json.

## Vonis

**partial terhalang** — sebab persis tidak berubah: sumber hanya metadata
terpotong tanpa prompt dan teknik penulis tidak terjangkau dibandingkan
tanpa menyalin karyanya. Yang bisa diverifikasi (ketiadaan gerak ilusi 1–2,
timing adaptasi 15 dtk, kontrol pembuktian) lolos terukur.
