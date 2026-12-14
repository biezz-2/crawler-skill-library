# Dossier: 3d-website-dev-recordmee

Status fidelitas: `partial terhalang` — hero terbaca, visual/layout tidak terverifikasi.

## Sumber yang benar-benar dibuka (2026-12-15 WIB, browser.open)

- [VERIFIED] https://design.recordmee.com/ — judul tab "Recordmee - Design Inspiration & Resources". URL akhir tetap subdomain tersebut (tidak terlihat redirect ke root pada alat baca teks; katalog lama mencatat redirect ke recordmee.com — perilaku bisa berubah/wildcard, [LIKELY] SPA yang sama dilayani di semua subdomain).
- [VERIFIED] https://recordmee.com/ — isi teks identik persis dengan subdomain di atas.
- [VERIFIED] Konteks publik: ringkasan carousel Instagram @ai.promatic.trends (2026-12-13) menyebut design.recordmee.com untuk "3D website prompts" dengan pratinjau situs gunung interaktif; ringkasan Threads atas pos X Ethan (@Ethanm876) menyebutnya "premium 3D website prompts". Ini ringkasan pihak ketiga, bukan isi situs langsung.

## Bahan persis + bukti

- [VERIFIED] Headline hero: "Copy 3D website prompts. Build yours in one click."
- [VERIFIED] Baris penawaran: "$49 Offer expires in 01:00:00 (valid only)" — harga $49 + countdown 1 jam. Periode/isi paket tidak terbaca.
- [VERIFIED] "Works with" + 4 ikon alat: Claude, Cursor, Windsurf, Lovable, dimuat dari `cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/<alat>/default.svg` — bukti situs memakai jsDelivr + repo ikon thesvg.
- [GUESS] Stack aplikasi (framework, library 3D) tidak terlihat dari ekstraksi teks; halaman tampak SPA JS karena hanya hero yang terekstrak. Jangan klaim three.js/React untuk situs ini.
- Prompt penulis: tidak ada yang terbaca/dibagikan di halaman yang terbuka. Tidak ada prompt yang disalin ke repo.

## Parameter desain terukur

- Terukur hanya urutan teks hero: judul → headline → penawaran+countdown → "Works with" + 4 ikon.
- Warna hex, font, ukuran, spacing, easing, animasi: TIDAK terverifikasi (alat baca teks tidak memberi visual). Tidak dikarang.

## Lisensi

- [VERIFIED] Lisensi prompt/isi situs belum terverifikasi; $49 menunjukkan isi berbayar. Jangan salin prompt/asetnya ke repo publik.
- Ikon alat adalah merek pihak ketiga (Claude/Cursor/Windsurf/Lovable); demo menautkan URL CDN yang sama persis seperti sumber hanya untuk label "Works with", dengan atribusi.

## Deviasi dari 1:1 + alasan

- Demo memakai headline persis (kutipan pendek berkredit) + countdown 1 jam fungsional + baris Works with berikon sama, karena itu satu-satunya yang terverifikasi.
- Warna/font/layout demo adalah pilihan netral sendiri (deviasi tercatat), bukan klaim tampilan asli.
- Mekanik "salin prompt" di demo memakai prompt contoh orisinal berbahasa Indonesia, bukan prompt RecordMee (berbayar, tak terbaca).
- Tidak ada adegan 3D di demo: pratinjau 3D sumber tidak terverifikasi visualnya; menambah 3D prosedural generik = slop.

## Yang tidak terverifikasi

- Isi katalog prompt, jumlah prompt, harga per periode, lisensi pakai, tampilan visual, stack, apakah subdomain benar-benar redirect di browser live (perlu cek browser live oleh parent).
