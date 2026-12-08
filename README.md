<div align="center">

<img src="frontend/src/assets/sadaya-logo.png" alt="Logo Sadaya" width="190" style="border-radius: 20px;" />

<h1>🌿 SADAYA — <i>Sadayana aya..!!</i></h1>

<p>
  <strong>Platform Marketplace Pangan Segar Nusantara</strong><br/>
  Menghubungkan rumah tangga &amp; pelaku usaha kuliner langsung dengan petani, peternak, dan nelayan terdekat<br/>
  dengan pencocokan lokasi <b>GPS (Haversine)</b> dan perlindungan dana <b>Rekening Bersama (Escrow)</b>.
</p>

<p>
  <a href="https://sadaya-keren.vercel.app">
    <img src="https://img.shields.io/badge/🌐%20Live%20Website-sadaya--keren.vercel.app-163300?style=for-the-badge&labelColor=9FE870&color=163300" alt="Live Website" />
  </a>
  <img src="https://img.shields.io/badge/Status-Production%20Live-008026?style=for-the-badge" alt="Status" />
</p>

<p>
  <img src="https://img.shields.io/badge/Laravel-13-FF2D20?style=flat-square&logo=laravel&logoColor=white" alt="Laravel 13" />
  <img src="https://img.shields.io/badge/PHP-8.3-777BB4?style=flat-square&logo=php&logoColor=white" alt="PHP 8.3" />
  <img src="https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Supabase-PostgreSQL%20%26%20Storage-3ECF8E?style=flat-square&logo=supabase&logoColor=white" alt="Supabase" />
  <img src="https://img.shields.io/badge/Railway-API%20Host-0B0D0E?style=flat-square&logo=railway&logoColor=white" alt="Railway" />
  <img src="https://img.shields.io/badge/Vercel-Frontend-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel" />
</p>

<p>
  <a href="#-mengapa-sadaya">✨ Keunggulan</a> •
  <a href="#-fitur-lengkap">🧩 Fitur</a> •
  <a href="#-alur-transaksi--escrow">🔄 Alur Escrow</a> •
  <a href="#-arsitektur-cloud">🏗️ Arsitektur</a> •
  <a href="#-menjalankan-di-lokal">🚀 Setup Lokal</a> •
  <a href="#-keamanan-sistem">🛡️ Keamanan</a> •
  <a href="#-tim-pengembang">👥 Tim</a>
</p>

</div>

---

## ✨ Mengapa Sadaya?

<table>
  <tr>
    <td width="33%" align="center" valign="top">
      <h3>📍 Lokasi Terdekat (Haversine)</h3>
      <p>Menghitung jarak akurat dari titik GPS / alamat pengguna ke kebun petani dengan filter radius <code>≤ 5 km</code>, <code>≤ 10 km</code>, hingga <code>≤ 25 km</code>.</p>
    </td>
    <td width="33%" align="center" valign="top">
      <h3>🛡️ Rekening Bersama (Escrow)</h3>
      <p>Dana pembeli <b>ditahan aman</b> di sistem dan baru bisa dicairkan penjual setelah barang dikonfirmasi tiba dalam kondisi segar.</p>
    </td>
    <td width="33%" align="center" valign="top">
      <h3>🔄 1 Akun Beli &amp; Jual</h3>
      <p>Pembeli dapat langsung membuka lapak dari halaman <b>Profil</b> tanpa ganti email, dan penjual tetap bisa berbelanja dari mitra tani lain.</p>
    </td>
  </tr>
</table>

> [!NOTE]
> Sadaya dikembangkan sebagai proyek mata kuliah **Perancangan dan Pemodelan Perangkat Lunak (PPPL)** — Program Studi Rekayasa Perangkat Lunak, **Kampus UPI di Cibiru**, Universitas Pendidikan Indonesia (2026), mengacu pada dokumen *Software Requirements Specification (SRS)* Kelompok 4 (`UC-01`–`UC-15` & `FR-01`–`FR-11`).

---

## 🧩 Fitur Lengkap

