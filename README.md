# RMA Motors

Marketplace jual beli mobil bekas berbasis web, dibangun dengan Next.js dan PostgreSQL.

**Demo online:** https://rma-motors.vercel.app

> Proyek ini adalah **pembuatan ulang secara pribadi** dari proyek kelompok mata kuliah di Universitas Widyatama. Kode, desain, dan arsitekturnya saya tulis ulang dari awal dengan stack yang lebih modern. **Pembayaran bersifat simulasi (demo)**: tidak ada transaksi uang sungguhan.

## Fitur

- Landing page dengan pencarian cepat dan slider "Mobil Unggulan"
- Daftar mobil dengan filter (kata kunci, merek, model, tahun minimal, transmisi) dan pengurutan
- Halaman detail mobil dengan galeri foto (foto utama, thumbnail, navigasi panah)
- Registrasi dan login (password di-hash, sesi memakai cookie httpOnly bertanda tangan)
- Favorit mobil
- Pasang iklan: tambah, edit, hapus, dan tandai terjual, dengan unggah hingga 4 foto
- Checkout dan pesanan: mobil dikunci saat dipesan, pembayaran simulasi, pembatalan melepas kunci

## Teknologi

| Bagian | Teknologi |
| --- | --- |
| Framework | Next.js 16 (App Router, Server Actions), React, TypeScript |
| Styling | Tailwind CSS v4 |
| Database | PostgreSQL (Neon) dengan Prisma ORM |
| Penyimpanan foto | Vercel Blob (lokal: folder `public/uploads`) |
| Autentikasi | Sesi buatan sendiri (HMAC + cookie httpOnly) dan bcryptjs |
| Deploy | Vercel |

## Detail teknis yang menarik

- **Pemesanan aman dari rebutan:** mobil dikunci lewat transaksi database (`updateMany` dengan syarat status `AVAILABLE`), sehingga dua pembeli tidak bisa memesan mobil yang sama.
- **Validasi unggah foto:** tipe file dicek lewat *magic bytes* (JPG/PNG/WebP), bukan sekadar ekstensi, dengan batas ukuran per file dan total per permintaan.
- **Server dan database sewilayah:** fungsi Vercel dan database Neon sama-sama di Singapura untuk menekan latensi.

## Menjalankan secara lokal

Prasyarat: Node.js dan database PostgreSQL (misalnya project gratis di Neon).

```bash
git clone https://github.com/rafimhmdarif/RMA-Motors.git
cd RMA-Motors
npm install
```

Buat file `.env` di root project:

```env
DATABASE_URL="postgresql://..."   # connection string (pooled)
DIRECT_URL="postgresql://..."     # connection string langsung, untuk migrasi
SESSION_SECRET="isi-string-acak-yang-panjang"
# Opsional. Tanpa ini, foto disimpan di public/uploads
BLOB_READ_WRITE_TOKEN=""
```

Lalu jalankan:

```bash
npx prisma migrate deploy
npx tsx prisma/seed.ts   # data contoh (menghapus isi tabel yang ada!)
npm run dev
```

Buka http://localhost:3000.

> Catatan: perintah seed mengosongkan semua tabel sebelum mengisi data contoh. Jangan dijalankan di database yang berisi data penting.

## Catatan

- Foto mobil pada demo berasal dari Wikimedia Commons dengan lisensi tanpa batasan.
- Merek dan model mobil yang tampil hanya sebagai data contoh dan tidak berafiliasi dengan produsen mana pun.

## Pembuat

**Rafi Muhammad Arif** - Mahasiswa Teknik Informatika, Universitas Widyatama

- GitHub: [@rafimhmdarif](https://github.com/rafimhmdarif)
- Portofolio: https://rafi-arif.vercel.app
