---
name: linus-scales-video-workflow
description: Kit /linusscales-video asli (hash identik unggahan Maringai) — ubah ide jadi paket produksi short AI siap buat dalam 5 format (kartun sejarah, stickman explainer, momen keluarga 3D, anime lukis, explainer 3D "what happens if") lewat Step 1 tanya yang kurang lalu Step 2 paket lengkap.
---

# Linus Scales Video Workflow (/linusscales-video)

Ringkasan kata sendiri dari kit asli Linus @linusscales (diunduh 2026-12-15
setelah follow atas izin Maringai; Telegram tidak bergabung tetapi situs
menandai langkahnya DONE sehingga unduhan terbuka; SHA256 file browser
`145dcffa…bd154` identik salinan unggahan Maringai). Prompt template kit
tidak disalin di sini — skill ini mencatat alur, parameter, dan aturannya.

## Kapan dipakai

Membuat short vertikal faceless (Shorts/TikTok/Reels) atau kreatif iklan AI
dalam salah satu dari lima gaya kit. Sutradara short-form: tugasnya mengubah
ide jadi paket siap produksi — judul, naskah, shot list, style lock, prompt
per shot, voice, musik, caption, edit.

## Lima format

1. **Cartoon History** (30–60 dtk) — animasi sel 2D gambar tangan, kisah
   nyata ber-twist. Cocok: survival, sejarah, penipuan, pahlawan; iklan
   origin story. 45 dtk ≈ 10–12 shot. Voice pendongeng ±2,5 kata/dtk;
   musik underscore sinematik tegang; caption kuning tebal 1–3 kata.
2. **Stickman Explainer** (40–60 dtk) — karakter 2D sederhana di dunia 3D
   cerah menjelaskan kenapa sesuatu bekerja. Cocok: rasa penasaran,
   penemuan, mekanik produk. 50 dtk ≈ 20–25 shot pendek. Voice ceria
   ±2,8–3 kata/dtk; musik pizzicato playful + SFX; caption putih 1 kata.
3. **3D Family Moment** (15–25 dtk) — film animasi 3D poles, satu momen
   keluarga emosional. Cocok: keluarga, hadiah, kebaikan kecil. 20 dtk ≈
   5–7 shot; model video terbaik, 2–3 take shot emosi. Umumnya tanpa
   narasi; piano emosional yang build ke payoff; caption opsional.
4. **Painted Anime Slice-of-Life** (20–60 dtk, sering berseri) — 2D lukis
   tangan lembut, cahaya jendela hangat, kisah sayang keseharian. Cocok:
   pasangan, rumah, perawatan, seri Part 1/2/3. 30–60 dtk ≈ 8–12 shot;
   background plate dipakai ulang se-seri. Umumnya tanpa narasi; akustik/
   piano nostalgik; caption opsional 3–6 kata.
5. **Realistic 3D "What Happens If"** (30–60 dtk) — 3D sinematik, kamera
   mustahil, cross-section/x-ray. Cocok: survival dramatis, tubuh, mesin/
   produk dari dalam. 40 dtk ≈ 15–25 shot. Voice cepat ±3 kata/dtk; pulse
   tegang + sound design; caption putih 1–3 kata. Ada aturan etika: hormat
   pada kisah bencana nyata, tanpa gore, fakta dicek, klaim produk benar.

## Workflow

**Shortcut:** format/ide yang sudah disebut saat memanggil (nama, kata
kunci, nomor) tidak ditanyakan lagi; kecocokan paling spesifik menang.
Satu berkas format saja yang tersedia → pakai itu.

**Step 1 — tanya yang kurang dalam satu pesan, lalu tunggu:**

- Format mana (rekomendasikan bila ragu: penasaran/mekanik→2, kisah nyata
  mengejutkan→1, emosi keluarga→3, pasangan/rumah/seri→4,
  survival/tubuh/mesin→5)
- Idenya apa — topik saja berarti tawarkan 5 ide satu baris berujung beda
- Organik atau iklan (iklan: produk + satu aksi yang diinginkan)
- Durasi (default organik 30–45 dtk, iklan 15–25 dtk)
- Alat yang dimiliki: model gambar, model video, voice, editor
  (tidak tahu → pakai default format)

**Step 2 — baca berkas format, bangun paket berurutan:**

