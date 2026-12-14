---
name: enterprise-skills-lounchpad
description: Menilai Skill Engineer di skill.lounchpad.com — judul terverifikasi "Free Design Tool With One-Click Prompts and Designs", tetapi isi produk tak terbaca alat teks (SPA); jangan klaim katalog/DESIGN.md sebelum cek browser live.
---

# Enterprise Skills (lounchpad)

## Kapan dipakai

Saat butuh titik awal design system dan prompt untuk agen, lalu disesuaikan.
[VERIFIED 2026-12-15] skill.lounchpad.com dan lounchpad.com berjudul "Skill Engineer:
Free Design Tool With One-Click Prompts and Designs"; isi selain judul tidak terekstrak
(halaman dirender JS). Klaim katalog lama (ratusan design system, DESIGN.md, Claude
Skills) berasal dari meta crawl awal dan belum terkonfirmasi ulang. Perhatian ejaan:
pos kurator menulis skill.launchpad.com ("300+ skills") — domain berbeda dari lounchpad.com.

## Input

- Arah merek
- Agen koding
- Browser live untuk membuka produknya (alat teks tidak cukup)

## Workflow

Instalasi/akses: `Buka https://skill.lounchpad.com/ di browser live; belum ada instalasi terverifikasi`

1. Buka skill.lounchpad.com di browser live; catat URL akhir dan isi katalog yang benar-benar tampil.
2. Pastikan domain yang dimaksud (lounchpad.com vs launchpad.com) sebelum mengutip angka katalog.
3. Pilih design system/prompt yang sesuai merek; unduh atau salin DESIGN.md/prompt satu klik bila tersedia.
4. Tinjau isi skill baris demi baris sebelum dipasang ke agen; skill pihak ketiga adalah instruksi yang akan dijalankan agenmu.
5. Terapkan pada satu halaman uji dan bandingkan hasilnya.
6. Simpan versi yang dipakai beserta sumber dan tanggalnya.

Catatan pelaksanaan:

- Judul mengklaim "Free"; ketentuan lisensi pakai belum terbaca — verifikasi sebelum pemakaian komersial.
- Jangan tempel skill/prompt pihak ketiga ke repo publik tanpa lisensi yang jelas.

## Output

- Prompt/DESIGN.md/skill desain (bila terkonfirmasi tersedia di browser live)

Contoh penggunaan: Mengambil DESIGN.md awal untuk menyelaraskan UI hasil agen koding.

## QA/verifikasi

- Buka ulang URL sumber dan catat URL akhir + tanggal sebelum mengutip fitur/harga.
- Bandingkan hasil dengan referensi; pastikan aset final milik sendiri/berlisensi.
- Periksa tampilan mobile dan desktop, keadaan hover/fokus, dan prefers-reduced-motion.
- Ukur performa (FPS/bobot halaman) bila memakai 3D.

## Jebakan umum

- Angka katalog adalah klaim meta/pos kurator, bukan hasil audit.
- Skill pihak ketiga harus dibaca sebelum dijalankan agen.
- Design system siap pakai dapat mengaburkan identitas merek.

## Sumber + lisensi

- Sumber awal: https://t.co/kTW4iGtova
- URL ter-resolve: https://skill.lounchpad.com/
- Dossier: research/enterprise-skills-lounchpad.md (dibuka 2026-12-15)
- Lisensi: Belum terverifikasi - jangan klaim bebas pakai sebelum verifikasi.
- Tingkat verifikasi: partial terhalang (sumber tak terbaca selain judul).

## Checklist rilis

- [ ] Sumber dan lisensi dicatat.
- [ ] Diuji mobile dan desktop.
- [ ] Aksesibilitas dasar lolos.
- [ ] Performa tidak menurun berarti.
- [ ] Screenshot final disimpan.
