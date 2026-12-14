# Deep Dive — motion-design-skill (LottieFiles)

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat** — sumbernya
skill teks (bukan halaman visual), jadi yang direkreasi 1:1 adalah parameter dan resep
geraknya, bukan tampilan; belum dibandingkan screenshot sumber karena tidak ada UI sumber.

## Sumber yang benar-benar dibuka [VERIFIED]

- https://github.com/LottieFiles/motion-design-skill — clone dangkal ke `/tmp/dd-lottie`,
  HEAD `d77a9fc` (2026-11-19). Dibaca: `README.md`, `LICENSE`,
  `skills/motion-design/SKILL.md` (metadata version `1.0.0`, author LottieFiles),
  `reference/timing-easing-tables.md`, `patterns/entrance-exit.md`,
  `patterns/state-feedback.md`, `patterns/multi-element.md`.
- Struktur repo persis: `skills/motion-design/{SKILL.md,director/ (8 berkas),patterns/
  (4 berkas),reference/ (5 berkas)}`. Tidak ada kode/renderer di repo [VERIFIED].

## Bahan persis

| Bahan | Versi | Peran | Bukti |
|---|---|---|---|
| Skill `motion-design` | 1.0.0 | Keputusan timing/easing/koreografi, agnostik implementasi | frontmatter SKILL.md |
| Instalasi | — | `npx skills add LottieFiles/motion-design-skill`, 40+ agen | README |
| Creator MCP (opsional, terpisah) | — | Ekspor MP4/GIF/WebM/dotLottie/Lottie JSON | README + SKILL.md |
| Demo ini: Web Animations API bawaan browser | — | Menerapkan angka tabel persis tanpa library tambahan | pilihan kami, sesuai sifat agnostik skill |

Prompt contoh penulis (pendek, berkredit LottieFiles, dari README):
"Choreograph the entrance sequence for this dashboard — hero chart first, then stats
cards, then sidebar" — inilah adegan yang dibangun ulang di demo.

## Parameter terukur [VERIFIED dari SKILL.md + tabel referensi]

- Tiga pilar: Emotional Intent, Visual Narrative, Motion Craft; tiga lapis gerak
  primary/secondary/ambient; checklist 8 langkah sebelum animasi.
- Archetype (satu per proyek): Playful 150–300ms ease-out-back overshoot 10–20%;
  Premium 350–600ms `cubic-bezier(0.4,0,0.2,1)` overshoot 0%; Corporate 200–400ms
  `cubic-bezier(0.2,0,0,1)` overshoot 0–3%; Energetic 100–250ms ease-out-expo
  overshoot 15–30%. Default: Corporate untuk UI, Playful untuk ilustrasi.
- Durasi per elemen: tooltip 80–120ms; tombol/toggle 120–180ms; ikon 150–250ms;
  kartu 200–350ms; modal 300–400ms; transisi halaman 400–600ms; reveal dramatis
  600–1200ms; ambient 2000–20000ms.
- Skala jarak: 50px=0.8x, 100px=1.0x, 200px=1.3x, 300px=1.5x, 400px=1.6x.
  Exit = 65–75% durasi entrance. Hover <100ms, press <150ms, settle 200–300ms,
  error shake 300–400ms.
- Easing arah: entrance ease-out, exit ease-in, on-screen ease-in-out, loop sine,
  rotasi/progress linear. Standar: MD3 `(0.2,0,0,1)`, MD3 Emphasized `(0.05,0.7,0.1,1)`,
  MD3 Accelerate `(0.3,0,1,1)`, Apple HIG `(0.25,0.1,0.25,1)`,
  Bounce settle `(0.175,0.885,0.32,1.275)`, Elastic snap `(0.68,-0.55,0.265,1.55)`.
- Spring: sangat kaku stiffness 400+ damping 25–30; standar 250–350/18–24;
  bouncy 150–250/10–15; sangat bouncy 100–200/5–10; gentle 100–150/20–25.
- Stagger: micro cascade 20–40ms (budget <200ms), standard 50–100ms (<400ms),
  dramatic 100–200ms (<600ms), wave 30–60ms (<500ms); total wajib <500ms.