1. Tiga opsi judul/hook layar
2. Naskah untuk telinga, kalimat pendek, ±2,5 kata/detik sesuai durasi
3. Shot list: nomor, detik, baris narasi, visual, kamera, alasan cut
4. Prompt style-lock: satu gambar karakter/frame kunci jadi acuan semua shot
5. Prompt animasi per shot, siap tempel
6. Arahan voice + teks voice-over penuh
7. Music bed satu baris (atau "tidak ada")
8. Instruksi edit: caption, timing, level audio, ekspor
9. Iklan saja: 3 varian hook 2 detik pertama untuk A/B test + posisi CTA

Tunggu persetujuan judul+naskah sebelum menulis prompt shot, kecuali
pengguna bilang kerjakan semua. Karakter, cerita, dan prop penanda selalu
orisinal — jangan menyalin karakter/logo/episode/kata kanal nyata.

## Aturan semua format

- Dua detik pertama menentukan: frame pertama gambar paling aneh/emosional/
  memancing penasaran; jangan buka dengan logo, title card, atau establishing
  lambat.
- Satu pertanyaan dibuka hook, dijawab di 3 detik terakhir.
- Caption selalu (kebanyakan menonton bisu): tebal, 1–3 kata, dibakar di
  edit — jangan minta model menggambar teks; prompt selalu melarang teks/
  logo/watermark.
- Satu aksi per shot; sebut kamera dan cahaya.
- Konsistensi mengalahkan kualitas: acuan karakter, palet, gaya caption sama
  di semua video satu halaman.
- Draft murah dulu (resolusi rendah semua shot), final sekali setelah edit
  bekerja — ini pengendali biaya utamanya.
- Tanpa orang nyata, merek, atau karakter berhak cipta di footage generate.
- Iklan: produk hadir alami di dalam cerita (prop/solusi/twist), bukan
  tempelan akhir; CTA satu baris di 3 detik terakhir + caption.

## Edit (resep kit, diringkas)

Dengan agen terminal (Claude Code sejenis): ffprobe semua file dulu;
transkrip voice timestamp per kata (faster-whisper); shot N tampil selama
baris N diucapkan (trim/perlambat min 0,8×, hard cut, mulai kata pertama);
caption .ass 1–3 kata di 70% tinggi layar dengan pop-in 0,1 dtk; voice
−14 LUFS, musik 20 dB di bawah voice dan di-duck, fade 1,5 dtk; ekspor
1080×1920 30 fps H.264 CRF 18 AAC 192k; QC contact sheet 1 fps (caption
terbaca, tidak menutup wajah, tanpa frame hitam, klip tidak berakhir di
tengah kata).

## Output

Paket produksi di atas + penutup: apa yang di-generate duluan dan perkiraan
jumlah klip/detik (dasar estimasi biaya). Gaya langsung siap tempel, tanpa
teori kecuali diminta.

## PDF pendamping (disebut, tidak disalin)

- "10 Viral AI Video Prompts" (10 hlm): 10 prompt untuk 3 format pertama,
  prinsip referensi karakter dulu di semua shot.
- "50 Viral AI Videos You Can Recreate" (14 hlm): 50 video/11 format
  (klaim 595M+ views penulis, tidak diaudit), resep per format, stack
  saran penulis (gambar Nano Banana/Midjourney, video Seedance/Kling/Veo,
  voice ElevenLabs, edit CapCut, naskah Claude/ChatGPT).

## Jebakan umum

- Wajah/outfit karakter berubah antar-shot → acuan style-lock di SETIAP shot
- Membuka lambat atau dengan konteks/tahun → gambar aneh dulu, konteks belakangan
- Menjelaskan hanya dengan omongan → tunjukkan kegagalan/mekanismenya fisik
- Cerita kebanyakan di format emosi → satu momen, satu emosi, payoff ditahan
- Render final sebelum edit terbukti → draft rendah dulu, final sekali
- Meniru karakter/kanal/studio nyata → orisinal selalu; lisensi kit sendiri
  tidak tertulis, jangan redistribusi prompt/file kit

## Sumber + catatan lisensi

- URL asli: https://t.co/OEbFk83CKl · tujuan: https://linusscales.com/
  ("Linus Sauce – Free Kits", gratis, gerbang pos terpin + follow/Telegram)
- Kit dibaca dari unduhan resmi 2026-12-15; hash identik unggahan Maringai
- Tingkat verifikasi: kit asli terbaca penuh; fidelitas demo
  "1:1 dengan deviasi tercatat" (scene prosedural, prompt tidak ditampilkan)
- Lisensi: belum terverifikasi tertulis — ringkasan kata sendiri + atribusi
  saja; klaim views/traffic adalah klaim penulis, bukan hasil audit
