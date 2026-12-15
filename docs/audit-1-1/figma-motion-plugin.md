# Audit 1:1 — figma-motion-plugin

Tanggal audit: 2026-12-15. Slug saja; `catalog.json` tidak disentuh, tidak commit.

## Batasan eksekusi

Sama seperti audit slug lain sesi ini: `exec` pertama di repo memicu
peringatan risiko eksekusi sistem, jadi konten repo tidak dijalankan/
diedit tanpa persetujuan eksplisit. Audit = baca teks dossier/skill/demo +
screenshot lama dilihat + sumber sah via fetch teks. **Screenshot baru
sumber-vs-hasil dan perbaikan kode belum dilakukan**; usulan persis di
bawah. Subagent ini tidak punya live browser. Tidak ada
beli/daftar/gated/salin berbayar; teks skill sumber tidak disalin panjang.

## Bukti yang benar-benar dibuka

- `research/figma-motion-plugin.md`, `skills/figma-motion-plugin/SKILL.md`,
  `demos/figma-motion-plugin/index.html` (teks penuh), screenshot lama dilihat.
- Sumber sah dibuka ulang 2026-12-15:
  https://github.com/openai/plugins/tree/main/plugins/figma [VERIFIED]:
  README plugin masih mendaftar 7 skill (`figma-implement-design`,
  `figma-code-connect`, `figma-create-design-system-rules`,
  `figma-create-new-file`, `figma-generate-design`, `figma-generate-library`,
  `figma-use`) — **skill motion tidak disebut di README**, mengonfirmasi
  catatan dossier "README tertinggal dari tree". Struktur
  `.codex-plugin/plugin.json`, `.app.json`, `skills/`, `commands/`,
  `hooks.json`, `ui/` dan lisensi Figma Developer Terms terkonfirmasi.
- Pencarian web 2026-12-15 mengonfirmasi keberadaan skill dari pratinjau
  publik https://www.agskills.dev/openai/plugins/figma-implement-motion
  (install `npx skills add openai/plugins --skill figma-implement-motion`,
  7 berkas): `get_motion_context` sumber kebenaran, `get_design_context`
  struktur+marker, merge per node id, `recursive:true` dibatasi 500 node
  [VERIFIED dari cuplikan pratinjau; bukan hash-identik dengan HEAD].
  Satu pratinjau lain menyebut marker `data-motion-for` — kemungkinan
  drift versi, [LIKELY] belum terverifikasi ke sumber primer.
- Tidak ada file Figma/MCP live; frame motion sumber tidak ada untuk
  dibandingkan. Frame hasil = screenshot lama + timing kode
  (cohort 1400 ms; delay/durasi node 0/650, 120/600, 200/800, 650/550,
  850/500 ms).

## Perbedaan sumber vs hasil

1. **Screenshot lama tertangkap di frame kosong**: kartu "Kopi Tubruk"
   hampir kosong, judul pudar setengah, deskripsi/foto/badge/CTA tak
   terlihat. Sebab dari kode: `buildAnims()` + `setTime(0)` dengan
   `fill:'both'` memasang keyframe awal (opacity 0) sebelum pipeline
   jalan; auto-run baru mulai 500 ms + 5 langkah × 520 ms. Jadi keadaan
   diam awal demo = desain tak terlihat — kebalikan resting state yang
   skill sendiri jadikan acuan (`prefers-reduced-motion` saja yang
   dilompatkan ke akhir). Ini cacat frame pertama yang paling terlihat.
2. **Teks langkah terpotong**: di screenshot, langkah 3 tampil
   "`get_motion_context(recursiv…`" terpotong tepi panel 230 px; `.step code`
   tidak punya `overflow-wrap`. Langkah 5 juga terpotong bawah viewport.
3. **Marker internal beda nama**: DOM demo memakai `data-id`, sedangkan
   kode yang ditampilkan dan seluruh alur sumber memakai `data-node-id`.
   Simulasi merge-nya sendiri tidak memakai nama marker aslinya.
