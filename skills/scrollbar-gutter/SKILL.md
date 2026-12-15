---
name: scrollbar-gutter
description: Mencegah layout shift horizontal 12-15px saat scrollbar klasik muncul/hilang (list/tabel rata kanan, scroll-lock modal/drawer) memakai scrollbar-gutter: stable dengan guardrail lintas OS dan library scroll-lock.
---

# Scrollbar Gutter

Mencegah layout shift horizontal 12-15px saat scrollbar klasik muncul/hilang (list/tabel rata kanan, scroll-lock modal/drawer) memakai scrollbar-gutter: stable dengan guardrail lintas OS dan library scroll-lock.

Ringkasan orisinal berbahasa Indonesia dari skill `scrollbar-gutter` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/scrollbar-gutter.md`. Demo: `demos/scrollbar-gutter/index.html`.

## Alur kerja

1. Kenali kasus: list overflow atau scroll-lock halaman
2. Terapkan scrollbar-gutter: stable pada kontainer
3. Periksa interaksi dengan library scroll-lock
4. Verifikasi wajib: tidak ada lompatan saat scrollbar muncul
5. Cek lintas OS (scrollbar overlay vs klasik)

## Masukan

- Kontainer scroll / modal

## Keluaran

- Layout stabil tanpa lompatan horizontal

## Contoh pakai

Tabel transaksi rata kanan tidak bergeser saat baris bertambah dan scrollbar muncul.

## Bahan / alat

- Pohon keputusan + resep persis
- Guardrail + verifikasi wajib
- Sumber referensi

## Jebakan umum

- Menerapkan di elemen yang salah
- Konflik dengan scroll-lock library
- Tidak memverifikasi di OS scrollbar klasik

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/scrollbar-gutter
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.
- Deviasi demo perpustakaan: Demo menerapkan properti yang sama pada dua kotak pembanding; scroll untuk melihat bedanya.
