# Dossier: Tes Sam AI UGC Kit

Sumber dibuka 2026-12-15: your_files/sam-ai-ugc-test/README.md + MP4 di-ffprobe, sam-ai-ugc-test/edit.sh + kit.txt (kepala: Sam/@sammgrowth, 16 hal, 8 bab, 27 langkah, 18 prompt).

## Bahan persis
Alur kit: potret Creator → character sheet 6 sudut → Start1/Start2 pose meja dekat jendela → klip Question+Answer → edit Ask/Show/Return overlay sheet + caption → ekspor vertikal. Naskah contoh kit persis: Q "How do you keep the same face in every AI video?" A "I start with this photo every time. Then I change the pose and keep the face the same."
Substitusi: kit memakai Google Flow (Nano Banana/Omni Flash)+CapCut; tes memakai generator gambar/video Muse + FFmpeg lokal. Prompt sama, model beda, nol kredit Flow/Higgsfield.

## Parameter terukur
Mentah Question/Answer.mp4 masing-masing 704x1248 24fps 10,000 dtk AAC 24kHz mono (2.647.008 / 2.491.147 B). Edit edit.sh: trim Q 0,95-4,65, A 1,05-3,70 + 4,70-8,30 (jeda 1,4 dtk dipangkas), scale 1080x1920 fps30, overlay crop sheet 1792x640@0,694 → 1040x560 di (20,300) t=5,0-7,3, caption NotoSans-Bold 54px y=1450-1525 (tidak menutup mulut), loudnorm I=-16 TP=-1,5, libx264 fast CRF18, AAC 160k 48kHz faststart.
Final ai-ugc-test.mp4 6.201.720 B, 1080x1920 30fps 9,967 dtk, SHA awalan `35e92dcd`. Transkrip faster-whisper base lokal cocok persis naskah.

## Lisensi
Kit milik Sam/@sammgrowth — jangan salin PDF/prompt panjang ke repo publik; karakter fiktif hasil generate, wajib label presenter AI bila diposting.

## Tidak terverifikasi / deviasi
Kesamaan suara antar klip belum terverifikasi telinga (tool tidak terima referensi audio). Sheet baris atas terpotong lutut + garis panel meski prompt minta tanpa border.
Status fidelitas: 1:1 dengan deviasi tercatat (sheet/frame asli kecil di demo).
