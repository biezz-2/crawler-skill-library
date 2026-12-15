# Audit 1:1 — hist-prompt-maringai-v1 (2026-12-15)

## Bukti
- Sumber lokal `~/workspace/your_files/prompt-tuner-maringai/`:
  `prompt-maringai-v1.txt` 2.899 byte di disk (2.898 karakter isi + newline),
  sha256 `f453afed248883f26e6126ea3b44fbea0a3d650f0a4fcbe50361add21024faba`;
  README 3.769 byte; zip 3.869 byte [VERIFIED hitung ulang].
- Struktur sumber: identitas + 3 mesin, 10 aturan bernomor, 6 mode
  (/mission /build /fix /audit /research /plan), 3 tes di README.
- Screenshot sumber SENGAJA tidak dibuat: prompt personal, dossier melarang
  menerbitkan teks penuh. Bukti = hash + hitungan struktur di atas.
- Hasil: `docs/screenshots/audit-1-1/hist-prompt-maringai-v1-hasil.png`.

## Perbedaan (sebelum perbaikan)
- Demo hanya menampilkan 6 dari 10 aturan dan 4 dari 6 mode
  (/research, /plan hilang) — rekonstruksi tidak lengkap.
- Layout/warna: kartu krem + terminal gelap orisinal; sumber adalah teks
  polos 15 baris, tidak ada tampilan untuk ditiru.
- Teks demo parafrase, bukan kutipan prompt; contoh output mode karangan
  ilustratif. Timing transisi 0,2-0,25 dtk, sumber tidak punya timing.

## Perbaikan (slug ini saja)
- Aturan dilengkapi 10/10 (model berlisensi, privasi kontak, selesaikan
  yang bisa, nilai bantahan) dan mode 6/6, tetap parafrase.
  Screenshot demo diregenerasi (validator 0 error).

## Deviasi tersisa
Teks prompt penuh tidak dimuat (lisensi personal); tiga tes belum
test-scored; contoh terminal bukan keluaran nyata.

## Vonis
**Struktur 1:1 (10 aturan + 6 mode terverifikasi dari sumber); teks/tampilan
bukan 1:1 dan memang tidak boleh diterbitkan penuh.**