### 🛒 Pembeli & Pengunjung
- 🔍 **Katalog Pintar**: Pencarian komoditas, filter kategori, filter radius Haversine, **pengurutan** (*Terdekat, Harga Termurah, Harga Termahal, Terbaru*), serta **pagination**.
- 📍 **Buku Alamat & GPS**: Multi-alamat (`Rumah`, `Kantor`, dll.), alamat utama (*default*), deteksi koordinat GPS, dan referensi kecamatan seluruh Indonesia.
- 🔐 **Autentikasi Lengkap**: Registrasi, login Bearer Token (Sanctum), pesan validasi **100% Bahasa Indonesia**, serta fitur **Lupa Kata Sandi** 2 langkah (kode OTP 6 digit).
- 💳 **Checkout & Escrow**: Validasi batas minimum pembelian grosir/eceran, cek stok otomatis, simulasi QRIS / Virtual Account, pembatalan pesanan, dan konfirmasi penerimaan barang.
- 🏪 **Upgrade ke Penjual**: Tombol **+ Buka Lapak Penjual** langsung dari halaman Profil.
- 📱 **Mobile-Friendly**: Navigasi *hamburger drawer* responsif di layar HP, *smooth scroll*, dan desain modern tanpa elemen terpotong.

### 🌾 Penjual (Mitra Tani & UMKM)
- ✅ **Verifikasi Lapak Terkendali**: Akun penjual baru wajib diverifikasi Admin sebelum dapat menayangkan produk ke katalog publik.
- 🖼️ **Manajemen Produk & Cloud Media**: Tambah/ubah/hapus produk, *crop* gambar bawaan, dan penyimpanan foto otomatis ke **Supabase Storage** (database hanya menyimpan link URL).
- 📦 **Manajemen Pesanan Masuk**: Proses pesanan, input kurir & nomor resi, atau tolak pesanan disertai alasan (stok otomatis dikembalikan).
- 💰 **Pencairan Dana (*Payout*)**: Tarik dana per transaksi atau sekaligus ke rekening bank terdaftar lengkap dengan riwayat pencairan.

### 👑 Administrator
- 👥 **Kontrol Pengguna**: Verifikasi/tolak pendaftaran penjual, blokir/aktifkan akun *(pemblokiran otomatis mencabut seluruh sesi token aktif)*, dan hapus akun.
- 📊 **Analitik & Monitoring**: Pemantauan pesanan lewat tenggat waktu, rekap transaksi, total perputaran dana, dan log pencairan dana penjual.

---

## 🔄 Alur Transaksi & Escrow

```mermaid
sequenceDiagram
    autonumber
    actor P as 🛒 Pembeli
    participant S as 🌿 Sistem Sadaya (Escrow)
    actor J as 🌾 Penjual
    actor A as 👑 Admin

    P->>S: Pilih lokasi GPS & cari produk terdekat
    S-->>P: Tampilkan katalog berdasarkan radius Haversine
    P->>S: Buat pesanan (validasi min. beli & stok)
    S-->>P: Status: Menunggu Pembayaran (stok dikunci)
    P->>S: Bayar via Simulasi QRIS / VA
    S-->>J: Notifikasi pesanan masuk (Status: Dibayar, Dana: Ditahan)
    S-->>A: Catat transaksi pada laporan platform
    J->>S: Terima & proses pesanan → Input kurir & resi
    S-->>P: Status: Dikirim (beserta nomor resi)
    P->>S: Klik "Konfirmasi Pesanan Diterima"
    S-->>J: Status: Selesai (Dana Escrow dibuka → Siap Cair)
    J->>S: Ajukan pencairan dana ke rekening bank
    S-->>J: Dana Terkirim & tercatat di riwayat payout
```

---

## 🏗️ Arsitektur Cloud

```mermaid
flowchart LR
    subgraph Client["📱 Client (Desktop & Mobile)"]
        B["Browser / HP<br/>sadaya-keren.vercel.app"]
    end

    subgraph Frontend["▲ Vercel"]
        V["React 19 + Vite 8 SPA<br/>(Statis & CDN Global)"]
    end

    subgraph Backend["🚂 Railway"]
        R["Laravel 13 REST API<br/>Sanctum • RBAC • Rate Limiter"]
    end

    subgraph CloudData["⚡ Supabase"]
        DB[("PostgreSQL 16<br/>Data Transaksi & User")]
        ST[("Supabase Storage<br/>Bucket sadaya-media")]
    end

    B -->|HTTPS| V
    B -->|REST API + Bearer Token| R
    R -->|PDO + TLS :5432| DB
    R -->|Upload Gambar → URL| ST
    ST -->|Public Image URL| B
```

