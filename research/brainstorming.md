# Dossier: brainstorming

Tanggal riset: 2026-12-15; dibangun ulang 2026-12-16 (referensi gelombang 2).
Status fidelitas: **1:1 dengan deviasi tercatat** (alur, gerbang, dan parameter
kunci skill dijalankan nyata dalam demo orisinal; teks/kode/aset sumber tidak
disalin — lihat Deviasi).

## Sumber yang benar-benar dibuka

- https://github.com/julianromli/ai-skills/tree/main/skills/brainstorming —
  clone dangkal 2026-12-15, HEAD `b5f7deba831ca12822eb580c621f648ee3a1020f`.
- 2026-12-16 dibaca ulang raw: `skills/brainstorming/SKILL.md` (301 baris),
  `skills/brainstorming/visual-companion.md` (515 baris),
  `skills/brainstorming/spec-document-reviewer-prompt.md` (82 baris).
- API GitHub repo: `license: null` [VERIFIED 2026-12-16].
- Berkas folder sumber (8): `SKILL.md`, `scripts/frame-template.html`,
  `scripts/helper.js`, `scripts/server.cjs`, `scripts/start-server.sh`,
  `scripts/stop-server.sh`, `spec-document-reviewer-prompt.md`,
  `visual-companion.md`. Skrip sumber tidak dijalankan.

## Isi skill (ringkasan orisinal)

Wajib sebelum kerja kreatif apa pun (fitur, komponen, fungsi baru, ubah
perilaku): gali maksud/kebutuhan/desain sebelum implementasi.

- **Hard-gate**: dilarang memanggil skill implementasi, menulis kode,
  scaffolding, atau aksi implementasi apa pun sebelum desain dipresentasikan
  dan disetujui pengguna — semua proyek, tanpa kecuali.
- **Anti-pattern “terlalu sederhana untuk didesain”**: todo list, utilitas
  satu fungsi, ubah config tetap lewat proses; desain boleh beberapa kalimat,
  persetujuan tidak boleh dilewati.
- **Checklist 9 langkah berurutan**: (1) periksa konteks proyek
  (berkas/dokumen/commit terakhir); (2) tawarkan pendamping visual bila akan
  ada pertanyaan visual — pesan tersendiri; (3) klarifikasi satu per satu
  (tujuan, batasan, kriteria sukses; pilihan ganda lebih disukai);
  (4) usulkan 2–3 pendekatan + trade-off + rekomendasi; (5) sajikan desain
  per bagian diskalakan kompleksitasnya (beberapa kalimat s.d. 200–300 kata:
  arsitektur, komponen, alur data, penanganan galat, pengujian), persetujuan
  sesudah tiap bagian; (6) tulis spec ke
  `docs/superpowers/specs/YYYY-MM-DD-<topik>-design.md` + commit;
  (7) self-review (placeholder, konsistensi, cakupan, ambiguitas — perbaiki
  inline); (8) gerbang review pengguna atas spec tertulis;
  (9) transisi hanya ke skill `writing-plans`.
- **Cakupan**: permintaan multi-subsistem (mis. chat + file + billing +
  analitik) ditandai segera, dipecah jadi sub-proyek, brainstorm yang pertama;
  tiap sub-proyek siklus spec → rencana → implementasi sendiri.
- **Desain isolasi**: unit kecil satu tujuan, antarmuka terdefinisi, bisa
  diuji sendiri; di codebase lama ikuti pola yang ada, tanpa refactoring tak
  terkait.
- **Prinsip**: satu pertanyaan per pesan, pilihan ganda, YAGNI tanpa ampun,
  selalu alternatif, validasi bertahap, fleksibel mundur-klarifikasi.
- **Pendamping visual**: browser untuk mockup/wireframe/diagram/perbandingan
  visual; terminal untuk teks/trade-off/keputusan konseptual — diputuskan per
  pertanyaan (“lebih mudah dilihat daripada dibaca?”). Server menyajikan
  berkas HTML terbaru di `screen_dir`, klik tercatat JSON-lines di
  `state_dir/events`, fragmen dibungkus frame template (kelas
  `.options/.option/.cards/.mockup/.split/.pros-cons`), 2–4 opsi per layar,
  nama berkas semantik tak pernah dipakai ulang, layar tunggu saat kembali ke
  terminal, server mati sendiri sesudah 30 menit diam.
