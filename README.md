# Dokumentasi Rawatin

Dokumentasi pengguna aplikasi **Rawatin** berbasis VitePress. Panduan ini
memuat alur penggunaan aplikasi untuk enam role:

| Role | Fokus utama |
| --- | --- |
| Admin | Pengelolaan faskes, staf, peran, dan data operasional |
| Dokter | Antrean, pemeriksaan, diagnosis, tindakan, dan resep |
| Perawat | Antrean dan pencatatan tanda vital pasien |
| Apoteker | Penelaahan resep, penyerahan obat, dan stok obat |
| Kasir | Tagihan, pembayaran, dan piutang pasien |
| Petugas Loket | Pendaftaran pasien dan kunjungan |

Dokumentasi tersedia dalam format situs web dan PDF. File PDF hasil ekspor
tersimpan sebagai `dokumentasi-rawatin.pdf`.

## Prasyarat

- Node.js dan npm
- Python 3 untuk membuat PDF
- Paket Python `beautifulsoup4`, `markdown`, dan `reportlab`

## Instalasi

Pasang dependensi VitePress dari root repository:

```bash
npm ci
```

Pasang dependensi Python untuk ekspor PDF:

```bash
python -m pip install beautifulsoup4 markdown reportlab
```

## Menjalankan Dokumentasi

Jalankan server pengembangan:

```bash
npm run docs:dev
```

Setelah server aktif, buka alamat yang ditampilkan VitePress di terminal,
secara default `http://localhost:5173`.

Untuk membuat versi produksi:

```bash
npm run docs:build
```

Hasil build tersimpan di `.vitepress/dist`. Untuk melihat hasil build secara
lokal:

```bash
npm run docs:preview
```

## Membuat PDF

Pastikan font `Inter-Regular.ttf` dan `Inter-Bold.ttf` tersedia di
`docs/public/fonts`, lalu jalankan:

```bash
python generate_full_documentation_pdf.py
```

Script membaca seluruh halaman pada `docs/roles`, menyusun daftar isi, dan
menghasilkan `dokumentasi-rawatin.pdf` di root repository.

## Struktur Proyek

```text
.
├── .vitepress/
│   ├── config.mts          # Navigasi, sidebar, judul, dan tema
│   └── theme/              # Kustomisasi tampilan
├── docs/
│   ├── index.md            # Halaman beranda
│   ├── public/
│   │   ├── fonts/          # Font untuk PDF
│   │   ├── images/         # Gambar dokumentasi
│   │   └── logo.png
│   └── roles/
│       ├── admin/
│       ├── apoteker/
│       ├── dokter/
│       ├── kasir/
│       ├── perawat/
│       └── petugas-loket/
├── generate_full_documentation_pdf.py
├── dokumentasi-rawatin.pdf
└── package.json
```

## Menambah atau Mengubah Dokumentasi

1. Tambahkan atau ubah halaman Markdown di `docs/roles/<role>/`.
2. Tambahkan tautan modul pada halaman role di `docs/roles/<role>.md`.
3. Perbarui navigasi dan sidebar pada `.vitepress/config.mts`.
4. Simpan gambar di `docs/public/images/<role>/<modul>/` dan gunakan URL
   seperti `/images/<role>/<modul>/nama-gambar.png`.
5. Jalankan `npm run docs:build` untuk memeriksa seluruh tautan dan halaman.

Setiap halaman modul harus mencantumkan tautan ke halaman-detail yang berada
di bawahnya agar script PDF dapat menyusun dokumentasi secara lengkap.
