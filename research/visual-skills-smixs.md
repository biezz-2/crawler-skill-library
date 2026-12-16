# Visual Skills — AI Film Director (smixs / Serge Shima) — dossier

## Sumber yang benar-benar dibuka (2026-12-15)
- https://github.com/smixs/visual-skills — clone `--depth 1 --filter=blob:none --no-checkout`, HEAD `df65a20` (2026-12-14, "image: add standalone Style Roulette … v1.3.0"); dibaca: README.md, LICENSE, NOTICE, video/SKILL.md, video/references/dramaturgy.md, video/references/veo.md; struktur 65 berkas didaftar. Berkas referensi lain (seedance/kling/universal-rules/image/*) hanya dilihat namanya, tidak dibaca isinya.

## Bahan persis + bukti
- Dua Claude Skill: `video` (prompt video sebagai sutradara+penulis skenario+editor) dan `image` (prompt gambar sebagai art director); memilih model, menerapkan sintaks persisnya, mengembalikan prompt siap salin-tempel. Slogan: "Dramaturgy first, syntax second".
- Contoh README persis: prompt malas "cinematic shot of a man in a kitchen at night, epic lighting, moody atmosphere, 4k" vs hasil skill — emosi "hunger as loneliness", objek sosis terakhir, gambar akhir cahaya kulkas mati di wajah; 3 shot 0,0–1,6 / 1,6–3,4 / 3,4–5,0 dtk, lensa 24/50/100mm. Demo kami membedah contoh ini (diringkas).
- Kata terlarang: cinematic, epic, stunning, masterpiece, beautiful lighting, dynamic camera, "he is sad".
- Dramaturgy.md: rumus adegan keinginan+rintangan+geometri ruang+tatapan terkendali+ritme edit; hukum detail (tiap shot: tekanan lingkungan + mikro-aksi tubuh + jangkar suara/motif); aturan tiga tugas shot (ubah emosi / majukan aksi / naikkan tekanan, selain itu hapus); Rule of Six Walter Murch (emosi 51, cerita 23, ritme 10, jejak mata 7, bidang 2D 5, ruang 3D 4); blocking sebagai koreografi keinginan; kamera harus punya alasan (aturan Fincher); storyboard tiga lapis; kartu shot 14 kolom; tangga ritme; cek dramaturgi sebelum kirim.
- Alur video/SKILL.md: router tipis, urutan baca wajib dramaturgy → universal-rules (12 aturan) → satu berkas model (seedance/kling/veo) → modul tugas bila perlu (+retention untuk >15 dtk/multi-klip) → cek dramaturgi+detail+retention sebelum output. Output: prompt tunggal, sekuens multi-klip, tabel storyboard, audit prompt, treatment, Veo JSON.
- Veo.md: Veo 3 (4/6/8 dtk, audio native) & 3.1 (image-to-video, reference ingredients); urutan prompt subjek→lingkungan→kamera→cahaya→gaya→audio→durasi; titik manis 50–200 kata; dialog kata kerja pengantar + kutip ganda (titik dua lebih andal), modifier suara sebelum kata kerja; SFX, JSON prompt, mode kegagalan + perbaikan.
- Model yang diklaim didukung README: video Seedance 1.0–2.5, Kling 1.6–3.0 Turbo/Omni, Veo 3/3.1 (+Runway/Luma/Pika/Sora via universal-rules); gambar Nano Banana 3/2.1/2/2 Lite/Pro, GPT Image 2.6/2.5. **Klaim penulis**, sintaks model tidak diuji ke layanan mana pun.
- Instalasi: `npx skills add smixs/visual-skills` (skills.sh), plugin Claude Code, atau salin manual folder video+image ke ~/.claude/skills/. Image skill punya Style Roulette (random/extract; skrip Python lokal).

## Parameter terukur
- 65 berkas; dramaturgy.md 16.251 byte, veo.md 8.669, video/SKILL.md 14.497, README 22.920.
- Demo kami: denah blocking SVG animasi (kamera+aktor berpindah antar 3 shot contoh, montage diputar sesuai timing 1,6/3,4/5,0 dtk), batang Rule of Six, pembangun prompt Veo dengan hitung kata + deteksi kata terlarang; palet #0d0d10/#e8b13c keputusan kami.

## Lisensi
**CC BY 4.0** © 2026 Serge Shima; NOTICE mewajibkan kredit "Serge Shima — github.com/smixs/visual-skills" pada tiap salinan/turunan. Style Roulette disalin dari visual-story (CC BY 4.0, penulis sama); metode lain diadaptasi-ditulis-ulang dari agentara/skills dan ibelick/skills (MIT, diakui di NOTICE). Demo/skill kami mengkreditkan sesuai NOTICE dan meringkas kata sendiri.

