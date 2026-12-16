# Bukti banding — linus-scales-video-workflow (gelombang 2, 2026-12-16)

- `sebelum-screenshot-lama.png` — screenshot demo lama apa adanya.
- `sebelum-desktop-1440x900.png` / `sebelum-mobile-390x844.png` — demo lama
  dirender ulang sebelum dibangun ulang (satu frame diam per format).
- `sesudah-desktop-1440x900.png` (= `demos/linus-scales-video-workflow/screenshot.png`)
  / `sesudah-mobile-390x844.png` — storyboard 5 format yang bisa diputar.
- `contact-sheet-25-frame.png` + `frames/f{1..5}-b{0..4}.png` — 25 frame
  storyboard (5 format × 5 beat) mode bersih `?clean=1&f=&b=`.
- `sesudah-shortcut-format5.png` — simulator shortcut: "3d explainer" → format 5.
- `sesudah-step1-step2.png` — Step 1 terisi + paket Step 2 tersusun
  (judul, naskah per beat, shot list, style-lock).
- `storyboard.mp4` — salinan `demos/linus-scales-video-workflow/storyboard.mp4`
  (540×960, H.264, 12,5 dtk, 25 frame @2fps).

Overflow horizontal terverifikasi nol di 320/360/390/430/768/1440 termasuk
paket Step 2 terisi. Detail + batas jujur: `research/linus-scales-video-workflow.md`
bagian "Gelombang 2 video".
