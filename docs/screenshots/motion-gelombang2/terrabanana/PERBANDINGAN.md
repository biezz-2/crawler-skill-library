# Perbandingan terrabanana — gelombang 2 motion-3d

Tanggal: 2026-12-16. Sumber: https://github.com/xikhar/terrabanana
Clone depth-1 terbaca teksnya: commit `baceade1312bd01b35d8603d64c758dc02891444`
(sama dengan dossier), **tidak ada berkas LICENSE** di root. Kode/aset repo tidak
dijalankan, tidak disalin; parameter di bawah dibaca dari `src/core/palette.js`,
`src/core/samples.js`, `src/core/project.js`, `src/ui/{Shell,Sidebar,Inspector,views,dialogs}.js`,
`src/viewer/{materials,shaders,TerrainViewer}.js`, `src/fal/generate.js`,
`src/export/bundle.js`, `src/styles.css`, `package.json` (three ^0.171.0,
@fal-ai/client, fflate; dev port 5183).

## Vonis demo lama (slop permukaan)

Demo lama adalah halaman marketing (hero, stats, kartu pipeline) dengan terrain
isometrik canvas 2D — bukan permukaan aplikasi aslinya. Hex legenda karangan
sendiri, nama sampel terjemahan bebas, tombol "Putar kamera" palsu (yang bergerak
matahari), "Erosi" hanya blur ekstra, tanpa shell/tabs/sidebar/inspector/maps/
dialog kunci/export. Konsepnya benar, permukaannya salah. Bukti:
`sebelum-screenshot-lama.png`.

## Yang dibangun ulang (demos/terrabanana/index.html)

Permukaan aplikasi 1:1 mengikuti sumber:

