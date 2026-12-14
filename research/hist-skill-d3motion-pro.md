# Dossier: Skill D3 Motion Pro (`hist-skill-d3motion-pro`)

Tanggal deep dive: 2026-12-15. Sumber dibuka: `~/workspace/custom-skills/d3motion_pro/`
(SKILL.md utuh, 5 referensi, scripts/d3motion-core.js), katalog, wrapper + demo lama.
URL yang disebut skill: https://d3motion.pro/web (tidak dibuka; bukan sumber verifikasi di sini).

## Bahan persis (terverifikasi di disk)

| File | Byte | Peran |
|---|---:|---|
| SKILL.md | 2.574 | Router dua mode + bahasa gerak |
| references/source-SKILL.md | 5.686 | Metode sumber (frontmatter `d3motion-pro`) |
| references/design-tokens.md | 3.209 | Token warna/radius/tipografi dark+light+tactile |
| references/interactions.md | 5.727 | 27 resep micro-interaction |
| references/motion-engine.md | 4.602 | Preset spring, draw(t), protokol ekspor |
| references/ui-patterns.md | 12.598 | Bento grid, kursor demo, kamera follow-zoom, checklist anti-slop |
| scripts/d3motion-core.js | 5.973 | Helper JS zero-dependency, 156 baris |
| skill.yaml | 271 | name `d3motion_pro`, include_in_prompt false |

Total 8 file / 40.640 byte (cocok katalog). SHA256 SKILL.md:
`3c1c9baa73d782ae7691272b436f51ed2f43ce3b6b55f4c931d954a4cc16da68`.

## Aturan kunci

- Dua mode: UI interaktif (token + interactions, spring stiffness/damping) vs motion
  deterministik (motion-engine + ui-patterns, properti visual = fungsi waktu murni).
- Jangan kurva linear/generik untuk UI fisik; pilih preset bernama per elemen.
- Spring from-rest untuk travel berbasis waktu; kurva soft critically-damped untuk
  opacity/warna; swap teks/ikon lapisi dua state, jangan hard threshold.
- Permukaan netral tanpa tint biru, satu aksen hero, radius konsentris, tabular numerals.
- Inline d3motion-core.js di script tag biasa untuk HTML mandiri (file lokal tidak
  memblokir module import). Catatan jujur: core memakai sintaks `export`, jadi inline
  apa adanya di script klasik tidak jalan; perlu strip export / type=module.
- Verifikasi frame pertama, intro, tengah siklus, hold akhir; panggilan waktu acak urutan
  harus render identik.

## Parameter terukur

Preset spring persis (motion-engine.md = SPRING_PRESETS di core, cocok):
follow 900/50 (pointer), settle 280/22 (pendaratan), soft 260/24 (panel besar),
lead 620/36, trail 190/19 (tepi pill melar), pop 520/16 (badge), fade 420/32.
Integrator semi-implicit Euler, sub-step dt maks 1/120 dtk.
Easing deterministik: spring(p) zeta~0,55 overshoot ~12% ternormalisasi spring(1)=1
(rumus exp(-6.5p)(cos 9.86p + ...)); soft(p) critically damped exp(-7q)(1+7q);
expo(p) ease-out expo; io(p) quintic in-out. Helper: clamp/mix/seg/md, createSpring,
st/st2/tw/kf, rollDigits (dur 0,65 stagger 0,04), registerD3Motion
(default duration 6, fps 60, 1920x1080, window.d3Motion + __D3_EXPORTING__).
Token dark: bg #09090B/#0F0F12/#141417/#1C1C20, teks #F4F4F5/#9095A2/#5A6070,
aksen Royal Signal Blue #2563EB/#1D4ED8/#3B82F6, sukses #22C55E, warning #F59E0B,
error #EF4444. Light: bg #F7F7F5, tray #EEEEEA, teks #141416/#5C5C58, aksen #2F5BFF.
Font: Plus Jakarta Sans/Inter, mono JetBrains Mono.

## Lisensi / aset

Tidak ada LICENSE di folder; katalog "Milik Maringai / lihat sumber". source-SKILL.md
mengacu sistem d3motion.pro; lisensi hulu tidak tercatat, jangan klaim token/preset
sebagai karya orisinal library. Demo memakai angka preset persis untuk peragaan.

## Tidak terverifikasi

- Ekspor 60/120 fps di d3motion.pro/web tidak diuji di deep dive ini.
- 27 resep interactions.md dan pola ui-patterns.md dibaca judul/strukturnya, tidak
  dieksekusi satu per satu.

## Deviasi demo vs skill asli (demo lama -> perbaikan)

- Demo lama: preset SALAH angka (follow 120/20, settle 170/26, soft 70/18, pop 320/14)
  dan slider stiffness maks 400 sehingga follow asli 900 tidak tercapai; warna hijau
  generik bukan token skill. -> Diperbaiki: 7 preset persis core (900/50 ... 420/32),
  slider 20-1000, aksen #2563EB di atas permukaan netral token dark, label peran preset
  sesuai motion-engine.md, sub-step 1/240 di simulasi demo (lebih halus dari maks 1/120).
- Demo tetap simulasi spring interaktif, bukan ekspor deterministik draw(t).

Status fidelitas: `1:1 dengan deviasi tercatat`.