## Tidak terverifikasi
- Isi referensi seedance/kling/universal-rules/image (hanya daftar nama berkas).
- Klaim sintaks persis model & versi model terbaru (Nano Banana 3, GPT Image 2.6, Seedance 2.5) terhadap dokumentasi vendor.
- Bahwa prompt hasil skill benar-benar menghasilkan video sesuai dramaturgi (tidak ada generate).

## Deviasi dari 1:1 + alasan
- Hanya skill `video` + contoh sosis + sintaks Veo yang direkreasi interaktif; skill `image`, Seedance/Kling, retention, dan Style Roulette diringkas di teks, bukan didemokan.
- Denah blocking dan pembangun prompt adalah alat buatan kami untuk memperlihatkan aturan repo, bukan keluaran repo. Demo memakai cut keras 1,6/3,4 dtk (push-in hanya di shot 2), slot gaya Veo, dan deteksi kata terlarang termasuk "he is sad" — sesuai sumber (diperbaiki audit 1:1 2026-12-15).

## Fidelitas
**1:1 dengan deviasi tercatat** — rumus adegan, hukum detail, Rule of Six, contoh 3 shot, dan sintaks Veo sesuai berkas yang dibuka; cakupan dipersempit ke satu adegan + satu model.

## Gelombang 4 video — bangun ulang anti-slop (2026-12-16)
- Sumber dibuka ulang: github.com/smixs/visual-skills via browser (crawl 2026-12-16 05:44 UTC; HEAD tetap `df65a20`, 930 star, 115 fork, CC-BY-4.0) + clone `--depth 1` ke /tmp untuk material asli. Chromium headless lokal tidak bisa membuka github.com (`ERR_NO_SUPPORTED_PROXIES`, proxy ber-auth), jadi `sumber.png` adalah render lokal README dari clone itu, dilabeli apa adanya di gambar.
- Nilai AI slop demo lama: **sedang**. Isi akurat (audit 2026-12-15), tapi visual karangan: palet emas `#e8b13c` + serif Georgia tidak ada di repo, denah dapur hampir kosong, screenshot tertangkap di shot 3 dengan aktor menimpa teks "sosis terakhir" yang terpotong. Tidak ada satu pun material asli repo dipakai.
- Bangun ulang mengikuti urutan README dengan material asli (CC BY 4.0, kredit NOTICE di footer + caption): `assets/hero.webp` (1600×674), `assets/dramaturgy-banner.svg`, 9 logo `assets/logos/` (bytedance/kling/deepmind/nanobanana/openai-dark/runway-dark/luma-color-dark/pika-dark/sora-color). Palet/tipografi demo diambil dari banner asli: gate `#05080A–#13272B`, aksen `#8FD8CB`, teks `#E9EEF0`, sans sistem. Kutipan dua kolom prompt persis README; Seven Laws lengkap (sebelumnya hanya rumus + Murch); tabel model berlogo asli; router 5 langkah; six-point check interaktif; install.
- Montage: monitor film-gate (letterbox + sprocket seperti banner) memainkan 3 shot skema SVG dengan timing persis sumber (cut keras 1,6/3,4 dtk, push-in hanya shot 2 skala 1→1,16, jarum jam satu-satunya gerak shot 1, cahaya kulkas mati 4,35–5,0 dtk), scrub + playhead, denah blocking sinkron (label tidak lagi tertimpa). `example.mp4` dirender lokal frame-per-frame dari monitor demo (`?frame&t=`, 60 frame @12fps, 1280×720, 5,000 dtk, 135.887 byte, h264) dan dilabeli bukan keluaran model video.
- Verifikasi: screenshot desktop 1280×900 + full-page 1280×7200, mobile 390×844 + full-page 390×9800; overflow mobile ditemukan (timeline nowrap melebarkan kolom grid, denah terpotong) lalu diperbaiki (`min-width:0`) dan difoto ulang utuh. Frame MP4 diperiksa contact sheet (0/2/4/4,9 dtk): garis rahang melayang dan HUD tak terbaca di shot makro diperbaiki sebelum render final. Screenshot demo 1200×800 diperbarui.
- Deviasi jujur tetap: gambar adegan skema buatan demo (bukan render Veo/Seedance/Kling, tidak ada generate); skill `image`/Style Roulette, sintaks Seedance/Kling, retention diringkas teks; klaim versi model klaim README belum diuji vendor; `sumber.png` render lokal, bukan tangkapan github.com langsung. Fidelitas tetap **1:1 dengan deviasi tercatat**, kini dengan material + struktur asli repo.
- Berkas: `demos/visual-skills-smixs/{index.html,screenshot.png,example.mp4,assets/…}`, `docs/screenshots/video-gelombang4/visual-skills-smixs/{sumber,hasil,hasil-mobile,banding}.png`, berkas ini. `data/catalog.json` tidak disentuh (koordinator); saran koordinator: tambah `example_video: demos/visual-skills-smixs/example.mp4` dan perbarui `materials`.
