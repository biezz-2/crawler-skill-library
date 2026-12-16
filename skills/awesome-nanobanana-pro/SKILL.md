---
name: awesome-nanobanana-pro
description: Pakai galeri kurasi ZeroLu (70 prompt Nano Banana bernomor dalam 10 kategori, tiap entri = gambar hasil + prompt penuh + sumber X/WeChat) sebagai referensi bentuk prompt fidelitas tinggi — fotorealisme, eksperimen kreatif, edukasi, e-commerce, edit foto, avatar — lalu adaptasi strukturnya dengan kredit penulis asli. Ringkasan kata sendiri; dossier research/awesome-nanobanana-pro.md.
---

# Awesome NanoBanana Pro (ZeroLu)

Satu README, 70 entri bernomor. Nilai utamanya bukan jumlah, melainkan
pasangan **prompt di samping hasil** beserta sumber asalnya, sehingga
bentuk prompt yang bekerja bisa dipelajari, bukan ditebak.

## Kategori asli

1. Photorealism & Aesthetics (17) · 2. Creative Experiments (30) ·
3. Education & Knowledge (3) · 4. E-commerce & Virtual Studio (4) ·
5. Workplace & Productivity (3) · 6. Photo Editing & Restoration (3) ·
7. Interior Design (1) · 8. Social Media & Marketing (2) ·
9. Daily Life & Translation (2) · 10. Social Networking & Avatars (5).

## Pola prompt yang berulang (dari entri yang dibaca)

- **Paragraf berlapis:** gaya/mood umum dulu, lalu lingkungan, lalu detail
  mikro (kulit, pori, serat kain), lensa disebut eksplisit (mis. 35mm).
- **JSON terstruktur** untuk kontrol per bagian: subject / accessories /
  photography / background, termasuk `preserve_original` untuk wajah.
- **Edit berbasis referensi:** "pertahankan wajah 100%", hapus kerumunan,
  outpainting — instruksi yang dilarang berubah disebut sama eksplisitnya
  dengan yang diminta berubah.
- **Visualisasi konsep:** teks → infografik/Sankey/diorama isometrik;
  label dan proporsi disebut sebagai syarat, bukan harapan.

## Alur kerja

1. Pilih kategori sesuai tugas, baca 2–3 entri sebanding: bandingkan
   prompt dengan gambar hasilnya, tandai kalimat yang "membayar" detailnya.
2. Ambil strukturnya (urutan lapisan / skema JSON), ganti subjek, era,
   lingkungan, dan teksnya dengan kebutuhanmu.
3. Sebut lensa, cahaya, dan yang tidak boleh berubah secara eksplisit.
4. Generate, bandingkan dengan gambar contoh entri asal; perbaiki satu
   lapisan per iterasi.
5. Kreditkan penulis X/WeChat sumber entri + tautan repo bila dipublikasikan.

## Jebakan umum

- Lisensi repo tidak tunggal: LICENSE MIT, badge README CC BY 4.0, dan
  prompt/gambar milik penulis asalnya — jangan salin blok penuh/aset ke
  repo publik tanpa izin penulisnya.
- Entri selebritas/wajah nyata: hak publisitas dan kebijakan model berlaku.
- Blok sponsor di README bukan bagian kurasi; klaim harganya tidak terverifikasi.
- Prompt lama bisa berubah hasil di versi model baru.

## Lisensi bahan

LICENSE MIT © 2025 ZeroLu; badge CC BY 4.0 (selisih tercatat di dossier).
## Beda dari YouMind

Entri sebelah (YouMind-OpenLab) mengklaim 15.866 prompt dengan galeri web
berpencarian dan 41 kategori; ZeroLu hanya 70 entri kurasi tangan dalam satu
README linear 10 kategori. Pakai ZeroLu untuk mempelajari bentuk prompt
berkredit, YouMind untuk skala/pencarian.

Dossier: `research/awesome-nanobanana-pro.md`. Fidelitas: 1:1 dengan deviasi tercatat.
