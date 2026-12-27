# Poppy Playtime: The Playcare Archive (V5)

Proyek fan tidak resmi. Dua lembar: **Peta** (peta 3D isometrik dan 10 arsip) dan **Almanac** (Timeline dan Karakter).
Isi sama dengan V4. Yang baru: saklar **pagi/malam**, tampilan biru gradasi yang lebih lembut, dan foto yang terhubung ke setiap arsip dan lokasi.

## Jalankan

```bash
npm install
npm run dev               # pengembangan
npm run build             # hasil di dist/ untuk Vercel
npm run build:standalone  # satu file HTML offline di dist-standalone/index.html
```

## Peta 3D

Peta dibuat dengan three.js dari bentuk dasar (kotak, silinder, kerucut), bukan foto. Seret untuk memutar, klik dua kali untuk mengembalikan, klik bangunan atau pin untuk fokus. Bentuk bangunan terinspirasi papan peta Playcare. Letak pabrik, laboratorium, The Shelf, dan Game Station hanya penempatan tematik, bukan geografi resmi. Kode ada di `src/scene/`.

## Foto karakter

Potret resmi diambil dari <https://poppyplaytime.com/pages/meet-the-characters>.
Sandbox tempat proyek ini dibuat tidak bisa mengunduh dari situs itu, jadi lakukan sekali di komputermu:

```bash
npm run fetch:characters      # simpan potret ke src/assets/characters/<id>.png
npm run build:standalone      # foto ikut tertanam di HTML
```

Tanpa langkah itu, foto dimuat dari situs resmi saat ada internet. Kalau gagal, muncul kartu inisial dengan tautan ke profil resmi.

## Tema pagi/malam

Saklar di kanan atas. Pilihan tersimpan di `localStorage` (`playcare-theme`) dan dipasang sebelum halaman tampil, jadi tidak berkedip.
Mode pagi memakai filter CSS pada diorama, bukan gambar baru.

## Struktur

- `src/data.js` isi arsip, lokasi, rilis, sumber. `src/characterList.js` data karakter.
- `src/components/` Header, MapSheet, AlmanacSheet, SourcesModal, Common.
- `src/assets/` font Poppins lokal, diorama, foto Playcare, artefak, potongan lokasi.
- Tahun bertanda `*` berasal dari kronologi komunitas. Tanggal rilis berasal dari sumber resmi.

## Deploy

`vercel.json` sudah siap (Vite, output `dist`). Proyek ini belum dideploy.
