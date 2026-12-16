# Deep Dive — Impeccable

Status fidelitas: **1:1 dengan deviasi tercatat** — prinsip, token desain, daftar 24 perintah,
dan katalog slop diambil persis dari situs/repo resmi; demo menerapkan prinsip itu pada
antarmuka contoh buatan sendiri (panel undangan tim, mengikuti contoh `typeset` di situsnya),
bukan menyalin halaman aslinya, dan detector aslinya tidak dijalankan pada demo ini.

## Sumber yang benar-benar dibuka (2026-12-15)

- [VERIFIED] https://impeccable.style/ — judul "Impeccable: the bar for what you ship with AI
  agents"; hero "Detects and removes AI slop", "63 checks", contoh interaktif `typeset`
  dengan fader dan tiga temuan, rel perintah, contoh percakapan `/impeccable polish` +
  `/impeccable live`, bagian design system / PRODUCT.md / DESIGN.md / hook, instalasi
  3 langkah.
- [VERIFIED] https://impeccable.style/slop — katalog pola: 63 aturan detector + 6 pola
  design review, dikelompokkan Design system / Visual Details / Typography / Color &
  Contrast / Layout & Space / Motion / Copy / Imagery / General quality / Whole sites
  (tiga situs fiktif: "The 2022 look", "How Claude designs", "How GPT designs").
- [VERIFIED] https://impeccable.style/docs — command reference berkelompok Create 2 /
  Evaluate 2 / Refine 8 / Simplify 3 / Harden 4 / System 5 (= 24).
- [VERIFIED] https://github.com/pbakaus/impeccable @ `f62fb69` — 126.500 star, 7.734 fork,
  190 rilis, lisensi Apache-2.0, topik agent-skills/ai/anti-slop/design/slop. README,
  `package.json` (versi **4.13.8**, penulis Paul Bakaus, Node ≥18.19 untuk `npx`),
  `DESIGN.md` (token lengkap) dibaca via GitHub connector.

## Bahan persis

| Bahan | Versi/isi | Peran | Bukti |
|---|---|---|---|
| Skill Impeccable | 4.13.8 | Kosakata desain di dalam agen: steer/review/finish | `package.json`, README |
| Detector | 63 aturan deterministik + 6 pola review | Menandai tells + masalah mutu; tanpa LLM/API key | situs `/slop`, README |
| CLI `impeccable` | bin `cli/bin/cli.js`; engine biner mandiri di `~/.impeccable/bin/` | install/update/detect di terminal & CI | README, `package.json` |
| Hook desain | PostToolUse + Stop (Codex), plugin (Hermes) | Memeriksa tiap edit UI agen, mengembalikan temuan | situs, README |
| Live mode | overlay di dev server (Vite/Next/SvelteKit/Astro/Nuxt/HTML polos) | Pilih elemen, putar varian, tulis balik ke sumber | README |
| Ekstensi Chrome | overlay temuan di halaman live | Review visual situs mana pun | README, `/slop` |
| `PRODUCT.md` | ditulis `/impeccable init` | Pengguna, tujuan, batasan; dibaca tiap perintah | situs, README |
| `DESIGN.md` | ditulis `/impeccable document` | Sistem visual; detector menandai font/warna/ukuran/radius di luarnya | situs `/slop` |
| Instalasi | `npx impeccable install` (tanpa akun); `--providers=…`, `--scope=project\|global`; Copilot app built-in (Settings → Experimental); plugin Claude Code `/plugin marketplace add pbakaus/impeccable`; submodule git untuk pin tim | Menyesuaikan build per alat koding | README, situs |
| Alat didukung | Claude Code, Grok Build, Codex CLI, GitHub Copilot, Devin, Replit Agent, Gemini CLI, OpenCode, Google Antigravity, Kiro, Trae, Rovo Dev, Qoder, Mistral Vibe, Pi, Hermes Agent, DeepSeek Harness, Veto, Muse (19) | Target installer | README |
| Update | `npx impeccable update` | Menyegarkan instalasi | situs, README |

24 perintah [VERIFIED, README + docs]: Steer — `bolder quieter distill colorize typeset
layout animate delight overdrive`; Review — `critique` (skor heuristik usability, prioritas
perbaikan), `audit` (aksesibilitas/performa/tema/responsif, P0–P3); Finish — `polish harden
clarify adapt optimize onboard`; Iterate live — `live generate`; Plan/set up — `shape init
document extract`. Ke-24 `craft` alias deprecated. Di Codex: `$impeccable` / `/skills`.
Pin: `/impeccable pin audit` → `/audit`.

