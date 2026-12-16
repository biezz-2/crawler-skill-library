# Banding gelombang 4 — morphing-avatar-menu

Tanggal: 2026-12-16. Sumber: https://github.com/julianromli/ai-skills/tree/main/skills/morphing-avatar-menu
(raw `SKILL.md` diunduh ulang via raw.githubusercontent.com branch `main`, 11.881 byte / 1.383 kata;
inventaris folder via API GitHub: hanya `SKILL.md`, tanpa berkas pendukung) [VERIFIED].

## Vonis demo lama

Demo lama templat generik, bukan komponennya: lingkaran 76 px di tengah panggung membesar
dengan transisi CSS `cubic-bezier(.34,1.4,.4,1)`, inisial avatar hilang saat terbuka (avatar
tidak ikut bermorf — inti skill justru avatar yang dibawa), tanpa jangkar sudut, tanpa exit
konten-dulu, tanpa spring bersama, dan tombol "Putar urutan"/"Langkah berikut" mati
(tidak ada elemen `.item` yang diurutkan). CSS memuat sisa templat scene lain (browser,
sidebar, film, dither, grain, iso) yang tidak dipakai entri ini.

## Yang dibandingkan (resep sumber vs demo baru)

| Aspek sumber | Demo baru | Bukti |
|---|---|---|
| Dua elemen bersama `layoutId` kartu + avatar, satu spring identik | Permukaan kartu + avatar digerakkan progress spring yang sama; avatar tetap lingkaran 40 px, meluncur ke kanan-atas header kartu | `tengah-morf-1440x900.png` (progress 55%, lebar 161 px, opacity konten 0,00), `terbuka-1440x900.png` |
| Spring ekspresif duration 0,5 bounce 0,25; enterprise 0,35 bounce 0 | Preset persis + slider duration/bounce; integrator spring JS terverifikasi numerik: lebar 85% pada 180 ms, overshoot 5,7%, settle 0,86 dtk (ekspresif); tanpa overshoot (enterprise) | telemetri langsung + diagram koreografi di panel |
| Konten fade-in delay 180 ms, durasi 200 ms easeOut | Persis; slider delay 0–400 ms untuk membuktikan alasan delay | `tengah-morf` opacity 0,00; `terbuka` opacity 1,00 |
| Exit konten dulu 120 ms easeIn, kartu menyusut setelah ~100 ms, bisa diinterupsi | Persis, timer dibatalkan bila dibuka lagi di tengah tutup | kode `close()`/`open()`; fase telemetri "menutup" |
| Baris menu statis: tanpa stagger/slide/blur | Persis; stagger hanya ada sebagai mode salah berlabel | panel "Mode salah" |
| Lebar konten dikunci 260 px + overflow-hidden, teks tidak reflow | Konten lebar tetap 260 px (padding 16), kartu overflow-hidden | `terbuka-1440x900.png` |
| Jangkar sudut pemicu (kanan-atas / kiri-atas) | Default kanan-atas; toggle jangkar kiri-atas | demo hidup |
| Id unik per instans (`useId()`) | Dua instans hidup (header + strip tim) dengan id unik | `tertutup-1440x900.png` |
| Reduced motion: spring & delay 0 | Toggle + menghormati `prefers-reduced-motion` | demo hidup |
| Esc menutup + fokus kembali, klik luar menutup, aria-haspopup/expanded, target sentuh 44 px, nama/email truncate | Semua diterapkan | demo hidup |
| `initial={false}`: tidak beranimasi saat muat pertama | Avatar diam saat muat; hanya membuka via `?open=1` untuk screenshot | `tertutup-1440x900.png` |

Screenshot diambil Chromium headless-shell 1440×900 (mobile 390×844) dari demo lokal.
Keadaan terbuka memakai parameter `?open=1&settle=1` dan tengah-morf `?mid=0.55`
(membekukan progress) karena virtual-time headless tidak memajukan rAF secara real-time;
keadaan itu sama dengan hasil settle animasi hidup, bukan mock terpisah.

## Deviasi jujur

1. Bukan React + Motion: vanilla JS satu berkas. Proyeksi FLIP `layoutId` ditiru manual
   (geometri kartu + posisi avatar diinterpolasi dari satu progress spring), bukan
   scale-correction Motion. Aturan `borderRadius` inline sumber (9999 → 20) diterapkan
   sebagai nilai inline, tetapi radius tengah-morf diinterpolasi manual sehingga sudut
   tengah animasi bisa berbeda dari koreksi Motion.
2. Pemetaan bounce → redaman spring adalah aproksimasi (ζ = 1 − 1,35·bounce), bukan
   kurva duration/bounce Motion yang persis. Parameter duration/bounce dan hasil
   terukurnya (85% lebar pada 180 ms, overshoot 5,7%) dinyatakan terbuka di demo.
3. Avatar berupa inisial gradien CSS, bukan foto; nama/email generik contoh.
4. Teks/kode sumber tidak disalin (tanpa lisensi eksplisit): ringkasan orisinal +
   atribusi + tautan; hanya parameter teknis faktual yang dipakai persis.
5. Pohon keputusan "kapan melewatkan morph" (menu frekuensi tinggi / tanpa Motion)
   diringkas di SKILL.md perpustakaan, tidak didemokan sebagai scene terpisah.

Status fidelitas tetap: **1:1 dengan deviasi tercatat**.
