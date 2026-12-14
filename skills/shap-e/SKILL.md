---
name: shap-e
description: Sampling model 3D dari teks/gambar. Kode dan model resmi Shap-E untuk menghasilkan fungsi implisit 3D bersyarat teks atau gambar [VERIFIED].
---

# Shap-E (OpenAI)

## Kapan dipakai

- Prototipe cepat objek 3D dari prompt 'kursi berbentuk alpukat' untuk eksplorasi bentuk sebelum modeling serius.
- Tag terkait: text-to-3d, image-to-3d, model-3d, riset, python.
- Bila kebutuhan di luar cakupan di bawah, berhenti dan pilih tool/skill lain yang lebih tepat.

## Input

- Prompt teks objek atau gambar satu view tanpa latar
- Python + GPU untuk sampling model
- Blender >=3.3.1 untuk jalur encode
- Contoh konkret: `pip install -e .` dan notebook sample_text_to_3d.

## Workflow

1. Clone repo dan pasang: pip install -e ..
2. Text-to-3D: jalankan shap_e/examples/sample_text_to_3d.ipynb dengan prompt objek.
3. Image-to-3D: pakai sample_image_to_3d.ipynb, hapus latar gambar masukan dulu.
4. Encode model/trimesh yang ada: encode_model.ipynb, butuh Blender >= 3.3.1 dan env BLENDER_PATH.
5. Render multiview hasil untuk QA bentuk dari beberapa sudut.
6. Ekspor/pakai mesh hasil sebagai aset awal, bukan aset hero final tanpa poles.

Artefak kunci yang harus ada sebelum lanjut: Mesh/render multiview hasil sampling.
Catat keputusan (timing, stack, aset, lisensi) di file proyek agar iterasi berikutnya tidak menebak ulang.

## Contoh jalur notebook

```bash
git clone https://github.com/openai/shap-e
cd shap-e && pip install -e .
# buka shap_e/examples/sample_text_to_3d.ipynb
# atau sample_image_to_3d.ipynb (hapus latar dulu)
export BLENDER_PATH=/path/ke/blender  # hanya jalur encode
```

- Simpan prompt/seed dan render multiview bersama mesh hasil untuk reproduksi.

## Output

- Model 3D implisit/mesh hasil sampling
- Render multiview untuk QA

## QA / verifikasi

- Bandingkan hasil dengan sumber/brief asli, bukan dengan ingatan atau still tunggal.
- Periksa gerak dan timing pada kecepatan penuh; catat frame/detik yang menyimpang.
- Pastikan file output benar-benar ada di path proyek dan bisa dibuka/dijalankan ulang.
- Tandai klaim yang belum terbukti sebagai [LIKELY] atau [GUESS], bukan [VERIFIED].

## Jebakan umum

- Hasil model generatif bisa kasar; untuk hero asset tetap utamakan model berlisensi nyata
- Repo tidak aktif sejak 2024; cek kompatibilitas dependensi Python/CUDA saat ini
- Gambar masukan berlatar ramai menurunkan kualitas image-to-3D

## Sumber + lisensi

- Sumber tugas: https://t.co/RKGRZGtn7D
- URL ter-resolve: https://github.com/openai/shap-e (HTTP 200) [VERIFIED]
- Lisensi: MIT
- Status verifikasi entri ini: verified.
- Ringkasan ditulis ulang dengan kata sendiri; jangan salin teks sumber secara verbatim ke produksi.
