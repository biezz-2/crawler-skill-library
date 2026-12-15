---
name: composition-patterns
description: Pola komposisi React yang skalabel dari Vercel: compound components, varian eksplisit menggantikan boolean prop, state lewat context, dan perubahan API React 19. Delapan aturan terprioritas di folder rules/.
---

# Composition Patterns

Pola komposisi React yang skalabel dari Vercel: compound components, varian eksplisit menggantikan boolean prop, state lewat context, dan perubahan API React 19. Delapan aturan terprioritas di folder rules/.

Ringkasan orisinal berbahasa Indonesia dari skill `composition-patterns` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/composition-patterns.md`. Demo: `demos/composition-patterns/index.html`.

## Alur kerja

1. Identifikasi boolean prop yang berproliferasi
2. Pecah jadi compound components dengan context
3. Ganti mode boolean dengan varian eksplisit
4. Angkat state ke provider, pisahkan implementasi
5. Terapkan API React 19 (ref sebagai prop)

## Masukan

- Komponen React yang sulit diperluas
- Kebutuhan varian yang jelas

## Keluaran

- API komponen yang fleksibel
- Aturan terprioritas per kategori

## Contoh pakai

Komponen Tabs dengan 6 boolean diubah jadi Tabs.List/Tabs.Panel berbasis context.

## Bahan / alat

- 8 berkas rules/ terprioritas
- metadata.json author vercel v1.0.0
- AGENTS.md kompilasi penuh

## Jebakan umum

- Context tanpa antarmuka yang jelas
- Varian eksplisit tapi state tetap tersebar
- Mempertahankan forwardRef di React 19 tanpa alasan

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/composition-patterns
- Lisensi: MIT (frontmatter SKILL.md) [VERIFIED clone b5f7deb]; author: vercel.
- Deviasi demo perpustakaan: Demo merangkum delapan aturan jadi lima kartu keputusan; teks aturan sumber tidak disalin.