- Resep dashboard (multi-element): 0ms skeleton, 100ms hero metric 250ms ease-out,
  200ms widget mulai 200ms stagger 60ms, 350ms chart menggambar 300ms, 500ms semua
  mendarat, 650ms ambient pulse mulai.
- Resep list per archetype: Playful 250ms/stagger 60ms/ease-out-back; Premium
  350ms/80ms/`(0.4,0,0.2,1)`; Corporate 200ms/50ms/`(0.2,0,0,1)`;
  Energetic 150ms/30ms/ease-out-expo.
- Entrance slide offset per archetype: Playful 30–50px, Premium 15–25px,
  Corporate 20–30px, Energetic 40–80px. Scale-in: Playful 70–80%, Premium 95–98%,
  Corporate 90–95%, Energetic 50–70%.
- Button press Playful: anticipation scale 0.97 (50ms), squash [1.04,0.96] (100ms),
  overshoot 1.02 settle 1.0 (spring 200ms), ikon turun 2px, bayangan menyusut.
  Premium: 0.98 (80ms) → 1.0 (150ms, tanpa overshoot). Corporate: 0.97 (60ms) →
  1.0 (100ms), overshoot 0–2%, latar gelap 10%.
- Success: container scale 0.9→1.0 200ms ease-out-back overshoot 5–10%, checkmark
  stroke-draw 150ms delay 100ms, total 400–500ms. Error shake: ±10–15px, 2–3 siklus
  amplitudo menurun, ease-in-out 300–400ms, tanpa overshoot.
- Aturan keras: jangan linear untuk gerak spasial; jangan opacity-saja untuk perubahan
  penting; jangan >1/3 layar tanpa keyframe; selalu tiga lapis gerak; aturan 1/3
  elemen (maks 1/3 elemen bergerak bersamaan).

## Lisensi

MIT [VERIFIED: LICENSE + README]. Angka/resep dipakai dengan atribusi; teks skill tidak
disalin verbatim ke demo. Creator MCP adalah layanan terpisah, tidak dipakai di demo.

## Yang tidak terverifikasi

- Warna/font resmi LottieFiles tidak ada di repo (README hanya menautkan SVG dotLottie
  eksternal); palet demo adalah keputusan kami, bukan identitas resmi [GUESS bila diklaim
  sebaliknya — tidak diklaim].
- Berkas director/ lain (disney-principles, emotion-mapping, dll.) tidak dibaca penuh;
  ringkasannya ada di SKILL.md yang dibaca [VERIFIED sebagian].

## Deviasi dari 1:1 + alasan

1. Sumber tidak punya UI; demo adalah instrumen penerapan parameter (archetype switcher
   pada adegan dashboard dari prompt contoh penulis), bukan replika halaman.
2. ease-out-back/ease-out-expo diwujudkan sebagai cubic-bezier dari tabel skill
   (bounce settle untuk back; expo didekati `(0.16,1,0.3,1)` [LIKELY padanan baku]).
3. Spring settle tombol diwujudkan WAAPI keyframes mengikuti angka resep, bukan solver
   spring fisik — skill sendiri agnostik implementasi.

## Fidelitas

1:1 dengan deviasi tercatat: seluruh durasi, stagger, offset, easing, overshoot di demo
diambil dari tabel/resep di atas dan ditampilkan sebagai readout agar bisa diaudit.

## Video contoh

`demos/lottiefiles-motion-design-skill/example.mp4` — 6,0 dtk, H.264
960×540@30, 180 frame, 199.213 byte. Metode: tangkap frame demo lokal via
Chromium headless-shell (cache Playwright) + CDP sederhana — empat archetype
diklik berurutan masing-masing 1,5 dtk (Playful → Premium → Corporate →
Energetic) dan animasi Web Animations API demo dilangkahkan deterministik per
frame (`getAnimations().currentTime`), jadi durasi/offset/stagger/overshoot
yang terlihat persis tabel archetype; viewport 1200×675 (scroll 60px) diskala
FFmpeg (libx264, CRF 23, yuv420p, faststart) ke 960×540. Tanpa audio.
Diverifikasi ffprobe + ekstrak frame tengah tidak kosong.