Detector [VERIFIED]: tiga jalan — hook di agen; CLI/CI `npx impeccable detect src/` /
URL render (Chrome/Edge terpasang) / `--json` / `--github` / `--sarif` / `--list-rules` /
`--report-unused-ignores`; ekstensi Chrome. Exit 2 = ada temuan, exit 1 = target gagal
dipindai. File sumber JSX/TSX hanya aturan pola; aturan render (kontras rendah, teks mungil)
jalan saat memindai URL. Waive per nilai (`impeccable ignores add-value overused-font Inter
--reason "Brand font"`) atau per file (`<!-- impeccable-disable overused-font: alasan -->`);
waiver basi dilaporkan CI.

## Prompt/perintah penulis yang dibagikan untuk dipakai ulang

Diterbitkan untuk dipasang agen lain (Apache-2.0). Contoh pendek berkredit (situs/README
Impeccable, Paul Bakaus):

- `/impeccable polish` the pricing page. Keep our sharp corners and sober palette. Remove the AI tells.
- `/impeccable bolder the pricing cards` — "Make it pop" menyuruh agen menebak; perintah
  bernama memuat playbook satu gerakan ke satu target.
- Setup via agen: `curl -fsSL https://impeccable.style/prompts/agent-setup.md` (ditempel ke
  Claude Code/Codex/Grok Build di folder proyek).

## Parameter terukur (dari `DESIGN.md` repo — sistem "Paper and Instruments")

- North star: "Paper and instruments. Neutral paper and ink, gold as jewelry, patina where
  color must read." Kertas/ink chroma-0, tanpa cast hangat, tanpa latar section gelap;
  warna hanya emas perhiasan, patina untuk status, vermilion untuk gagal. Satu tema terang.
- Warna oklch persis: kinpaku `oklch(84% .19 80.46)`, vivid `87% .20 85`, rich `77% .13 82`,
  deep `61% .085 78`, on-gold `14% .018 95`; patina `70% .12 188`, pale `82% .07 188`,
  deep `46% .08 188`, ink `38% .08 188`; vermilion `52% .16 35`; paper `97.8% 0 0`,
  raised `99.5%`, deep `95%`, gray `92%`, gray-2 `88%`; ink `13%`, text `22%`, muted `46%`,
  faint `56%`; rule ink 8%, edge ink 45%.
- Tipografi: display "Alumni Sans" weight 200 lh 1.2; wordmark "Avenir Next Condensed"
  13px/600 ls .16em; title/body "Avenir Next" stack (13/12px di UI rapat, lh 1.5); bundled
  "Albert Sans"; label mono 11px/600 ls .12em; tag mono 9px ls .06em. Skala ukuran:
  9,10,11,12,13,14,15,16,17,20,22,24,25.6,36,40,48,52,104px. Lantai fungsional 11px.
- Radius: xs 2, sm 3, md 8, button 10, panel 12, card 14, sheet 16, pill 999px.
  Spacing: 4/8/12/20px. Tombol primer kinpaku/on-gold tinggi 40px, hover vivid; sekunder
  paper-deep → gray. Tag kinpaku radius 3 padding 0 5px.
- Contoh `typeset` di situs: perintah + "refine fader" + tiga temuan bernomor ("Title and
  button compete for attention", "Extra details distract from inviting your team",
  "Pending invitations look like active teammates") — demo memakai struktur ini persis.
- Tells yang disebut contoh polish: AI beige · italic serif · side-tab · pulsing dot;
  hasil akhir "0 detector findings". Demo lapisan kiri sengaja memuat keempatnya.
- Katalog slop (nama aturan persis, sebagian): Decorative grid-line background, Hard offset
  shadow, Glassmorphism everywhere, Side-tab accent border, Extreme border-radius on cards,
  Label above a heading, Tiny interface text, Flat type hierarchy, Icon tile stacked above
  heading, Italic serif display headline, Overused font, Radial-gradient halo, AI color
  palette, Dark mode with glowing accents, Gradient text, Gray text on colored background,
  Cream/beige palette, Identical card grids, Nested cards, Monotonous spacing, Pulsing
  status dot, Bounce or elastic easing, Generic marketing claims, Low-contrast text,
  Skipped heading level, Tiny body text; plus 4 aturan di luar DESIGN.md (font/color/
  radius/font-size).

## Lisensi

[VERIFIED] Apache-2.0 (`LICENSE`, `package.json`, metadata GitHub), © Paul Bakaus.
Token, nama perintah, dan nama aturan boleh dipakai ulang dengan atribusi; demo mengkreditkan
di header/footer. Ada juga Pro/Team berbayar di app.impeccable.style [VERIFIED keberadaannya
di docs; isinya tidak dibuka].

## Yang tidak terverifikasi

- [GUESS] Apakah tautan X asal katalog (`t.co/fNRmUGcUXZ`) menunjuk situs/repo ini persis;
  katalog hanya menyimpan URL ter-resolve impeccable.style, yang cocok.
