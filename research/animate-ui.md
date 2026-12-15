# Dossier: animate-ui

Tanggal riset: 2026-12-15. Status fidelitas: **1:1 dengan deviasi tercatat**
(parameter spring/durasi/easing/ukuran Tabs & Switch persis dari docs resmi;
implementasi clean-room karena lisensi melarang redistribusi komponennya;
belum dibandingkan screenshot live — screenshot di luar cakupan).

## Sumber yang benar-benar dibuka

- https://animate-ui.com/ — dibuka 2026-12-15: "Drop-in animated primitives
  for Radix UI, Base UI and React Aria. Swap the import, keep your
  components, your styles and your API", perintah
  `npx @animate-ui/cli@latest animate all` [VERIFIED].
- https://animate-ui.com/docs/primitives/base-ui/tabs — dibuka 2026-12-15,
  termasuk kode shadcn/ui Tabs dan penjelasan geraknya baris-per-baris
  [VERIFIED, parameter di bawah].
- https://animate-ui.com/docs/primitives/react-aria/switch — dibuka
  2026-12-15, termasuk ukuran track/thumb dan penjelasan gerak thumb
  [VERIFIED, parameter di bawah].
- https://github.com/imskyleen/animate-ui — dibuka 2026-12-15: "Fully
  animated, open-source component distribution built with React, TypeScript,
  Tailwind CSS, Motion, and Shadcn CLI", contoh tukar import
  `radix-ui` → `@animate-ui/react/primitives/radix-ui`, lisensi
  **MIT + Commons Clause** [VERIFIED].

## Bahan persis + bukti

| Bahan | Peran | Bukti |
|---|---|---|
| React + TypeScript | Paket `@animate-ui/react` | Repo + docs instalasi [VERIFIED] |
| Motion (`motion`) | Mesin animasi primitif | `npm install @animate-ui/react motion` di docs [VERIFIED] |
| Radix UI / Base UI / React Aria | Primitif dasar; API & aksesibilitas tetap miliknya | Homepage + docs [VERIFIED] |
| shadcn/ui + Tailwind CSS | Komponen bergaya yang dianimasikan CLI | Docs Tabs/Switch [VERIFIED] |
| `@animate-ui/cli` | `animate all` / `animate tabs switch`: menukar import primitif + membuang kelas animasi CSS yang digantikan Motion | Docs [VERIFIED] |

Instalasi asli per komponen (docs): `npm install @animate-ui/react motion`,
lalu `npx shadcn@latest add tabs` (atau `switch`), lalu
`npx @animate-ui/cli@latest animate tabs`. Import langsung juga bisa:
`import { Tabs } from '@animate-ui/react/primitives/base-ui/tabs'`.

## Parameter terukur per komponen [VERIFIED dari docs]

### Tabs
- Indikator: satu indikator meluncur ke tab aktif, spring
  **stiffness 300, damping 30** (prop `transition`); retarget di tengah
  jalan mempertahankan posisi & kecepatan; indikator meniru kelas tab aktif
  (background/border/shadow), permukaan tab aktif disembunyikan.
- Warna tab berubah **200ms ease**.
- Panel berganti berurutan (ala AnimatePresence `mode="wait"`): keluar
  **150ms, ease cubic-bezier(0, 0, 0.58, 1)**, fade ke **blur 5px** dan
  geser **12px** berlawanan arah urutan tab; masuk **300ms,
  cubic-bezier(0.25, 0.1, 0.35, 1)** dari blur; tinggi meluncur **450ms,
  cubic-bezier(0.4, 0, 0.1, 1)** (prop panel: duration 0.3 / height 0.45;
  exitTransition duration 0.15).
- Ukuran shadcn/ui di contoh docs: TabsList `h-8` (32px) `p-[3px]`
  rounded-lg bg-muted; trigger text-sm font-medium, aktif bg-background +
  shadow-sm; demo docs lebar 400px, tab Overview/Analytics/Reports/Settings.
- Tidak ada animasi saat page load; keyboard panah/Home/End menganimasikan
  sama seperti klik; reduced motion: indikator & tinggi melompat, panel
  tetap fade-blur berurutan dengan masuk 200ms tanpa geser.

### Switch
- Thumb ditekan: meregang ke arah tengah track, lebar +3/16
  (**16px → 19px**), spring **stiffness 300, damping 25** (prop
  `transition`); lebar asli yang berubah, ujung tetap bulat.
- Thumb berpindah sisi dengan spring yang sama sambil lebarnya kembali;
  toggle di tengah luncuran berbalik dari posisi saat itu tanpa lompatan.
- Track tidak bergerak dan warnanya berubah seketika (CLI membuang
  `transition-all` shadcn/ui).
- Ukuran default shadcn/ui di docs: track **32 × 18.4px**, thumb **16px**
  (size-4), jarak tempuh `translate-x-[calc(100%-2px)]` = 14px; varian sm
  24 × 14px, thumb 12px.
- Reduced motion: thumb melompat ke sisinya tanpa regangan.

## Lisensi per komponen

- Animate UI: MIT + Commons Clause [VERIFIED README repo]: boleh dipakai di
  aplikasi/situs/produk apa pun, komersial atau bukan; **tidak boleh menjual
  atau mendistribusikan ulang komponennya sendiri**.
- Konsekuensi untuk repo publik ini: source primitif mereka tidak disalin.
  Demo clean-room: integrator spring (semi-implicit Euler, massa 1)
  ditulis ulang untuk mereproduksi stiffness/damping terdokumentasi.
- Radix UI / Base UI / React Aria / Motion / shadcn/ui berlisensi MIT
  masing-masing [LIKELY — tidak dibuka satu per satu dalam riset ini].

## Deviasi dari 1:1 + alasan

1. Demo berjalan di React 18.3.1 via CDN tanpa Motion/Radix/Base UI/Tailwind;
   yang dipertahankan persis adalah angka gerak + ukuran + perilaku
   retarget/reduced-motion dari docs. Di proyek nyata pakai paket aslinya
   agar aksesibilitas primitif dasar ikut terbawa penuh.
2. Konten panel diterjemahkan/di-Indonesia-kan dari contoh docs
   (12 proyek aktif, 3 tugas, +25%, 3.240 pengunjung, 41%, 2m 14d).
3. Perilaku lanjutan docs (kotak panel tetap di layar, spring tinggi
   660/52 saat konten berubah ukuran, `AnimateUIProvider tempo`) dicatat di
   sini tapi tidak diimplementasikan di demo.

## Yang tidak terverifikasi

- Versi paket `@animate-ui/react`/`motion` terbaru dan daftar lengkap
  primitif di luar Tabs/Switch yang dibuka.
- Redaksi persis LICENSE.md baris-per-baris (ringkasan README yang dibaca).

## Audit 1:1 2026-12-15 (clean-room)

Homepage + docs Tabs/Switch + repo dibuka ulang (fetch teks resmi): tagline "Swap the import…", spring 300/30 & 300/25, panel box-stays, keyboard Base UI panah=fokus Enter/Space=pilih, lisensi MIT + Commons Clause [VERIFIED]. Baru di homepage: skill agen `npx skills add imskyleen/animate-ui`. Demo diperbaiki tanpa menyalin source mereka: blok install `white-space:pre-wrap` (baris sebelumnya menyatu), isi panel kembali ke contoh docs diterjemahkan, animasi hanya isi panel (kotak tetap), keyboard Base UI, stretch Switch menambatkan tepi luar di sisi kanan + `isPressed` keyboard, kartu skill agen. Detail: `docs/audit-1-1/animate-ui.md`.
