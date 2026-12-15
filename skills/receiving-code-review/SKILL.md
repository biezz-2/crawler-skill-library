---
name: receiving-code-review
description: Menerima umpan balik code review dengan rigor teknis: verifikasi sebelum implementasi, bukan persetujuan performatif atau implementasi buta, terutama bila umpan balik kabur atau meragukan secara teknis.
---

# Receiving Code Review

Menerima umpan balik code review dengan rigor teknis: verifikasi sebelum implementasi, bukan persetujuan performatif atau implementasi buta, terutama bila umpan balik kabur atau meragukan secara teknis.

Ringkasan orisinal berbahasa Indonesia dari skill `receiving-code-review` di koleksi
julianromli/ai-skills (HEAD b5f7deb, dibaca 2026-12-15). Teks sumber tidak
disalin; untuk instruksi lengkap buka sumbernya. Dossier:
`research/receiving-code-review.md`. Demo: `demos/receiving-code-review/index.html`.

## Alur kerja

1. Baca seluruh umpan balik tanpa bereaksi
2. Pahami dan verifikasi tiap poin terhadap kode
3. Klarifikasi yang tidak jelas
4. Nilai YAGNI untuk saran fitur tambahan
5. Implementasi berurutan atau push back berbukti

## Masukan

- Komentar review
- Codebase terkait

## Keluaran

- Perubahan terverifikasi
- Balasan thread yang beralasan

## Contoh pakai

Reviewer menyarankan abstraksi baru; agen memeriksa pemakaian nyata dan menolak dengan bukti satu pemanggil saja.

## Bahan / alat

- Pola respons + respons terlarang
- Penanganan per sumber reviewer
- Contoh nyata + balasan thread GitHub

## Jebakan umum

- "Siap, langsung diubah" tanpa verifikasi
- Mengimplementasikan saran yang salah
- Push back tanpa bukti teknis

## Sumber + lisensi

- Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/receiving-code-review
- Lisensi: Tidak ada lisensi eksplisit (tanpa LICENSE root/folder) [VERIFIED clone b5f7deb] — entri ini ringkasan orisinal + atribusi; teks sumber tidak disalin.
- Deviasi demo perpustakaan: Demo menampilkan pola responsnya; tidak ada review nyata yang diproses.
