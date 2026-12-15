# Audit 1:1 — hist-skill-motion-design-studio (2026-12-15)

## Bukti
- Sumber sah = skill lokal Maringai
  `~/workspace/custom-skills/motion_design_studio/`, dibuka ulang:
  3 file / 23.458 byte (SKILL.md 9.096 B sha256 `6ac28793…d1d5`,
  references/source.md 14.078 B, skill.yaml 284 B) [VERIFIED disk].
  Tidak ada URL publik/UI sumber.
- `hist-skill-motion-design-studio-sumber.png` = kartu bukti berlabel
  (fakta file lokal), bukan tangkapan UI — skill tidak punya UI.
- Hasil: `-hasil.png` (t=4,6), `-frame-1200ms.png` (hook, bubble
  belum masuk), `-frame-7000ms.png` (balasan masuk), 1200×800.
- Aturan sumber: transisi 0,8–1,2 dtk, tahan seksi ≥2,5 dtk,
  VO diukur sebelum timeline dikunci, tabel sinkron wajib,
  transisi mulai ≤0,3 dtk sebelum kalimat baru.

## Perbedaan ditemukan
- **Cacat visual**: hook `max-width:420px` tertutup jendela chat
  absolute — teks terbaca "Stop! Chat pelanggan n… numpuk di …
  orang?" di screenshot lama.
- **Cacat timing**: animasi CSS (bubble 0,9 dtk, centang 2,1,
  balasan 3,4, bar 6 dtk) bertentangan dengan tabel sinkron demo
  sendiri (bubble 2,9–3,9, balasan 6,0–6,9).
- Tombol Beat 1/2/3 semuanya memutar ulang dari 0, tidak melompat.
- `prefers-reduced-motion`: bubble/balasan opacity 0 selamanya.

## Perbaikan (slug ini saja)
- Stage grid dua kolom nyata; hook utuh terbaca, chat di kolomnya.
- Timing disamakan tabel: bubble 2,9–3,9 dtk, centang biru 4,0,
  balasan 6,0–6,9, tahan end card s.d. 9,4 dtk (≥2,5), bar 9,4 dtk.
- Tombol beat seek sungguhan (delay negatif `--seek`); deep-link
  `?t=<detik>` untuk frame deterministik.
- Reduced-motion menampilkan keadaan akhir.
- `screenshot.png` diregenerasi; validator 0 error.

## Deviasi tersisa
Demo mock HTML peragaan cara pakai, bukan render MP4 dan bukan
salinan skill; UI chat gambar ulang generik berlabel mock (skill
menuntut UI asli untuk produksi — dinyatakan di halaman).
Angka katalog lama 16.621 byte masih basi (catalog.json bukan
cakupan slug ini, perlu induk).

## Vonis
**Aturan pacing/sinkron skill kini 1:1 dengan demo-nya sendiri**;
visual peragaan orisinal. Label katalog sah dengan pengertian itu.