- Shell grid 46px / 236px / 1fr / 318px, token warna persis `styles.css`
  (--bg #0f1012, --panel #17181b, --accent #e8b93c, radius 8px, font 13px).
- Topbar: brand + mark gunung kuning, title-input nama terrain, tabs
  Paint/Terrain/Maps, status, Export, Add fal key (berubah "fal key" hijau bila terisi).
- Sidebar: New terrain, daftar Terrains (meta "20 km · …"/"Draft layout",
  duplicate/delete), Samples 4 baris nama+catatan persis `samples.js`
  (Alpine valley/Highland valley/Desert canyons/Volcanic island beserta
  worldKm/reliefM/look override-nya), thumbnail digambar sendiri dari layout
  prosedural (bukan thumb.jpg repo).
- Paint: paint-tools 216px, 10 swatch legenda persis `palette.js`
  (Snow & ice #F4F7FB, Rock mountains #8D8F94, Alpine meadow #A9B87A,
  Forest #2F6B3A, Grassland #7FB24D, Sand #E2C487, Red rock #B5613C,
  Volcanic #3B3338, Lake / sea #2F78C4, River #57B4E6) + meaning sebagai title,
  brush/fill/undo/redo, Brush size 6–260 default 60, Fill all, Image;
  kanvas persegi 1024×1024 persis `PaintCanvas.js`.
- Terrain: three.js vendor repo ini (r160 MIT, `vendor/NOTICE.md`; asli ^0.171),
  kamera fov 40, orbit drag/wheel/pan kanan, maxPolar 0,497π, HUD
  "20 km · 2600 m relief · …", chips 11 layer persis `shaders.js`
  (Final/Satellite/Materials/Height/Slope/Normals/Flow/Wear/Deposit/Occlusion/Water)
  yang benar-benar mewarnai ulang mesh, tombol reset kamera, empty-state
  "No terrain yet" persis teks asli.
- Inspector: seksi Generate/World/Shape & erosion/Materials/Light & atmosphere/View
  dengan label, range, step, dan default persis `Inspector.js` + `project.js`
  (7 preset + style, Map size 2K/4K/8K, Thinking, Seed+dadu, world 2–80 km,
  relief 100–6000 m, exaggeration 0,3–3×, erosion strength/thermal/talus 25–50°,
  snow line/amount/slope, rock slope, scree, vegetation limit, sand below,
  satellite mix, sun azimuth/elevation, shadows, occlusion, haze, exposure,
  mesh/texture size, wireframe). Slider look/world/erosion benar-benar
  mengubah terrain; diagnostics di bawah Shape & erosion.
- Generate: tanpa kunci membuka dialog fal key (persis alur asli
  `if (!hasKey()) openKeyDialog()`); progress 5 langkah persis `generate.js`
  (Upload layout → Satellite image → Depth, normals and water → Build height →
  Erosion and masks).
- Dialog fal key / Sample terrains / Import maps (5 baris persis) / Export
  (3 kartu persis: Map bundle .zip + Height size, Mesh .glb, Screenshot .png).
- Maps: kartu Layout/Satellite/Depth/Normals/Water mask/Height/Slope/Wear/
  Deposit/Flow/Occlusion dengan tombol download PNG nyata.
- Export nyata lokal: zip store-only berisi `height.r16` uint16 little-endian,
  `normal.png`, `masks/{wear,deposit,flow,occlusion,slope,water}.png`,
  `source/layout.png`, `terrain.json`; GLB biner (POSITION/NORMAL/COLOR_0);
  screenshot PNG dari renderer.
- Mobile ≤980px: shell menumpuk (topbar wrap → terrain 62dvh → sidebar →
  inspector), swatch 2 kolom, tanpa overflow-x (bukti screenshot mobile).

Mesin terrain demo (pengganti fal+worker, diberi label di UI): klasifikasi
legenda dari layout yang dilukis → ketinggian dasar per legenda + fbm/ridge
noise ber-seed → difusi → air datar + relaksasi tepi pantai + ukiran sungai →
erosi termal talus + droplet (30 ribu tetesan pada strength 35%; asli
400.000 di worker) → peta wear/deposit/flow/occlusion/slope → pewarnaan
aturan 6 material asli (rock/scree/grass/soil/snow/sand) menurut
slope/altitude/peta, dicampur tint "satelit" legenda menurut satelliteMix,
permukaan air hanya di sel masker danau/laut, matahari+shadow+haze+exposure.

## Deviasi tercatat (jujur)

1. **Tanpa fal/Nano Banana 3**: 4 panggilan model (edit + dense-perception)
   diganti mesin prosedural lokal; tidak ada satelit/depth/normal hasil model.
   Kunci fal yang disimpan demo tidak dikirim ke mana pun. Alasan: lokal/gratis
   tanpa kredit + repo tanpa LICENSE.
2. **Grid 256²** (asli height 1024/2048, mesh 512–2048, tekstur 2K–8K,
   ekspor height s.d. 8192). Demo: mesh 256² vertex-colour, ekspor .r16 256²,
   tanpa `height_16bit.png` dan tanpa relief halus dari normal map.
3. **Material bukan PBR**: 6 set tekstur `public/materials/` repo tidak disalin
   (tanpa lisensi); pewarnaan vertex menurut aturan yang sama, tanpa
   normal/roughness map, textureScale/detailNormal/closeDetail tersimpan
   tetapi tidak berpengaruh visual.
4. **Sampel prosedural**: layout sampel digambar sendiri dari nama/catatan/
   skala asli; `public/samples/*/sketch|satellite|depth|normals|water|thumb`
   tidak dipakai. Bentuk terrain sampel tidak sama dengan aslinya.
5. **Penyimpanan**: asli IndexedDB + kunci di localStorage; demo hanya
   localStorage untuk kunci (namespace demo), terrain tidak persisten antar reload.
6. **Awal buka**: demo langsung membuka sampel Alpine valley di tab Terrain
   (seperti sesudah klik Samples) agar terrain terlihat; asli mulai di Paint.
7. three.js r160 vendor repo CSL vs ^0.171.0 asli; orbit ditulis sendiri
   (bukan OrbitControls/Sky addon), langit gradien shader sendiri.
8. Import maps: demo membangun height dari layout bila ada; fusi depth+normal
   asli tidak ditiru. Diagnostik rekonstruksi asli (depth-on-legend dll.)
   diganti ringkasan demo berlabel.

Status fidelitas usulan tetap: **1:1 dengan deviasi tercatat** (permukaan dan
workflow 1:1 terhadap kode sumber yang dibaca; mesin AI/tekstur/grid menyimpang
seperti di atas). Bukan terverifikasi penuh: aplikasi live asli tidak dijalankan
(kode repo tidak dieksekusi; perbandingan terhadap teks sumber + screenshot demo).

## Bukti

- `sebelum-screenshot-lama.png` — screenshot demo lama.
- `sesudah-desktop-1440x900.png` — Terrain Alpine valley.
- `sesudah-mobile-390x844.png` — mobile, tanpa overflow-x.
- `sesudah-paint-1440x900.png` — tab Paint + legenda.
- `sesudah-maps-1440x900.png` — tab Maps.
- `sesudah-desert-1440x900.png` — sampel Desert canyons (look override asli).
- `demos/terrabanana/screenshot.png` — 1200×800 untuk katalog.
- `demos/terrabanana/example.mp4` — orbit terrain lokal 8 frame azimut, minterpolate 30 fps; ffprobe: h264 960×540, 30 fps, 145 frame, 4,83 detik, 283.104 byte. Contact sheet: `sesudah-contact-sheet-mp4.jpg`.
- Zip ekspor divalidasi di Node+Python zipfile (CRC/store-only); GLB divalidasi header magic `glTF`, versi 2, JSON chunk terbaca.

## USULAN field katalog (jangan edit katalog dari sini)

```json
{
  "description_id": "Aplikasi browser xikhar: lukis layout warna legenda tetap (10 warna persis), 4 panggilan fal Nano Banana 3 jadi satelit+depth+normal+masker air, rekonstruksi ketinggian dan erosi droplet+termal di worker, 6 material PBR three.js, ekspor height 16-bit s.d. 8K/GLB. Demo: permukaan aplikasi 1:1 (Paint/Terrain/Maps, sidebar sampel, inspector penuh) dengan mesin terrain prosedural lokal three.js tanpa fal.",
  "materials": [
    "Legenda 10 warna src/core/palette.js (hex persis)",
    "4 sampel src/core/samples.js (nama/skala/look persis, layout prosedural)",
    "Inspector src/ui/Inspector.js + preset/default src/core/project.js",
    "6 material tanah rock/scree/grass/soil/snow/sand (aturan slope/altitude, tanpa tekstur repo)",
    "Ekspor zip .r16 16-bit + masker + terrain.json, GLB, screenshot PNG"
  ],
  "outputs": [
    "Terrain 3D orbit di browser (three.js)",
    "Height .r16 16-bit + normal/masker/layout PNG dalam zip (demo grid 256²; asli s.d. 8K)",
    "Mesh GLB vertex-colour + screenshot PNG"
  ],
  "example_video": "demos/terrabanana/example.mp4"
}
```
