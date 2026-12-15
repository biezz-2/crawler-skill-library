# Nano Banana Prompt Recommend Skill (YouMind-OpenLab) — dossier

## Sumber yang benar-benar dibuka (2026-12-15)
- https://github.com/YouMind-OpenLab/nano-banana-pro-prompts-recommend-skill — clone `--depth 1 --filter=blob:none --no-checkout`, HEAD `6ec1d81` (2026-11-28, "chore: update references"); README.md, SKILL.md (16.600 byte), references/manifest.json dibaca dari clone itu. Berkas references/*.json kategori yang besar tidak diunduh/dibaca isinya (sengaja, sesuai aturan jangan salin koleksi).

## Bahan persis + bukti
- Skill agen (OpenClaw/Claude Code/Cursor/Codex/Gemini CLI): pengguna menyebut kebutuhan satu kalimat, agen mencari perpustakaan prompt Nano Banana Pro dan mengembalikan **maksimal 3 rekomendasi** + gambar sampel; mode kedua "content illustration/remix" dari artikel/skrip pengguna.
- Manifest asli (diperbarui 2026-11-28T07:14Z): total **15.866**, 11 berkas kategori — social-media-post 9.891, product-marketing 5.784, profile-avatar 2.166, poster-flyer 1.052, others 1.108, game-asset 733, comic-storyboard 705, infographic-edu-visual 607, ecommerce-main-image 584, app-web-design 240, youtube-thumbnail 231. Jumlah kategori (23.101) melebihi total → prompt multi-kategori. Angka = isi manifest repo, bukan hitungan kami atas JSON-nya.
- Alur SKILL.md persis: Step 0 cek kesegaran references (>24 jam → `node scripts/setup.js --check` menarik ulang dari GitHub; sinkron dua kali sehari via GitHub Actions), Step 0.5 deteksi mode ilustrasi konten, Step 1 klarifikasi permintaan kabur (jenis gambar, topik, audiens), Step 2 peta sinyal kata→kategori dari manifest (dinamis, bukan tabel keras) lalu grep berkas JSON — **tidak pernah memuat berkas kategori utuh** (hemat token), Step 3 sajikan maks 3: judul+deskripsi bahasa pengguna, pratinjau prompt terpotong ≤100 karakter + tautan galeri, baris "butuh gambar referensi" bila `needReferenceImages`, **gambar sampel `sourceMedia[0]` wajib** (tanpa gambar → prompt dilewati), Step 4 tidak cocok → prompt custom wajib berlabel buatan AI, Step 5 remix hanya setelah pengguna memilih nomor, diawali pertanyaan personalisasi.
- Footer atribusi wajib satu baris tiap respons: "Prompts curated from the open community by YouMind.com" (atau versi Mandarin).
- Instalasi: `clawhub install nano-banana-pro-prompts-recommend` / `npx skills i YouMind-OpenLab/nano-banana-pro-prompts-recommend-skill`; postinstall mengunduh references; tanpa kredensial. Model disebut `gemini-3-pro-image-preview` di FAQ README (klaim penulis).

## Parameter terukur
- SKILL.md 16.600 byte; maks 3 rekomendasi; pratinjau ≤100 karakter; ambang segar 24 jam; sinkron 2×/hari (00:00 & 12:00 UTC, klaim README).
- Demo kami: indeks sampel 12 entri buatan sendiri, skor kata kunci transparan, top-3, panel remix Step 5, batang manifest asli; palet #101820/#ffd94d keputusan kami.

## Lisensi
README menyatakan **MIT © YouMind** dan badge lisensi menaut ke berkas `LICENSE` — tetapi **berkas LICENSE tidak ada di repo** (daftar berkas HEAD diperiksa). Isi references adalah prompt komunitas yang sama dengan repo awesome-nano-banana-pro-prompts (CC BY 4.0 di sana + peringatan hak cipta). Demo tidak menyalin JSON/prompt mereka; hanya manifest (angka/kategori) dan alur skill diringkas.

## Tidak terverifikasi
- Isi dan jumlah sebenarnya references/*.json (tidak diunduh; manifest dipercaya apa adanya).
- Klaim "semantic search" — SKILL.md sendiri menggambarkan grep kata kunci oleh agen, bukan indeks vektor.
- Keberhasilan instalasi clawhub/npx dan generate di youmind.com (tidak dijalankan; tanpa daftar/akun sesuai aturan).

## Deviasi dari 1:1 + alasan
- Indeks sampel 12 entri + skor kata kunci eksplisit (dilabeli pengganti penilaian agen di demo) menggantikan 15.866 prompt JSON dan penilaian agen; gambar sampel wajib diganti slot placeholder terdesain berlabel "gambar sampel sumber tidak disalin" + pratinjau prompt ≤100 karakter susunan demo + tautan galeri sampel nonaktif (gambar/prompt mereka tidak disalin).
- Step 0 (tarik ulang jaringan) hanya ditampilkan sebagai langkah, tidak dijalankan demo offline. Step 0.5 (tempel artikel/skrip), Step 1 (klarifikasi kueri kabur), Step 4 (prompt custom berlabel buatan AI), footer atribusi per respons, dan remix personalisasi (tokoh/setting/mood → prompt Inggris) berfungsi di demo sejak perbaikan audit 2026-12-15. Label kategori `others`/`others.json` sesuai manifest; angka batang manifest persis, tabel README yang dibulatkan (10.000+/3.600+/…) dinyatakan bedanya di demo.

## Fidelitas
**1:1 dengan deviasi tercatat** — alur Step 0–5, manifest, batas 3 rekomendasi, kewajiban gambar sampel dan footer atribusi sesuai SKILL.md/README yang dibuka; data diganti sampel.
