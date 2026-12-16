# Deep Dive — Demon UGC Kit (@demonugc)

Tanggal riset: 2026-12-15. Status fidelitas: **partial terhalang — situs
mati** (Netlify “Site not available” saat cek live; isi kit tidak pernah
diunduh dan tidak dikarang).

## Cek live browser 2026-12-15 02:32–02:38 WIB [VERIFIED]

Di browser Maringai, https://demonugckit.netlify.app/ menjawab Netlify
**“Site not available”** — situs mati. Tidak ada form kontak/pembayaran yang
bisa diuji, gerbang tempel-tautan + follow tidak bisa lagi dijalankan, dan
tidak ada kit yang diambil. Tabel di bawah adalah bukti historis dari fetch
teks di hari yang sama, sebelum/saat situs masih terbaca — bukan isi kit.
**Pembuka:** situs hidup lagi atau arsip resmi penulis; lalu ulangi gerbang
dengan izin follow @demonugc bila masih disyaratkan.

## Sumber yang benar-benar dibuka

| Sumber | Tanggal | Yang terbukti |
|---|---|---|
| https://demonugckit.netlify.app/ | 2026-12-15 | Judul "Free AI UGC Kit \| demonugc"; badge FREE + "Free AI video guide"; janji: kreator AI bicara ke kamera, menunjukkan produk, terasa seperti orang asli; yang didapat: prompt, alat gratis, urutan pakainya; dibangun di atas kredit gratis, bisa dari ponsel/PC, cek kredit akun sendiri; gerbang 3 langkah: (1) tempel tautan pos, (2) follow @demonugc, (3) ambil kit [VERIFIED teks halaman publik] |
| Katalog repo (pemeriksaan sebelumnya) | — | Meta description menyebut iklan ±24 detik, Google Flow + Veo 3.1, prompt/langkah/PDF [LIKELY — meta tak tampil ulang di fetch teks kali ini] |
| https://upkeep.blog/post/ai-ugc-product-ad-4-prompts (hasil pencarian) | 2026-12-15 | Workflow sejenis dari penulis lain (@1egitc): 1 gambar referensi + 3 adegan bicara 8 dtk (hook/fitur/CTA) + B-roll opsional; biaya tutorial: Lite 10, Fast 20, Quality 100 kredit per klip 8 dtk [LIKELY — bukan kit demonugc, hanya koroborasi pola & angka kredit] |

Tidak dilakukan: menempel tautan, follow, mengunduh PDF/prompt gerbang — dan pada cek live situsnya sudah mati sehingga ketiganya tidak mungkin diuji.

## Bahan workflow (nama / peran / bukti)

| Bahan | Peran | Bukti |
|---|---|---|
| Prompt + alat gratis + urutan pakai | Isi kit | [VERIFIED] teks halaman |
| Google Flow + Veo 3.1 | Generate klip kreator bicara | [LIKELY] meta description katalog |
| Kredit gratis akun sendiri | Anggaran generate; halaman menyuruh cek sendiri | [VERIFIED] teks halaman |
| Struktur 3×8 dtk = 24 dtk (hook → fitur → CTA) | Bentuk iklan | [LIKELY] pola koroborasi Upkeep; belum terbukti sama persis di PDF demonugc |
| Editor timeline (mis. CapCut) | Rakit klip + caption | [LIKELY] koroborasi; tidak disebut di teks demonugc yang terbaca |
| Angka kredit Lite 10 / Fast 20 / Quality 100 per 8 dtk; ±50 kredit gratis/hari | Perencanaan anggaran | [LIKELY] sumber sekunder Des 2026; wajib cek akun |

## Parameter desain halaman publik terukur

- Struktur [VERIFIED]: hero badge FREE, judul, dua paragraf tawaran + peringatan kredit, lalu daftar langkah bernomor 1–3 (tempel tautan → follow → ambil kit). Tiap langkah punya instruksi mikro (Share → Copy link; buka profil X → Follow → kembali → tap tombol).
- Warna hex, font, ukuran, easing: **tidak terukur** (fetch teks saja, tanpa live browser). Palet demo = rekonstruksi.
- Harga: gratis [VERIFIED klaim]; biaya tersembunyi = kredit Flow/Veo di akun sendiri.