- Perilaku runtime situs (fader, rel perintah geser samping, animasi contoh percakapan)
  disimpulkan dari teks ter-fetch [LIKELY], tidak dioperasikan di browser live.
- Isi playbook per perintah di dalam skill tidak dibaca baris-per-baris; ringkasan demo dari
  README/docs resmi.
- Klaim mutu hasil (perbandingan with/without, case study Neo Mirai) adalah klaim penulis,
  tidak diuji ulang di sini.

## Deviasi dari 1:1 + alasan

1. Demo bukan salinan halaman impeccable.style; ia menerapkan sistem desain + struktur
   contoh `typeset` resmi pada antarmuka undangan tim berbahasa Indonesia buatan sendiri.
   Alasan: entri ini tentang prinsip/skill, bukan halaman marketing; menyalin halaman penuh
   tidak mengajarkan pemakaian.
2. Fader demo crossfade opacity + temuan gugur pada ambang 25/50/75/100%; fader asli
   [LIKELY] menginterpolasi properti specimen. Alasan: tanpa akses runtime asli, crossfade
   jujur dan terukur.
3. Font display/body dimuat dari Google Fonts CDN (Alumni Sans, Albert Sans, JetBrains
   Mono sebagai pengganti mono sistem); "Avenir Next" tidak tersedia bebas di web, stack
   resmi tetap ditulis pertama. Alasan lisensi/ketersediaan.
4. Detector asli tidak dijalankan; panel temuan mensimulasikan 4 tells contoh resmi.
   Menjalankan `npx impeccable detect` butuh instalasi di proyek uji — dicatat sebagai
   langkah verifikasi lanjutan, bukan diklaim sudah.
5. Statistik "19 alat" dihitung dari daftar README; situs tidak menampilkan angka itu.

## Status fidelitas

**1:1 dengan deviasi tercatat** — bahan, token, perintah, dan katalog aturan persis sumber
resmi per 2026-12-15; penyajian demo orisinal berbahasa Indonesia.

## Audit 1:1 2026-12-15

Situs, docs, dan repo dibuka ulang. Repo HEAD sudah bergerak dari
`f62fb69` ke `92667ef` (197 rilis); versi paket terbaru tidak
dinyatakan di demo karena tidak terverifikasi dari sumber primer
pada audit ini — demo tetap melabeli 4.13.8 sebagai versi dossier.
Dua taksonomi resmi hidup berdampingan: README mengelompokkan
Steer/Review/Finish/Iterate live/Plan (23 perintah + `craft`
deprecated = 24, yang diikuti demo), sedangkan halaman docs
mengelompokkan Create 2 / Evaluate 2 / Refine 8 / Simplify 3 /
Harden 4 / System 5. Contoh `typeset` + tiga temuan + empat tells
persis seperti dossier. Cacat visual lama: meta header terpotong
di kanan pada 1200 px — diperbaiki; fader kini menerima
`?fader=0..100` untuk QA/screenshot keadaan bersih.

## Gelombang 3 web-ui 2026-12-16

Hero sumber berubah total sejak dossier: nav Home/Designing/Gallery/Docs/Slop/Live/Pro/
Pricing + pill GitHub 126k, specimen before/after "LAUNCH / 14" dengan seam emas yang
bisa digeser dan switcher `/polish` `/distill` `/clarify` di kiri, judul Alumni Sans
72px "The missing design vocabulary for agents." + tombol hitam Install di kanan.
Screenshot banding viewport sama 1440x900:
`docs/screenshots/web-ui-gelombang3/impeccable-source-1440x900.png` (mirror aset sumber
di /tmp karena proxy Chromium VM tak mendukung auth; hanya untuk foto banding, asetnya
tidak masuk repo), `impeccable-result-1440x900.png`, `impeccable-comparison.png`,
`impeccable-result-mobile-390x844.png`. Demo dibangun ulang mengikuti komposisi itu:
seam before/after bisa digeser (clip-path), switcher mengubah copy lapisan sesudah,
judul terjemahan Indonesia, tombol Pasang menyalin `npx impeccable install`. Bagian
bawah (fader typeset, 24 perintah, katalog slop, PRODUCT/DESIGN/hooks) dipertahankan.

Deviasi gelombang 3: (1) copy Indonesia, bukan teks Inggris sumber; (2) logo lockup
asli diganti mark slash buatan sendiri + wordmark teks; (3) logo alat di bawah CTA
diganti daftar nama mono (logo pihak ketiga tidak disalin); (4) kartu testimoni sumber
tidak ditiru (tidak mengarang testimoni) — diganti strip statistik 63/24/0/19;
(5) switcher demo mengubah copy specimen, perilaku persis switcher sumber tidak
dioperasikan di browser live [LIKELY mirip]; (6) tautan nav Designing/Gallery/Live/
Pro/Pricing menunjuk docs/slop resmi terdekat, bukan halaman persisnya.
