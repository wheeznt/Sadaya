<div align="center">

# Sadaya

**Marketplace MOU (Mitra Usaha Utama) pangan lokal**

Menghubungkan rumah tangga dan usaha katering dengan produsen pangan lokal terdekat,
dengan pencocokan lokasi GPS dan pembayaran dijaga di rekening bersama (escrow) sampai
barang benar-benar diterima.

Tugas mata kuliah **Perancangan dan Pemodelan Perangkat Lunak (PPPL)**
Program Studi Rekayasa Perangkat Lunak · Kampus UPI di Cibiru · Universitas Pendidikan Indonesia · 2026

</div>

---

## Daftar Isi

- [Tentang Sadaya](#tentang-sadaya)
- [Fitur Utama](#fitur-utama)
- [Alur Transaksi](#alur-transaksi)
- [Teknologi](#teknologi)
- [Arsitektur](#arsitektur)
- [Struktur Repository](#struktur-repository)
- [Menjalankan di Lokal](#menjalankan-di-lokal)
- [Akun Demo](#akun-demo)
- [Model Data](#model-data)
- [Ringkasan API](#ringkasan-api)
- [Keamanan](#keamanan)
- [Deployment](#deployment)

---

## Tentang Sadaya

Sadaya adalah marketplace yang menempatkan **produsen pangan lokal** (petani, peternak,
pelaku UMKM) sebagai mitra aktif — bukan sekadar sellers pasif. Dua hal yang membedakan
Sadaya dari marketplace biasa:

1. **Pencocokan berbasis lokasi.** Buyer dikunci ke koordinat GPS-nya, lalu katalog
   difilter dengan formula radius Haversine sehingga produk yang tampil adalah panen
   terdekat. Belanja eceran untuk dapur rumah tangga dan harga grosir untuk usaha
   katering keduanya tersedia, lengkap dengan cek stok panen.

2. **Rekening bersama (escrow).** Uang pembeli **ditahan** di sistem dan baru dibuka
   setelah pembeli menekan tombol "Konfirmasi Diterima". Penjual baru bisa mencairkan
   dana setelah barang diterima dalam kondisi segar. Ada dua sisi yang dilindungi:
   pembeli tidak kehilangan uang sebelum barang sampai, penjual tidak kirim tanpa uang masuk.

Sistem ini transpose dari **SRS Kelompok 4 (2026)** dan diimplementasikan sesuai
batasan dokumen: 15 use case (UC-01 … UC-15) dan 11 functional requirement (FR-01 … FR-11).

## Fitur Utama

### Pembeli

| Fitur | Keterangan |
|---|---|
| Registrasi & login | Akun separately untuk `pembeli` dan `penjual`, token Bearer (Laravel Sanctum) |
| Katalog berbasis lokasi | Filter produk terdekat via Haversine + filter kategori, stok, dan harga |
| Eceran & grosir | Harga bertingkat mengikuti `minimum_pembelian` |
| Alamat pengiriman | Buku alamat dengan penanda `default`, lengkap dengan titik peta |
| Checkout & pesanan | Nomor pesanan unik, status `Menunggu Pembayaran → Dibayar → Diproses → Dikirim → Selesai` |
| Simulasi pembayaran | Pembayaran sukses / gagal / kedaluwarsa, dengan dana tertahan sampai konfirmasi |
| Konfirmasi penerimaan | Membuka dana untuk pencairan penjual |
| Pembatalan | Dengan alasan pembatalan yang tercatat di pesanan |

### Penjual

| Fitur | Keterangan |
|---|---|
| Verifikasi & lapak | Profil toko, rekening, dan bank untuk pencairan dana |
| Manajemen produk | Tambah, ubah, hapus, galeri gambar, dan stok Minimum pembelian |
| Verifikasi instan | Tombol pintas verifikasi akun untuk keperluan demo |
| Pemrosesan pesanan | Terima pesanan, tolak pesanan (dengan alasan + pengembalian stok), kirim nomor resi |
| Pencairan dana | Pencairan per pesanan maupun sekaligus, dengan riwayat payout |

### Admin

| Fitur | Keterangan |
|---|---|
| Manajemen pengguna | Ubah status akun (aktif/nonaktif) dan verifikasi penjual |
| Pemantauan pesanan | Daftar pesanan lewat tenggat, termasuk yang sudah terlambat |
| Laporan | Rekap pendapatan, transaksi, dan pencairan dana |

## Alur Transaksi

```
Pembeli            Sistem                Penjual            Admin
   │  pilih lokasi     │                   │                  │
   ├──────────────────►│                   │                  │
   │◄──────────────────┤ katalog terdekat │                  │
   │                   │                  │                  │
   │  buat pesanan     │                  │                  │
   ├──────────────────►│ dana ── Ditahan  │                  │
   │                   ├────────────────────────────────────►│ catat transaksi
   │  bayar (simulasi) │                  │                  │
   ├──────────────────►│ status → Dibayar  │                  │
   │                   │                  │                  │
   │                   │◄─────────────────┤ terima / tolak   │
   │                   │                  │                  │
   │                   │◄─────────────────┤ kirim + resi     │
   │  konfirmasi tiba  │                  │                  │
   ├──────────────────►│ dana ── Terkirim │                  │
   │                   ├─────────────────►│ cairkan dana      │
```

**Status dana:** `Ditahan` (escrow) → `Terkirim` (sudah dikonfirmasi pembeli) atau
`Dikembalikan` (pesanan ditolak/batal).

## Teknologi

| Lapisan | Teknologi |
|---|---|
| Backend | PHP 8.3 · Laravel 13 · Laravel Sanctum (Bearer token) |
| Database | SQLite (lokal) · PostgreSQL (production, Supabase) |
| Frontend | React 19 · Vite 8 · React Router · Axios |
| Auth | Sanctum — token disimpan di `localStorage`, dikirim sebagai header `Authorization` |
| Deployment | Vercel (frontend) · Railway (backend) · Supabase (database) |

## Arsitektur

```
┌──────────────────────────────────────────────────────────────┐
│  Browser                                                       │
│  sadaya.vercel.app          React + Vite, SPA statis          │
└───────────────────────────┬──────────────────────────────────┘
                            │ HTTPS + header Authorization
                            ▼
┌──────────────────────────────────────────────────────────────┐
│  sadaya-api.up.railway.app     Laravel 13 REST API           │
│  • Sanctum (validasi token)   • rate limiter                │
│  • guard role (pembeli/penjual/admin)                        │
└───────────────────────────┬──────────────────────────────────┘
                            │ PDO + TLS
                            ▼
┌──────────────────────────────────────────────────────────────┐
│  Supabase PostgreSQL         db.<ref>.supabase.co:5432      │
│  500 MB • hanya diakses dari backend, tidak pernah dari UI  │
└──────────────────────────────────────────────────────────────┘
```

**Frontend tidak pernah menyentuh database.** Browser hanya bicara dengan Laravel API;
password database dan `APP_KEY` hanya ada di environment server. Satu-satunya nilai yang
tidak rahasia dan masuk ke bundle browser adalah `VITE_API_URL`.

## Struktur Repository

```
.
├── backend/                  Laravel 13 REST API
│   ├── app/
│   │   ├── Http/Controllers/Api/   Auth, Product, Order, Payment, Address, Admin
│   │   ├── Models/                 Order, Payment, Product, PayoutRecord, User, UserAddress
│   │   └── Providers/              AppServiceProvider (rate limiter)
│   ├── config/                    features.php (feature flag), cors.php
│   ├── database/
│   │   ├── migrations/             11 migration
│   │   └── seeders/                12 akun demo + 22 produk
│   ├── routes/api.php              37 endpoint
│   ├── Procfile                    Railway
│   └── .env.example
├── frontend/                 React + Vite SPA
│   ├── src/
│   │   ├── components/             AuthModal, PaymentModal, Navbar, LocationModal, ...
│   │   ├── pages/                  Landing, Catalog, BuyerOrders, SellerDashboard, AdminDashboard, Profile
│   │   ├── data/                   indonesiaRegions.js (kecamatan se-Indonesia)
│   │   └── api.js                  Axios instance + interceptor token
│   ├── vercel.json
│   └── .env.example
└── DEPLOYMENT.md              Panduan deploy gratis Supabase → Railway → Vercel
```

## Menjalankan di Lokal

**Prasyarat:** PHP 8.3+ (ekstensi `pdo_sqlite` atau `pdo_pgsql`), Composer, Node.js 20+.

### 1. Backend

```bash
cd backend
composer install
cp .env.example .env          # Windows: copy .env.example .env
php artisan key:generate
php artisan migrate --seed    # 12 akun demo + 22 produk
php artisan serve             # http://127.0.0.1:8000
```

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env          # VITE_API_URL=http://localhost:8000/api
npm run dev                   # http://localhost:5173
```

### 3. Akses

Buka `http://localhost:5173`. CORS untuk development sudah terbuka (`CORS_ALLOWED_ORIGINS=*`).

## Akun Demo

Semua akun hasil seeder memakai password **`password`**.

| Peran | Email | Catatan |
|---|---|---|
| Admin | `admin@sadaya.id` | Kelola pengguna, laporan, pesanan |
| Pembeli | `pembeli@sadaya.id` | sudah punya alamat & pesanan |
| Penjual | `tani_makmur@sadaya.id` | lapak + produk + pesanan masuk |
| Penjual | `penjual_baru@sadaya.id` | akun tanpa verifikasi, untuk uji alur |

Seeder juga membuat 9 mitra tani/UMKM lain di berbagai wilayah Indonesia.

> **Penting:** sebelum aplikasi dipublikasikan, ganti password admin di server —
> password seed terlihat oleh siapa pun yang membaca repository ini.
> Perintahnya ada di [DEPLOYMENT.md](DEPLOYMENT.md#tahap-3--isi-database-di-supabase).

## Model Data

```
users ──┬──< user_addresses        (buku alamat, satu alamat default)
        ├──< products               (penjual_id)
        ├──< orders  ──< payments   (pesanan + riwayat pembayaran)
        └──< personal_access_tokens (token Sanctum)

orders ──< payout_records           (riwayat pencairan dana penjual)
```

| Tabel | Isi |
|---|---|
| `users` | Profil, peran (`pembeli`/`penjual`/`admin`), status akun & verifikasi, info toko & rekening |
| `user_addresses` | Label alamat, kota/kabupaten, kecamatan, kode pos, titik lat-long |
| `products` | Nama, kategori, harga, stok, minimum pembelian, foto & galeri, status aktif |
| `orders` | Nomor pesanan, kuantitas, harga satuan, total, status pesanan, resi, kurir, alasan batal |
| `payments` | Nomor transaksi, metode, jumlah, status pembayaran, status dana escrow, instruksi |
| `payout_records` | Pencairan dana penjual beserta nominal dan status |

## Ringkasan API

Base URL: `/api` · 37 endpoint · autentikasi memakai header `Authorization: Bearer <token>`.

| Prefix | Akses | Contoh |
|---|---|---|
| `/register`, `/login`, `/auth/social` | publik | `POST /api/login` |
| `/features` | publik | `GET /api/features` — status fitur yang aktif |
| `/products`, `/products/{id}` | publik | `GET /api/products` |
| `/user`, `/user/profile`, `/user/addresses` | login | `PUT /api/user/profile` |
| `/seller/products`, `/seller/orders`, `/seller/payouts` | penjual | `POST /api/seller/orders/{id}/reject` |
| `/orders`, `/buyer/orders`, `/orders/{id}/pay` | pembeli | `POST /api/orders/{id}/confirm-received` |
| `/admin/users`, `/admin/reports`, `/admin/overdue-orders` | admin | `GET /api/admin/reports` |

Endpoint `auth/social` adalah **simulasi** (client mengirim email tanpa verifikasi token
provider) dan sengaja dimatikan di production — lihat [Keamanan](#keamanan).

## Keamanan

| Proteksi | Implementasi |
|---|---|
| Password | Disimpan dengan `Hash::make` (bcrypt), bukan teks biasa |
| Brute force login | Rate limiter 5 percobaan/menit, dikunci per **email + IP** ([AppServiceProvider.php](backend/app/Providers/AppServiceProvider.php)) |
| Spam registrasi | 3 permintaan/menit per IP |
| Beban API | `throttleApi()` — 60 request/menit untuk seluruh `/api/*` |
| Impersonasi | Endpoint `auth/social` mati di production lewat flag `SOCIAL_AUTH_ENABLED` |
| Otorisasi | Guard peran + cek kepemilikan data di tiap controller (tidak ada IDOR) |
| CORS | Dikendalikan `CORS_ALLOWED_ORIGINS`; production dibatasi ke domain frontend |
| Rahasia | `.env` di-ignore, hanya `.env.example` yang masuk Git; tidak ada key/API yang di-hardcode |
| Error produksi | `APP_DEBUG=false` — halaman error tidak membocorkan stack trace maupun isi `.env` |

Response rate limiter bernada 429 dengan pesan JSON yang jelas, dan token Sanctum pada
aplikasi ini tidak memiliki masa kedaluwarsa (`expiration => null`).

## Deployment

Seluruh stack bisa dijalankan gratis. Panduan lengkap — dari membuat project Supabase
hingga verifying URL yang hidup — ada di **[DEPLOYMENT.md](DEPLOYMENT.md)**, termasuk:

- Koneksi Supabase (mode Session, port 5432) dan migrasi schema
- Variabel environment Railway yang wajib diisi
- Deploy Vercel untuk frontend
- Checklist verifikasi keamanan 9 poin
- Penanganan project Supabase yang di-pause otomatis setelah 7 hari idle

---

## Tim & Acknowledgment

Sadaya dikembangkan sebagai tugas mata kuliah **Perancangan dan Pemodelan Perangkat
Lunak (PPPL)**, Program Studi Rekayasa Perangkat Lunak, Kampus UPI di Cibiru,
Universitas Pendidikan Indonesia (2026), mengikuti Software Requirements Specification
(SRS) Kelompok 4.

Seluruh alur transaksi, formula radius Haversine, penahanan dana escrow, dan simulasi
multi-aktor diturunkan dari batasan dokumen SRS.

### Anggota Tim (Kelompok 4)

- Azka Athallah Asadul Usud
- Najwa Aidatul Karomah
- Firzah Ghania Fairuza
- Aurel Arta Ghani

## Lisensi

Kode dalam repository ini dibuat untuk keperluan akademik. Silakan digunakan dan
bmodifikasi sesuai kebutuhan, dengan menyertakan atribusi.

---

<div align="center">
<sub>Sadaya — Marketplace MOU Pangan lokal · Dibangun dengan Laravel 13 & React 19</sub>
</div>
