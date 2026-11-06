# MyPortof — local development

Portofolio personal Rivaldo Pieter Linogi. HTML diprerender saat build, CSS responsif, dan JavaScript hanya untuk playback RAJAGO. Tidak membutuhkan dependency npm tambahan.

## Menjalankan

Butuh Node.js 20 atau lebih baru.

```sh
npm run dev
```

Default: http://localhost:3000. Jika port dipakai aplikasi lain:

```sh
PORT=3007 npm run dev
```

Server hanya mendengarkan loopback lokal. Perubahan `src/` dan `assets/` otomatis membangun ulang `dist/`; refresh browser untuk melihat hasilnya.

```sh
npm run build
node scripts/check.mjs
```

Output statis ada di `dist/`. Output menyertakan `.htaccess` untuk hosting Apache/LiteSpeed: `index.html` sebagai halaman awal dan `404.html` sebagai halaman tidak ditemukan. Belum ada konfigurasi GitHub Pages.

## Struktur

- `src/pages.mjs`: copy, konten proyek, template beranda dan studi kasus.
- `src/styles.css`: tampilan desktop/mobile, fokus keyboard, reduced motion.
- `src/app.js`: playback lima sampel RAJAGO, interval 1.300 ms.
- `assets/photos/`: tiga foto dengan salinan WebP lossless pada resolusi sumber, ditambah varian web lama. Hero selalu memakai salinan lossless; foto album memakai srcset responsif. Foto pantai sumber berukuran 854 × 1280 px, sehingga ketajaman di layar besar masih dibatasi sumber.
- `assets/fonts/`: DM Sans disimpan lokal, dengan lisensi OFL.
- `scripts/build.mjs`: membangun beranda, tujuh studi kasus, dan halaman 404.
- `scripts/dev.mjs`: server localhost dan rebuild.

## Batas konten

Gunakan PRD Markdown v1.1 sebagai acuan isi. PRD dan mockup tetap lokal karena memuat catatan editorial dan tautan bahan sumber. README profil GitHub serta workflow yang sudah ada dipertahankan.

Demo menggunakan data fiktif. ERP Mining, SIRAJA EDMS, Simkop, Timesheet, Gatepass, dan OJS Manufacturing menampilkan alur statis; satu demo interaktif MVP adalah RAJAGO. Halaman studi kasus menjelaskan bahwa rincian kontribusi individu masih dilengkapi. Jangan menambahkan metrik bisnis, tanggal mulai jabatan aktif, atau klaim kontribusi tanpa konfirmasi Rivaldo.

## Verifikasi

`node scripts/check.mjs` memeriksa halaman hasil build, tautan internal, ketersediaan aset, dan perilaku inti playback (seek, putar/jeda, reset, akhir rute, dan pause saat halaman tersembunyi).

Pemeriksaan target performa mobile 4G dan usability lima orang pada PRD tetap diperlukan sebelum rilis publik.

## Penambahan karya

Simkop, Timesheet, Gatepass, dan OJS Manufacturing ditambahkan atas permintaan Rivaldo. Ringkasan berasal dari modul dan dokumentasi repo lokal. Jangan menyalin kode privat, alamat layanan internal, data operasional, kredensial, atau rincian konfigurasi ke portofolio. Contoh proses memakai data fiktif; daftar fitur PRD OJS yang belum terverifikasi tidak dipresentasikan sebagai fitur selesai.

## Deployment hosting statis

Upload isi `dist/`, termasuk `.htaccess`, ke document root domain yang dituju. Semua studi kasus merupakan direktori dengan `index.html` sendiri sehingga tidak membutuhkan Node.js di server. Sebelum mengganti file website yang sudah ada, periksa document root dan simpan backup di luar direktori publik. Kredensial SSH tidak disimpan dalam repo.

## Production

- URL publik: https://rivaldolinogi.tech/
- Deployment pertama: 6 November 2026, dari source commit `15a4f13`.
- Release hosting: `20261106-15a4f13` di direktori privat `.myportof/releases/`.
- Backup sebelum deployment: `.myportof/backups/20261106-15a4f13-before.tar.gz`, di luar document root.
- Setelah upload, halaman utama, tujuh studi kasus, CSS, JavaScript, font, foto hero, dan respons 404 sudah diperiksa lewat HTTPS. Foto, layout HP, serta seek/putar/selesai/reset RAJAGO juga sudah diuji di browser publik.
- Hosting dapat menampilkan pemeriksaan browser otomatis pada kunjungan pertama; pada pengujian, pemeriksaan selesai otomatis dan portofolio termuat.