- **Prompt peninjau spec**: subagent memeriksa kelengkapan, konsistensi,
  kejelasan, cakupan, YAGNI; kalibrasi “setujui kecuali celah serius”;
  keluaran Status Approved/Issues Found + Issues + Recommendations.

## Lisensi + atribusi

Tidak ada lisensi eksplisit (`license: null`, tanpa LICENSE root/folder)
[VERIFIED API GitHub 2026-12-16] — entri ini ringkasan orisinal berbahasa
Indonesia + demo implementasi sendiri dengan atribusi ke
julianromli/ai-skills; teks panjang, kode, dan aset sumber tidak disalin.

## Vonis demo lama (sebelum bangun ulang)

Slop template. Demo lama (12.200 byte) hanya memajang 5 kartu statis
(“Gali maksud … Pendamping visual”) dan tombol “Putar urutan/Langkah berikut”
yang menggeser highlight kartu — proses brainstorming-nya sendiri tidak
dijalankan: tidak ada pertanyaan, opsi, trade-off, persetujuan per bagian,
atau spec. Sekitar 70% CSS-nya sisa scene template bersama yang tidak dipakai
(browser/sidebar/film/swatches/morph/plus-lighter/gutter/dither/iso).
Screenshot lama: `docs/screenshots/referensi-gelombang2/brainstorming/lama-desktop.png`.

## Demo yang dibangun ulang (`demos/brainstorming/index.html`, 44.630 byte)

Sesi brainstorming interaktif nyata satu berkas, Bahasa Indonesia, tanpa CDN:

- Hard-gate tampil di muka; tombol “Langsung coding saja” terkunci.
- 3 skenario latihan (ekspor CSV = contoh katalog; todo list = anti-pattern;
  platform chat+file+billing+analitik = dekomposisi) **atau ide bebas**
  pengguna (deteksi multi-subsistem & pertanyaan visual dari kata kunci).
- Langkah 1 konteks: hasil pemeriksaan berkas/commit/pola + penilaian
  cakupan; skenario besar memicu jalur dekomposisi.
- Langkah 2 tawaran pendamping visual sebagai pesan tersendiri (dilewati
  dengan alasan bila topik tak visual); menerima ≠ semua lewat browser.
- Langkah 3 klarifikasi **satu per satu**, pilihan ganda A/B/C + jawaban
  terbuka; di tengahnya pertanyaan tata letak sungguhan lewat panel
  pendamping visual (3 wireframe klik-able, klik tercatat sebagai event JSON
  gaya `state/events`, URL localhost + nama berkas semantik).
- Langkah 4 tiga pendekatan dengan pro/kontra dan rekomendasi disebut duluan.
- Langkah 5 desain 5 bagian (arsitektur, komponen & alur data, penanganan
  galat, pengujian, di luar cakupan/YAGNI), setujui/revisi per bagian —
  revisi pengguna dicatat dan diterapkan sebelum maju.
- Langkah 6–7 spec ter-generate dari jawaban nyata ke path
  `docs/superpowers/specs/YYYY-MM-DD-<topik>-design.md`, bisa disunting dan
  diunduh .md; self-review **membaca teks spec apa adanya** (pindai
  TBD/TODO/placeholder, bagian wajib, kata ambigu, cakupan multi-subsistem,
  YAGNI) dengan status Approved/Issues Found — ada tombol menyisipkan “TBD”
  untuk membuktikan review-nya menggigit.
- Langkah 8 gerbang review pengguna (minta perubahan = kembali ke spec +
  ulangi review); langkah 9 terminal writing-plans, skill lain ditolak.
- Sidebar: checklist 9 langkah berstatus hidup + diagram alur proses
  (kotak/diamond/terminal ganda) yang menyala mengikuti langkah + prinsip
  kunci.