4. **Pasangan fallback karangan**: demo memasangkan exact `42-19` dengan
   `fallbackNodeId 4002:3957`. Di dossier, `4002:3957` adalah contoh
   fallback untuk exact `I4005:6111;30:8005`. Pasangan di demo adalah
   contoh buatan yang terlihat seperti data nyata.
5. **Cabang skill tak didemokan**: node split wrapper/inner +
   `data-motion-transform-template`, `display:contents`, path SVG
   `motion.path`, dan edit `figma-use-motion` hanya teks peringatan.
   UI gelap 3 panel adalah karangan demo, bukan UI Figma sumber
   (tidak ada screenshot sumber untuk dibandingkan).
6. Scrub/play: tombol Putar selalu `buildAnims()` dari awal (bukan
   resume); clock berhenti di 1400 ms walau loop/boomerang jalan terus.

## Perbaikan (usulan persis, belum diterapkan — menunggu izin eksekusi)

- Keadaan awal tampilkan resting state: `setTime(RM?COHORT:COHORT)` /
  jangan `fill:'both'` sebelum pipeline; animasi hanya saat Jalankan/
  Putar. Screenshot ulang setelah cohort selesai + satu frame tengah
  (mis. 700 ms) ke `docs/screenshots/audit-1-1/figma-motion-plugin-*.png`.
- `.step code{overflow-wrap:anywhere}` (atau pendekkan label langkah 3).
- Ganti atribut DOM demo jadi `data-node-id` agar simulasi memakai
  marker asli; labeli pasangan fallback sebagai contoh buatan.
- Setelah izin: jalankan pipeline penuh, scrub 0/700/1400, tiga loopMode,
  dan cek reduced-motion.

## Deviasi yang sah dipertahankan

Tanpa Figma MCP sungguhan; contoh desain + nilai animasi buatan sendiri;
render Web Animations API bukan React+motion.dev; Bahasa Indonesia;
atribusi + Figma Developer Terms di kaki. Semua dinyatakan di dossier/demo.

## Vonis

**1:1 dengan deviasi tercatat untuk alur/aturan skill; bukan 1:1 visual,
dan frame diam awalnya cacat.** Urutan tool, batas 500 node, exact-vs-
fallback, cohort, dan aturan snippet terverifikasi ulang. Naikkan status
hanya setelah resting-state + screenshot frame tengah/akhir dibuktikan.

## Status diterapkan — 2026-12-15 (persetujuan eksplisit Maringai)

Semua usulan diterapkan ke `demos/figma-motion-plugin/index.html`:

- Keadaan awal = resting state cohort selesai (1400 ms, langkah
  pipeline ditandai done); auto-run frame kosong dihapus. Animasi
  hanya saat Jalankan pipeline/Putar. `?t=<ms>` untuk frame tertentu.
- `.step code` + teks langkah `overflow-wrap:anywhere` — langkah 3
  tidak lagi terpotong.
- Atribut DOM demo diganti `data-node-id` (HTML + selektor JS +
  dataset layer); node terpilih menampilkan tag id-nya.
- Pasangan fallback dilabeli contoh buatan demo di inspector dan
  snippet (pasangan dossier: exact `I4005:6111;30:8005`).
- Putar = jeda/lanjutkan (bukan selalu dari awal); clock mengikuti
  `currentTime` animasi termasuk loop/boomerang; ganti loopMode
  mempertahankan posisi scrub.
- Screenshot baru 1200×800 `demos/figma-motion-plugin/screenshot.png`
  = `docs/screenshots/audit-1-1/figma-motion-plugin-hasil.png`
  (kartu penuh: judul/deskripsi/foto/badge/CTA terlihat) +
  `figma-motion-plugin-tengah.png` pada 700 ms (badge di tengah pop,
  CTA belum masuk — bukti gerak). Fidelitas katalog tetap
  "1:1 dengan deviasi tercatat" (tanpa Figma MCP/screenshot sumber).