> [!IMPORTANT]
> **Keamanan Arsitektur:** Frontend tidak pernah terhubung langsung ke database. Seluruh kredensial (`DB_PASSWORD`, `APP_KEY`, `SUPABASE_SERVICE_ROLE_KEY`) hanya tersimpan di environment server Railway.

---

## 🗄️ Model Data

<details>
<summary><b>Klik untuk melihat Entity Relationship Diagram (ERD) Database Sadaya</b></summary>

```mermaid
erDiagram
    USERS ||--o{ USER_ADDRESSES : memiliki
    USERS ||--o{ PRODUCTS : menjual
    USERS ||--o{ ORDERS : memesan
    PRODUCTS ||--o{ ORDERS : dipesan_dalam
    ORDERS ||--|| PAYMENTS : memiliki
    ORDERS ||--o| PAYOUT_RECORDS : dicairkan_pada

    USERS {
        int id PK
        string name
        string email UK
        string role
        string status_akun
        string status_verifikasi
        string nama_toko
    }
    USER_ADDRESSES {
        int id PK
        int user_id FK
        string label
        string kota_kabupaten
        string kecamatan
        boolean is_default
    }
    PRODUCTS {
        int id PK
        int penjual_id FK
        string nama_produk
        string kategori
        decimal harga
        int stok
        int minimum_pembelian
        string foto
    }
    ORDERS {
        int id PK
        string nomor_pesanan UK
        int pembeli_id FK
        int penjual_id FK
        int produk_id FK
        int kuantitas
        decimal total_bayar
        string status_pesanan
    }
    PAYMENTS {
        int id PK
        int pesanan_id FK
        string metode_pembayaran
        string status_pembayaran
        string status_dana
    }
    PAYOUT_RECORDS {
        int id PK
        int pesanan_id FK
        decimal nominal
        string status
    }
```

</details>

---

## 📁 Struktur Repository & API

<details>
<summary><b>📂 Lihat Struktur Folder Proyek</b></summary>

```text
Sadaya/
├── backend/                          # Laravel 13 REST API
│   ├── app/
│   │   ├── Http/Controllers/Api/     # Auth, Product, Order, Payment, Address, Admin
│   │   ├── Models/                   # User, UserAddress, Product, Order, Payment, PayoutRecord
│   │   ├── Providers/                # AppServiceProvider (Rate Limiter)
│   │   └── Services/                 # SupabaseStorageService (Upload Foto → URL)
│   ├── config/                       # app.php (locale id), cors.php, features.php, services.php
│   ├── database/
│   │   ├── migrations/               # Skema database relasional
│   │   └── seeders/                  # Akun demo + 22 produk pangan Nusantara
│   ├── lang/id/validation.php        # Pesan validasi Bahasa Indonesia
│   ├── routes/api.php                # 39 endpoint REST API
│   ├── Procfile                      # Start command Railway
│   └── .env.example
├── frontend/                         # React 19 + Vite 8 SPA
│   ├── public/favicon.png            # Favicon logo Sadaya
│   ├── src/
│   │   ├── assets/                   # Logo resmi Sadaya
│   │   ├── components/               # Navbar, AuthModal, ProductDetailModal, PaymentModal, LocationModal
│   │   ├── pages/                    # Landing, Catalog, BuyerOrders, SellerDashboard, AdminDashboard, Profile
│   │   ├── data/indonesiaRegions.js  # Referensi kota/kabupaten & kecamatan se-Indonesia
│   │   ├── api.js                    # Axios instance + interceptor Bearer Token
│   │   └── index.css                 # Design system, custom scrollbar, & responsive mobile CSS
│   ├── vercel.json                   # SPA rewrite rule untuk Vercel
│   └── .env.example
└── README.md
```

</details>

<details>
<summary><b>🔌 Lihat Ringkasan Endpoint REST API (<code>/api</code>)</b></summary>

| Prefix Endpoint | Hak Akses | Contoh Penggunaan |
|---|---|---|
| `/register`, `/login`, `/forgot-password`, `/reset-password` | Publik | `POST /api/login`, `POST /api/forgot-password` |
| `/features` | Publik | `GET /api/features` |
| `/products`, `/products/{id}` | Publik | `GET /api/products?sort=termurah&per_page=12` |
| `/user`, `/user/profile`, `/user/upgrade-seller`, `/user/addresses` | Login | `POST /api/user/upgrade-seller` |
| `/buyer/orders`, `/orders`, `/orders/{id}/pay`, `/orders/{id}/confirm-received` | Pembeli / Penjual | `POST /api/orders` |
| `/seller/products`, `/seller/orders`, `/seller/payouts` | Penjual | `POST /api/seller/orders/{id}/reject` |
| `/admin/users`, `/admin/overdue-orders`, `/admin/reports`, `/admin/payouts` | Admin | `POST /api/admin/users/{id}/action` |