Verifikasi: `node --check` JS lolos; Chromium headless `?state=spec`
menjalankan sesi ekspor CSV ujung-ke-ujung sampai “Status review: Approved”
[VERIFIED dump-dom 2026-12-16]; screenshot desktop/mobile/spec di
`docs/screenshots/referensi-gelombang2/brainstorming/`
(`baru-desktop.png`, `baru-mobile.png`, `baru-spec-desktop.png`) dan
`demos/brainstorming/screenshot.png` 1200×800 diperbarui.

## Deviasi dari 1:1 + alasan

1. Fasilitatornya mesin aturan deterministik (templat skenario), bukan agen
   LLM — pertanyaan/pendekatan tidak berpenalaran bebas atas ide pengguna;
   ide bebas tetap menjalani gerbang dan urutan yang sama.
2. Server pendamping visual sumber (`scripts/server.cjs` dkk.) tidak
   dijalankan; panel di halaman meniru kontraknya (layar terbaru, klik =
   event JSON) tanpa proses/port sungguhan.
3. Spec tidak di-commit ke git; diganti unduhan berkas .md dari browser.
4. Langkah terminal berhenti di gerbang `writing-plans`; skill itu tidak
   dijalankan.
5. Teks sumber diringkas/diparafrase Bahasa Indonesia, bukan verbatim,
   kecuali istilah teknis dan parameter yang memang harus persis.

## Yang tidak terverifikasi

- Perilaku runtime server pendamping sumber tidak dijalankan.
- Kepemilikan hak aset pihak ketiga di folder sumber tidak diaudit di luar
  lisensi (yang memang tidak ada).

## Status fidelitas

**1:1 dengan deviasi tercatat** — urutan 9 langkah, hard-gate, anti-pattern,
aturan satu-pertanyaan, 2–3 pendekatan + rekomendasi, persetujuan per bagian,
path spec, kategori self-review/peninjau, gerbang review, dan terminal
writing-plans semuanya dijalankan; yang diganti hanya mesin fasilitator,
server pendamping, commit git, dan eksekusi writing-plans (deviasi di atas).

## Field katalog yang disarankan (belum diterapkan)

- `flow`: ["Periksa konteks proyek (berkas, dokumen, commit terakhir)",
  "Tawarkan pendamping visual sebagai pesan tersendiri bila ada pertanyaan visual",
  "Klarifikasi satu per satu: tujuan, batasan, kriteria sukses",
  "Usulkan 2–3 pendekatan dengan trade-off dan rekomendasi",
  "Sajikan desain per bagian, minta persetujuan tiap bagian",
  "Tulis spec ke docs/superpowers/specs/YYYY-MM-DD-<topik>-design.md + commit",
  "Self-review spec: placeholder, konsistensi, cakupan, ambiguitas",
  "Gerbang review pengguna atas spec tertulis",
  "Transisi hanya ke writing-plans"]
- `inputs`: ["Permintaan fitur/perubahan/kerja kreatif", "Konteks codebase yang ada"]
- `outputs`: ["Dokumen spec desain yang disetujui per bagian dan lolos review",
  "Keputusan pendekatan + trade-off tercatat"]
- `pitfalls`: ["Langsung coding karena tugas terasa terlalu sederhana",
  "Bertanya banyak hal sekaligus dalam satu pesan",
  "Menggabung tawaran pendamping visual dengan pertanyaan klarifikasi",
  "Melewati persetujuan desain per bagian atau gerbang review spec",
  "Satu spec raksasa untuk banyak subsistem independen",
  "Melompat ke skill implementasi selain writing-plans"]
- `materials`: ["Checklist 9 langkah + diagram alur proses (SKILL.md)",
  "visual-companion.md + server pendamping (scripts/)",
  "spec-document-reviewer-prompt.md"]
- `license`: "Tidak ada lisensi eksplisit (license: null di API GitHub, tanpa
  LICENSE) [VERIFIED 2026-12-16] — ringkasan orisinal + atribusi; teks sumber
  tidak disalin"
- `fidelity`: "1:1 dengan deviasi tercatat" (tetap)
- `demo_screenshot`: tetap `demos/brainstorming/screenshot.png` (diperbarui)
