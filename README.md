<div align="center">

<img src="frontend/src/assets/sadaya-logo.png" alt="Logo Sadaya — Sadayana aya..!!" width="180" />

# SADAYA
### *Sadayana aya..!! — Marketplace Pangan Segar Nusantara*

Menghubungkan rumah tangga dan pelaku usaha kuliner langsung dengan petani, peternak, serta nelayan lokal terdekat melalui pencocokan lokasi GPS (**Haversine**) dan perlindungan pembayaran **rekening bersama (Escrow)**.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-sadaya--keren.vercel.app-163300?style=for-the-badge&logo=vercel&logoColor=9FE870)](https://sadaya-keren.vercel.app)
[![Laravel 13](https://img.shields.io/badge/Laravel-13-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)](https://laravel.com)
[![React 19](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev)
[![PostgreSQL](https://img.shields.io/badge/Supabase-PostgreSQL%20%26%20Storage-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com)
[![Railway](https://img.shields.io/badge/Railway-Backend%20API-0B0D0E?style=for-the-badge&logo=railway&logoColor=white)](https://railway.app)

Tugas Mata Kuliah **Perancangan dan Pemodelan Perangkat Lunak (PPPL)**  
Program Studi Rekayasa Perangkat Lunak · Kampus UPI di Cibiru · Universitas Pendidikan Indonesia · 2026

</div>

---

## Daftar Isi

- [Tentang Sadaya](#tentang-sadaya)
- [Fitur Utama](#fitur-utama)
- [Alur Transaksi & Escrow](#alur-transaksi--escrow)
- [Teknologi & Arsitektur](#teknologi--arsitektur)
- [Struktur Repository](#struktur-repository)
- [Menjalankan di Lokal](#menjalankan-di-lokal)
- [Akun Demo](#akun-demo)
- [Model Data](#model-data)
- [Ringkasan API](#ringkasan-api)
- [Keamanan](#keamanan)
- [Tim & Acknowledgment](#tim--acknowledgment)

---

## Tentang Sadaya

**Sadaya** adalah platform *marketplace* pangan lokal yang menempatkan **produsen pangan** (petani, peternak, nelayan, dan UMKM) sebagai mitra aktif. Tiga pilar utama yang membedakan Sadaya:

1. **Pencocokan Lokasi Terdekat (Haversine)**  
   Katalog menghitung jarak otomatis dari koordinat GPS/alamat pengiriman pengguna ke lokasi lapak petani, dilengkapi filter radius (`≤ 5 km`, `≤ 10 km`, `≤ 25 km`), kategori, pencarian kata kunci, pengurutan (*Terdekat, Termurah, Termahal, Terbaru*), serta *pagination*.
2. **Perlindungan Dana Rekening Bersama (Escrow)**  
   Pembayaran pembeli **ditahan** oleh sistem hingga pembeli menekan **Konfirmasi Pesanan Diterima**. Pembeli aman dari barang tidak dikirim, dan penjual aman dari gagal bayar.
3. **Satu Akun untuk Belanja & Berjualan (*Dual Capability*)**  
   Pembeli dapat langsung membuka lapak jualan melalui menu **Buka Lapak Penjual** di halaman Profil tanpa perlu membuat email baru, dan akun penjual tetap dapat berbelanja bahan pangan dari lapak produsen lain.

Sistem ini dikembangkan mengikuti **Software Requirements Specification (SRS) Kelompok 4 (2026)** dengan cakupan 15 *use case* (`UC-01` – `UC-15`) dan 11 *functional requirement* (`FR-01` – `FR-11`).

---

## Fitur Utama

### Pembeli & Umum
| Fitur | Keterangan |
|---|---|
| **Autentikasi & Reset Sandi** | Registrasi, login (Laravel Sanctum Bearer Token), validasi 100% Bahasa Indonesia, dan alur **Lupa Kata Sandi** 2 langkah (kode verifikasi 6 digit) |
| **Katalog Berbasis Lokasi** | Pencarian komoditas, filter kategori, radius jarak Haversine, pengurutan (*Terdekat / Termurah / Termahal / Terbaru*), dan *pagination* |
| **Buku Alamat & GPS** | Manajemen multi-alamat (`Rumah`, `Kantor`, dll.), alamat utama (*default*), deteksi GPS, dan data kecamatan seluruh Indonesia |
| **Checkout & Validasi Stok** | Validasi otomatis batas minimum pembelian grosir/eceran dan ketersediaan stok *real-time* |
| **Simulasi Pembayaran & Escrow** | Pembayaran QRIS / Virtual Account dengan status dana `Ditahan → Terkirim` atau `Dikembalikan` saat batal/ditolak |
| **Buka Lapak dari Profil** | Pembeli dapat meningkatkan akunnya menjadi penjual langsung menggunakan email yang sama |
| **Responsif Desktop & Mobile** | Navigasi *hamburger drawer* di layar HP, modal tanpa scrollbar mengganggu, *smooth scroll*, dan tampilan adaptif di berbagai ukuran layar |

### Penjual (Mitra Tani & UMKM)
| Fitur | Keterangan |
|---|---|
| **Verifikasi Lapak** | Akun penjual baru wajib melalui verifikasi Admin sebelum dapat menayangkan produk di katalog |
| **Manajemen Produk & Galeri** | Tambah, ubah, hapus produk, *crop* gambar, serta penyimpanan foto otomatis ke **Supabase Storage** (database hanya menyimpan URL) |
| **Pemrosesan Pesanan** | Terima & proses pesanan, tolak pesanan disertai alasan (stok kembali otomatis), dan input kurir + nomor resi pengiriman |
| **Pencairan Dana (*Payout*)** | Pencairan dana per transaksi atau sekaligus ke rekening bank terdaftar, lengkap dengan riwayat pencairan |
| **Tetap Bisa Berbelanja** | Penjual dapat berbelanja ke lapak lain dan memantau pembelian melalui menu **Pesanan Saya** |

### Admin
| Fitur | Keterangan |
|---|---|
| **Manajemen Pengguna** | Verifikasi/tolak pendaftaran penjual baru, blokir/aktifkan akun (blokir otomatis mencabut sesi token aktif), dan hapus pengguna |
| **Pemantauan Pesanan** | Memantau pesanan yang melewati tenggat waktu pemrosesan/pembayaran |
| **Laporan & Analitik** | Ringkasan total pengguna, transaksi, perputaran dana, serta log pencairan dana penjual |

---

## Alur Transaksi & Escrow

```text
Pembeli            Sistem (Escrow)          Penjual            Admin
   │  pilih lokasi        │                    │                 │
   ├─────────────────────►│                    │                 │
   │◄─────────────────────┤ katalog terdekat   │                 │
   │                      │                    │                 │
   │  buat pesanan        │                    │                 │
   ├─────────────────────►│ stok dikurangi     │                 │
   │  bayar (simulasi)    │ dana ── Ditahan    │                 │
   ├─────────────────────►│ status → Dibayar   ├────────────────►│ catat transaksi
   │                      │                    │                 │
   │                      │◄───────────────────┤ terima / tolak  │
   │                      │◄───────────────────┤ kirim + resi    │
   │  konfirmasi tiba     │                    │                 │
   ├─────────────────────►│ status → Selesai   │                 │
   │                      │ dana ── Siap Cair ─► cairkan dana    │
```

**Siklus Status Dana:** `Ditahan` (Escrow) → `Terkirim` (setelah konfirmasi pembeli & pencairan penjual) atau `Dikembalikan` (pesanan dibatalkan/ditolak).

---

## Teknologi & Arsitektur

| Lapisan | Teknologi |
|---|---|
| **Frontend** | React 19 · Vite 8 · React Router · Axios · Custom Responsive CSS |
| **Backend** | PHP 8.3 · Laravel 13 · Laravel Sanctum (Bearer Token) |
| **Database** | SQLite (lokal) · PostgreSQL via **Supabase** (production) |
| **Media Storage** | **Supabase Storage** (bucket publik `sadaya-media`, simpan URL di DB) |
| **Hosting** | **Vercel** (Frontend SPA) · **Railway** (Backend REST API) |

```text
┌────────────────────────────────────────────────────────────────┐
│  Browser / Mobile                                              │
│  https://sadaya-keren.vercel.app      (React 19 + Vite SPA)    │
└───────────────────────────────┬────────────────────────────────┘
                                │ HTTPS + Bearer Token (CORS ketat)
                                ▼
┌────────────────────────────────────────────────────────────────┐
│  https://sadaya-production.up.railway.app  (Laravel 13 API)    │
│  • Sanctum Auth  • Rate Limiter  • RBAC  • Storage Service     │
└───────────────┬───────────────────────────────┬────────────────┘
                │ PDO + TLS (port 5432)         │ REST API (Service Role)
                ▼                               ▼
┌──────────────────────────────┐  ┌──────────────────────────────┐
│  Supabase PostgreSQL         │  │  Supabase Storage            │
│  Data user, produk, pesanan  │  │  Bucket foto produk & avatar │
└──────────────────────────────┘  └──────────────────────────────┘
```

---

## Struktur Repository

```text
Sadaya/
├── backend/                          # Laravel 13 REST API
│   ├── app/
│   │   ├── Http/Controllers/Api/     # Auth, Product, Order, Payment, Address, Admin
│   │   ├── Models/                   # User, UserAddress, Product, Order, Payment, PayoutRecord
│   │   ├── Providers/                # AppServiceProvider (rate limiter)
│   │   └── Services/                 # SupabaseStorageService (upload media -> URL)
│   ├── config/                       # app.php (locale id), cors.php, features.php, services.php
│   ├── database/
│   │   ├── migrations/               # Skema tabel lengkap
│   │   └── seeders/                  # Akun demo + 22 produk pangan Nusantara
│   ├── lang/id/validation.php        # Pesan validasi Bahasa Indonesia
│   ├── routes/api.php                # 39 endpoint REST API
│   ├── Procfile                      # Konfigurasi start Railway
│   └── .env.example
├── frontend/                         # React 19 + Vite SPA
│   ├── public/favicon.png            # Favicon logo Sadaya
│   ├── src/
│   │   ├── assets/                   # Logo & aset visual Sadaya
│   │   ├── components/               # Navbar, AuthModal, ProductDetailModal, PaymentModal, LocationModal, ...
│   │   ├── pages/                    # Landing, Catalog, BuyerOrders, SellerDashboard, AdminDashboard, Profile
│   │   ├── data/indonesiaRegions.js  # Data kota/kabupaten & kecamatan se-Indonesia
│   │   ├── api.js                    # Axios instance + interceptor Bearer token
│   │   └── index.css                 # Design system, custom scrollbar, & responsive mobile CSS
│   ├── vercel.json                   # SPA rewrite rule untuk Vercel
│   └── .env.example
└── README.md
```

---

## Menjalankan di Lokal

**Prasyarat:** PHP 8.3+ (ekstensi `pdo_sqlite` atau `pdo_pgsql`), Composer, Node.js 20+.

### 1. Backend (Laravel)
```bash
cd backend
composer install
cp .env.example .env          # Windows: copy .env.example .env
php artisan key:generate
php artisan migrate --seed    # Mengisi akun demo + 22 produk awal
php artisan serve             # Berjalan di http://127.0.0.1:8000
```

### 2. Frontend (React + Vite)
```bash
cd frontend
npm install
cp .env.example .env          # VITE_API_URL=http://localhost:8000/api
npm run dev                   # Berjalan di http://localhost:5173
```

Buka `http://localhost:5173` di browser untuk mencoba versi lokal.

---

## Akun Demo

Seluruh akun hasil *seeder* lokal menggunakan kata sandi default **`password`** *(khusus server production, kata sandi admin telah diganti untuk keamanan)*:

| Peran | Email | Catatan |
|---|---|---|
| **Admin** | `admin@sadaya.id` | Kelola pengguna, verifikasi penjual, laporan, pencairan dana |
| **Pembeli** | `pembeli@sadaya.id` | Akun pembeli dengan alamat & riwayat pesanan |
| **Penjual** | `tani_makmur@sadaya.id` | Lapak terverifikasi dengan produk & pesanan masuk |
| **Penjual** | `penjual_baru@sadaya.id` | Akun penjual berstatus `Menunggu` verifikasi |

---

## Model Data

```text
users ──┬──< user_addresses        (buku alamat tersimpan, 1 alamat default)
        ├──< products              (penjual_id, URL foto & galeri)
        ├──< orders ──< payments   (pesanan & status dana escrow)
        └──< personal_access_tokens (token autentikasi Sanctum)

orders ──< payout_records          (riwayat pencairan dana penjual)
```

---

## Ringkasan API

Base URL: `/api` · Autentikasi: `Authorization: Bearer <token>`

| Prefix | Akses | Contoh Endpoint |
|---|---|---|
| `/register`, `/login`, `/forgot-password`, `/reset-password` | Publik | `POST /api/login`, `POST /api/forgot-password` |
| `/features` | Publik | `GET /api/features` |
| `/products`, `/products/{id}` | Publik | `GET /api/products?sort=termurah&per_page=12` |
| `/user`, `/user/profile`, `/user/upgrade-seller`, `/user/addresses` | Login | `POST /api/user/upgrade-seller` |
| `/buyer/orders`, `/orders`, `/orders/{id}/pay`, `/orders/{id}/confirm-received` | Pembeli / Penjual | `POST /api/orders` |
| `/seller/products`, `/seller/orders`, `/seller/payouts` | Penjual | `POST /api/seller/orders/{id}/reject` |
| `/admin/users`, `/admin/overdue-orders`, `/admin/reports`, `/admin/payouts` | Admin | `POST /api/admin/users/{id}/action` |

---

## Keamanan

- **CORS Terbatas**: Backend production hanya mengizinkan origin frontend resmi (`https://sadaya-keren.vercel.app`).
- **Rate Limiting**: Pembatasan percobaan pada `/api/login`, `/api/register`, `/api/forgot-password`, dan API umum untuk mencegah *brute-force* & *spam*.
- **Proteksi RBAC & Sesi**: Pemisahan hak akses ketat antar peran (`pembeli`, `penjual`, `admin`), pencabutan token otomatis saat logout/reset sandi/pemblokiran akun oleh admin.
- **Produksi Aman**: `APP_DEBUG=false`, login sosial *mock* dinonaktifkan di production, dan kredensial database/storage disimpan eksklusif di environment server.

---

## Tim & Acknowledgment

Sadaya dikembangkan sebagai tugas mata kuliah **Perancangan dan Pemodelan Perangkat Lunak (PPPL)**, Program Studi Rekayasa Perangkat Lunak, **Kampus UPI di Cibiru**, Universitas Pendidikan Indonesia (2026), mengikuti *Software Requirements Specification (SRS)* Kelompok 4.

Seluruh alur transaksi, formula radius Haversine, penahanan dana escrow, dan simulasi multi-aktor diturunkan dari batasan dokumen SRS.

### Anggota Tim (Kelompok 4)

- **Azka Athallah Asadul Usud**
- **Najwa Aidatul Karomah**
- **Firzah Ghania Fairuza**
- **Aurel Arta Ghani**

---

## Lisensi

Kode dalam repository ini dibuat untuk keperluan akademik. Silakan digunakan dan dimodifikasi sesuai kebutuhan dengan menyertakan atribusi.

<div align="center">
<sub><strong>SADAYA</strong> — Sadayana aya..!! · Dibangun dengan Laravel 13, React 19, Supabase, Railway & Vercel</sub>
</div>
