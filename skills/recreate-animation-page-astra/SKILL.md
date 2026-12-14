---
name: recreate-animation-page-astra
description: Merekreasi halaman animasi dengan GPT-6.3 Astra yang menonton rekaman lalu menulis kode; prompt BrunoF566 belum terbaca, metode di sini sintesis berlabel dari kemampuan model terverifikasi.
---

# How to recreate ANY ANIMATION PAGE with GPT 6.3 ASTRA (FREE prompts) (@BrunoF566)

Sumber: https://x.com/BrunoF566/status/2132221526166683784 — artikel + prompt gratisnya
tidak terbaca (x.com terblokir fetch, 2026-12-15); hanya judul/meta terverifikasi.
Prompt Bruno TIDAK dikutip di sini karena belum dibaca; prompt pack pihak lain bukan promptnya.
Dossier: `research/recreate-animation-page-astra.md`.

## Bahan terverifikasi

- GPT-6.3 Astra [LIKELY, sumber sekunder konsisten, rilis 11 Des 2026]: persepsi video+audio
  langsung di ChatGPT Work/Codex, meninjau ulang potongan detik di frame rate lebih tinggi;
  API `gpt-6.3-astra` output teks saja. Rekreasi = model menonton lalu menulis kode halaman.
- Batas vendor: analisis bisa tidak lengkap/tidak akurat; kejadian singkat/teks kecil bisa
  terlewat. Klaim judul "ANY" belum terverifikasi — perlakukan sebagai klaim penulis.

## Workflow (sintesis kami: Record → Rebuild → Review)

1. Record: rekam halaman sumber <1 menit (scroll, hover, klik, keadaan akhir). Minta Astra
   daftar kejadian motion per timestamp; pisahkan observasi dari tebakan. Ukur sendiri:
   layout, warna hex, font, durasi, delay, easing, urutan stagger.
2. Rebuild: prompt menyebut elemen yang wajib sama vs boleh berubah, nilai timing persis dari
   pengukuran, stack target, dan larangan aset tak berlisensi. Bangun per bagian, bukan sekali jadi.
3. Review: rekam hasil, jalankan prompt analisis yang sama, bandingkan daftar kejadian dan
   frame setara; iterasi hanya bagian menyimpang. Uji lebar ponsel + desktop, reduced-motion,
   fokus keyboard, kontras.
4. Laporan deviasi: yang sama, yang beda, yang tidak bisa direkreasi (aset/font berlisensi
   diganti padanan terdekat + dicatat).

## QA / jebakan

- Still mirip ≠ gerak sama; bandingkan pada kecepatan penuh dan frame setara.
- Prompt gratis ≠ lisensi atas desain/aset halaman asli; untuk publikasi, ganti aset/font
  berhak cipta atau minta izin.
- Jangan mengarang prompt Bruno; bila artikel terbaca nanti, salin prompt pendeknya berkredit
  dan perbarui skill + dossier.
- Biaya langganan/API Astra nyata; capture dan pengukuran manual tetap wajib meski model
  bisa menonton video.
