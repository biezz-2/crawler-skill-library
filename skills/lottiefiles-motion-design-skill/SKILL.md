---
name: lottiefiles-motion-design-skill
description: Keputusan timing/easing/koreografi sebelum kode animasi, memakai tabel dan resep persis skill motion-design LottieFiles v1.0.0 (archetype, durasi, easing, stagger, overshoot) [VERIFIED].
---

# motion-design-skill (LottieFiles) — bahan asli

Sumber: https://github.com/LottieFiles/motion-design-skill (MIT), skill
`skills/motion-design/SKILL.md` versi 1.0.0. Pasang: `npx skills add
LottieFiles/motion-design-skill`. Ini skill keputusan, bukan renderer; ekspor
MP4/GIF/WebM/dotLottie lewat Creator MCP terpisah.

## Urutan keputusan (checklist 8 langkah)

1. Target emosi (joy/calm/urgency/elegance) → 2. Satu archetype → 3. Properti
utama → 4. Durasi dari tabel → 5. Keluarga easing arah → 6. Elemen hero (staging)
→ 7. Lapis secondary + ambient → 8. Aturan 1/3 (jarak dan jumlah elemen).
Tiga pilar wajib: Emotional Intent, Visual Narrative, Motion Craft. Tiga lapis:
primary, secondary, ambient.

## Archetype (pilih SATU per proyek)

| Archetype | Durasi | Easing | Overshoot |
|---|---|---|---|
| Playful | 150–300ms | ease-out-back | 10–20% |
| Premium | 350–600ms | cubic-bezier(0.4,0,0.2,1) | 0% |
| Corporate | 200–400ms | cubic-bezier(0.2,0,0,1) | 0–3% |
| Energetic | 100–250ms | ease-out-expo | 15–30% |

Default Corporate untuk UI, Playful untuk ilustrasi. Kunci identitas gerak:
satu signature easing untuk 80% animasi, palet 3 durasi (quick/standard/slow),
satu pola entrance. Durasi standard per archetype: Playful 250ms, Premium 500ms,
Corporate 300ms, Energetic 180ms.

## Tabel durasi dan easing

- Tooltip 80–120ms; tombol/toggle 120–180ms; ikon 150–250ms; kartu 200–350ms;
  modal 300–400ms; halaman 400–600ms; reveal dramatis 600–1200ms.
- Jarak menskalakan durasi: 50px=0.8x, 100px=1.0x, 200px=1.3x, 400px=1.6x.
- Exit = 65–75% entrance. Hover <100ms, press <150ms, settle 200–300ms.
- Arah: entrance ease-out, exit ease-in, on-screen ease-in-out, loop sine,
  rotasi/progress linear.
- Kurva: MD3 (0.2,0,0,1); MD3 Emphasized (0.05,0.7,0.1,1); MD3 Accelerate
  (0.3,0,1,1); Apple HIG (0.25,0.1,0.25,1); bounce settle (0.175,0.885,0.32,1.275);
  elastic snap (0.68,-0.55,0.265,1.55).
- Spring: standar stiffness 250–350 damping 18–24; bouncy 150–250/10–15;
  gentle 100–150/20–25; sangat kaku 400+/25–30.

## Koreografi

- Stagger: micro 20–40ms, standard 50–100ms, dramatic 100–200ms, wave 30–60ms;
  total wajib <500ms. Hero masuk dulu; arah masuk konsisten; counter-motion
  ambient 20–30% kecepatan hero.
- Resep dashboard: 0ms skeleton → 100ms hero metric 250ms ease-out → 200ms widget
  200ms stagger 60ms → 350ms chart 300ms → 500ms mendarat → 650ms ambient.
- List per archetype: Playful 250ms/60ms/back; Premium 350ms/80ms/(0.4,0,0.2,1);
  Corporate 200ms/50ms/(0.2,0,0,1); Energetic 150ms/30ms/expo.
- Offset slide: Playful 30–50px, Premium 15–25px, Corporate 20–30px,
  Energetic 40–80px. Scale-in: 70–80% / 95–98% / 90–95% / 50–70%.

## Resep state

- Button Playful: scale 0.97 (50ms) → squash [1.04,0.96] (100ms) → overshoot
  1.02 settle 1.0 (200ms), ikon turun 2px. Premium: 0.98 (80ms) → 1.0 (150ms).
  Corporate: 0.97 (60ms) → 1.0 (100ms), latar gelap 10%.
- Success: scale 0.9→1.0 200ms ease-out-back, checkmark draw 150ms delay 100ms,
  total 400–500ms. Error: shake ±10–15px 2–3 siklus menurun 300–400ms, tanpa
  overshoot. Hover kartu scale 1.01–1.02 <100ms, keluar 150–200ms.

## Aturan keras + QA

Jangan linear untuk gerak spasial; jangan opacity-saja; jangan >1/3 layar tanpa
keyframe; selalu tiga lapis. Hormati `prefers-reduced-motion`. QA: putar pada
kecepatan penuh, cek total stagger <500ms, exit lebih cepat dari entrance, satu
archetype konsisten. Dossier: `research/lottiefiles-motion-design-skill.md`.