## Lisensi

Belum terverifikasi; tidak ada syarat lisensi di teks publik. PDF/prompt gerbang tidak disalin.

## Deviasi dari 1:1 + alasan

1. Demo kini halaman mati yang jujur: “Site not available” + garis waktu bukti (fetch teks terbaca → cek live mati → menunggu situs hidup/arsip). Bukan lagi rekreasi halaman kit, karena halamannya tidak ada.
2. Catatan halaman lama (gerbang 3 langkah, meta Flow/Veo [LIKELY]) hanya tampil sebagai panel historis berlabel, bukan isi kit.
3. Tombol “cek lagi” adalah simulasi lokal berlabel; demo tidak menghubungi Netlify, tidak follow, tidak mengirim tautan.

## Yang tidak terverifikasi

Semuanya di balik situs mati: isi PDF/prompt persis, apakah struktur 24 dtk sama dengan pola 3×8, angka kredit terkini, lisensi. Pembuka: situs hidup lagi/arsip resmi.

## Audit 1:1 2026-12-15 (sore)

Cek ulang 16:03 WIB: `curl -i https://demonugckit.netlify.app/` → **HTTP
503**, `Server: Netlify`, body `{"error":"usage_exceeded"}` [VERIFIED].
Situs masih mati (kuota habis). Demo diperbarui dengan kartu terminal
respons persis + titik bukti ketiga. Laporan: `docs/audit-1-1/demon-ugc-kit.md`.
Vonis tetap **partial terhalang**.

## Gelombang 3 video — cek ulang + bangun ulang demo 2026-12-16

Cek ulang 2026-12-16 12:34 WIB [VERIFIED]: fetch teks
https://demonugckit.netlify.app/ gagal HTTP 503; `curl -sS -i` menjawab
**HTTP/1.1 503 Service Unavailable**, `Server: Netlify`,
`Content-Type: application/json`, body
`{"error":"usage_exceeded","message":"Usage exceeded",...}` — persis sama
dengan audit 2026-12-15 16:03 WIB. Situs masih mati, isi kit tetap tidak
terakses dan tidak dikarang. Bukti mentah:
`docs/screenshots/video-gelombang3/demon-ugc-kit/bukti-curl-2026-12-16.txt`
+ `sumber-503.png` (render lokal respons asli, berlabel bukan tangkapan live).

Penilaian demo lama: isinya jujur (halaman mati + garis waktu + panel
historis), bukan AI slop secara klaim; tetapi desainnya templat generik
(hero tengah, gradien teal, emoji gembok, tombol pil generik) dan berhenti
di bukti 2026-12-15.

Demo dibangun ulang sebagai "berkas bukti" editorial (kertas arsip, serif +
mono, tanpa aset pihak ketiga/font eksternal): hero asimetris dengan kartu
Bukti A berisi respons 503 terakhir, garis waktu 4 titik bukti + pembuka,
buku besar diketahui [VERIFIED]/[LIKELY] vs belum diketahui dengan filter
interaktif, storyboard hantu 3 bingkai 9:16 kosong berlabel pola koroborasi
[LIKELY] (bukan isi kit), gerbang historis 3 langkah. Tombol cek-lagi tetap
simulasi lokal berlabel; demo tidak menghubungi Netlify, tidak follow,
tidak mengirim tautan. Bahasa Indonesia.

Screenshot: `docs/screenshots/video-gelombang3/demon-ugc-kit/`
(hasil-desktop.png 1280×900, hasil-mobile.png 390×844, hasil-penuh.png,
sumber-503.png, bukti-curl-2026-12-16.txt); `demos/demon-ugc-kit/screenshot.png`
diperbarui dari hasil-desktop. QA visual desktop+mobile+penuh dilakukan;
stempel 503 yang menimpa teks ditemukan saat QA dan dibuang.

Deviasi tetap sama: bukan rekreasi kit, bukan 1:1 terhadap halaman yang
tidak ada; warna/font/spacing asli tidak terukur dan tidak diklaim.
Vonis tidak berubah: **partial terhalang — situs mati**. Pembuka: situs
hidup lagi/arsip resmi penulis; gerbang follow hanya dengan izin eksplisit
Maringai. Katalog tidak diubah pada gelombang ini.