</details>

---

## 🚀 Menjalankan di Lokal

> [!TIP]
> **Prasyarat:** PHP `8.3+` (ekstensi `pdo_sqlite` / `pdo_pgsql`), Composer, dan Node.js `20+`.

<details>
<summary><b>1️⃣ Setup Backend (Laravel 13)</b></summary>

```bash
cd backend
composer install
copy .env.example .env        # macOS/Linux: cp .env.example .env
php artisan key:generate
php artisan migrate --seed    # Mengisi akun demo + 22 produk awal
php artisan serve             # http://127.0.0.1:8000
```

</details>

<details>
<summary><b>2️⃣ Setup Frontend (React 19 + Vite)</b></summary>

```bash
cd frontend
npm install
copy .env.example .env        # VITE_API_URL=http://localhost:8000/api
npm run dev                   # http://localhost:5173
```

</details>

<details>
<summary><b>🔑 Akun Demo Seeder Lokal (Password: <code>password</code>)</b></summary>

| Peran | Email | Keterangan |
|---|---|---|
| 👑 **Admin** | `admin@sadaya.id` | Kelola pengguna, verifikasi penjual, laporan & payout *(password production telah diganti)* |
| 🛒 **Pembeli** | `pembeli@sadaya.id` | Akun pembeli dengan alamat tersimpan & riwayat pesanan |
| 🌾 **Penjual** | `tani_makmur@sadaya.id` | Lapak terverifikasi dengan produk & pesanan masuk |
| ⏳ **Penjual Baru** | `penjual_baru@sadaya.id` | Akun penjual berstatus `Menunggu` verifikasi |

</details>

---

## 🛡️ Keamanan Sistem

| Lapisan Proteksi | Implementasi | Status |
|---|---|:-:|
| **CORS Strict Origin** | Hanya mengizinkan origin frontend resmi (`https://sadaya-keren.vercel.app`) | ✅ Aktif |
| **Rate Limiting** | Pembatasan request pada `/api/login`, `/api/register`, `/api/forgot-password`, & API umum | ✅ Aktif |
| **RBAC & Proteksi Sesi** | Guard peran (`pembeli` / `penjual` / `admin`) + pencabutan token instan saat logout, reset sandi, atau blokir | ✅ Aktif |
| **Validasi Bisnis** | Cegah beli produk sendiri, validasi min. beli & stok *lock-for-update*, blokir tambah produk sebelum verifikasi | ✅ Aktif |
| **Production Hardening** | `APP_DEBUG=false`, login sosial *mock* nonaktif, dan seluruh rahasia tersimpan di server | ✅ Aktif |

---

## 👥 Tim Pengembang

Proyek ini disusun oleh **Kelompok 4 — Rekayasa Perangkat Lunak, Kampus UPI di Cibiru (2026)**:

<table>
  <tr>
    <td align="center" width="25%">
      <b>👨‍💻 Azka Athallah Asadul Usud</b><br/>
      <sub>Kelompok 4 • RPL UPI Cibiru</sub>
    </td>
    <td align="center" width="25%">
      <b>👩‍💻 Najwa Aidatul Karomah</b><br/>
      <sub>Kelompok 4 • RPL UPI Cibiru</sub>
    </td>
    <td align="center" width="25%">
      <b>👩‍💻 Firzah Ghania Fairuza</b><br/>
      <sub>Kelompok 4 • RPL UPI Cibiru</sub>
    </td>
    <td align="center" width="25%">
      <b>👩‍💻 Aurel Arta Ghani</b><br/>
      <sub>Kelompok 4 • RPL UPI Cibiru</sub>
    </td>
  </tr>
</table>

---

<div align="center">

**📄 Lisensi Akademik** — Kode ini dibuat untuk keperluan tugas mata kuliah PPPL dan bebas dikembangkan lebih lanjut dengan menyertakan atribusi.

<br/>

<sub>🌿 <strong>SADAYA</strong> — <i>Sadayana aya..!!</i> · Dibangun dengan ❤️ menggunakan Laravel 13, React 19, Supabase, Railway &amp; Vercel</sub>

</div>
