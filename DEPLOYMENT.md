# Panduan Deployment Sadaya (Gratis)

Arsitektur target:

```
Browser → Vercel (React/Vite, statis) → Railway (Laravel 13 API) → Supabase (PostgreSQL)
```

| Layer | Layanan | Gratis |
|---|---|---|
| Frontend | Vercel | 100 GB bandwidth/bulan |
| Backend | Railway | $5 credit/bulan |
| Database | Supabase | 500 MB DB |
| Auth | Laravel Sanctum (bawaan, tanpa pihak ketiga) | — |

---

## Tahap 0 — Persiapan lokal

### 0.1 Aktifkan ekstensi PostgreSQL di Laragon

Backend kamu memakai SQLite secara lokal, tetapi production memakai PostgreSQL. Extension-nya sudah tersedia di Laragon, cukup diaktifkan:

1. Buka `D:\laragon\bin\php\php-8.3.36-Win32-vs16-x64\php.ini`
2. Hapus tanda `;` pada dua baris:
   ```ini
   extension=pdo_pgsql
   extension=pgsql
   ```
   (Alternatif: menu Laragon → PHP → Version → php.ini)
3. Restart Apache dari panel Laragon.
4. Verifikasi:
   ```bash
   php -m | findstr pgsql
   ```

### 0.2 Pastikan tidak ada secret yang bocor ke Git

```bash
git ls-files | findstr ".env"     # hanya .env.example yang boleh muncul
```

`.env` sudah masuk `.gitignore`. Kalau tidak, **jangan** commit — jalankan `git rm --cached backend/.env`.

---

## Tahap 1 — Push ke GitHub

```bash
git add .
git commit -m "feat: hardening auth, env-aware frontend, deploy config"
git push origin main
```

---

## Tahap 2 — Buat database di Supabase

1. Sign up di <https://supabase.com> → **New project**.
2. Isi:
   - **Name**: `sadaya`
   - **Database password**: buat password kuat, **simpan di password manager** (ini jadi `DB_PASSWORD`, tidak bisa dilihat ulang lewat dashboard)
   - **Region**: **Singapore** (paling dekat dengan Indonesia)
3. Tunggu ±2 menit provisioning.
4. **Settings → Database** → pastikan *Database password* sudah di-set.
5. **Connection → URI** → pilih **Session mode, port 5432**.

   > Jangan pakai Transaction mode (port `6543`). Laravel butuh session yang stabil; mode itu cocok untuk koneksi berumur pendek.

   Catatan connection string:
   ```
   postgresql://postgres.<project-ref>:<password>@aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres
   ```

6. Salin **Host, Port, Database, Username, Password** — ini isi variabel Railway nanti.

> **Row Level Security (RLS)**: tabel yang dibuat oleh migration Laravel **tidak** memakai RLS, dan Laravel terhubung sebagai role `postgres` yang tidak dibatasi RLS. Jadi tidak perlu menyalakan RLS, dan tidak perlu `anon`/`service_role` key sama sekali.

---

## Tahap 3 — Isi database di Supabase

Ubah `backend/.env` (file ini tidak pernah masuk Git):

```env
DB_CONNECTION=pgsql
DB_HOST=aws-0-ap-southeast-1.pooler.supabase.com
DB_PORT=5432
DB_DATABASE=postgres
DB_USERNAME=postgres.<project-ref>
DB_PASSWORD=<password-project>
DB_SSLMODE=require
```

Lalu jalankan:

```bash
cd backend
php artisan config:clear
php artisan migrate --force
php artisan db:seed
```

Cek di Supabase → **Table Editor**, tabel `users`, `products`, `orders` harus terisi.

### ⚠️ WAJIB: ganti password akun seed

Seeder membuat akun admin (`admin@sadaya.id`) dan seluruh akun demo dengan password **`password`**. Di server publik ini berarti siapa pun bisa login sebagai admin.

Setelah seeding, **segera**:

```bash
php artisan tinker --execute="App\Models\User::where('email','admin@sadaya.id')->update(['password'=>bcrypt('PasswordKuatKamu123!')]);"
```

Sisipkan password baru yang kuat. Ulangi untuk akun demo lain bila perlu.

---

## Tahap 4 — Deploy backend ke Railway

1. <https://railway.app> → **New Project** → **Deploy from GitHub** → pilih repo `sadaya`.
2. **Settings → Root Directory**: `backend`
   (frontend ada di repo yang sama, jadi harus ditunjuk eksplisit)
3. **Procfile** sudah dibuat di `backend/Procfile`:
   ```
   web: php artisan serve --host=0.0.0.0 --port=${PORT:-8000}
   ```
4. **Variables** (tab Variables di service) — isi manual:

   | Key | Value |
   |---|---|
   | `APP_NAME` | `Sadaya` |
   | `APP_ENV` | `production` |
   | `APP_DEBUG` | `false` |
   | `APP_KEY` | hasil `php artisan key:generate --show` (JANGAN sama dengan punya lokal) |
   | `APP_URL` | `https://<nama-service>.up.railway.app` |
   | `DB_CONNECTION` | `pgsql` |
   | `DB_HOST` | `aws-0-ap-southeast-1.pooler.supabase.com` |
   | `DB_PORT` | `5432` |
   | `DB_DATABASE` | `postgres` |
   | `DB_USERNAME` | `postgres.<project-ref>` |
   | `DB_PASSWORD` | `<password-project>` |
   | `DB_SSLMODE` | `require` |
   | `SESSION_DRIVER` | `database` |
   | `CACHE_STORE` | `database` |
   | `QUEUE_CONNECTION` | `database` |
   | `CORS_ALLOWED_ORIGINS` | `https://<frontend>.vercel.app` (isi setelah Tahap 5) |
   | `SOCIAL_AUTH_ENABLED` | `false` |

5. Deploy → tunggu sampai **Active**. Backend akan hidup di `https://<nama-service>.up.railway.app`.
6. Tes: buka `https://<nama-service>.up.railway.app/api/products` di browser → harus keluar JSON.
7. Kalau tabel di Supabase masih kosong, jalankan migration dari lokal:
   ```bash
   npm i -g @railway/cli
   railway login
   railway link
   railway run php artisan migrate --force
   railway run php artisan db:seed
   ```

> **APP_DEBUG wajib `false`.** Kalau `true`, halaman error Laravel menampilkan isi `.env` (termasuk password database) ke Visitor mana pun.

---

## Tahap 5 — Deploy frontend ke Vercel

1. <https://vercel.com> → **Add New → Project** → import repo yang sama.
2. **Root Directory**: `frontend`
3. **Framework Preset**: Vite · Build Command `npm run build` · Output `dist`
4. **Environment Variables**:
   ```
   VITE_API_URL=https://<nama-service>.up.railway.app/api
   ```
   > `VITE_API_URL` adalah satu-satunya nilai yang masuk ke bundle browser, dan memang boleh publik. **Jangan pernah** menaruh `DB_PASSWORD`, `APP_KEY`, atau Supabase `service_role` key di variabel `VITE_*` — nilainya akan tertanam di JS dan bisa dibaca siapa pun dari DevTools.
5. Deploy → frontend hidup di `https://<nama>.vercel.app`.
6. Kembali ke Railway → set `CORS_ALLOWED_ORIGINS=https://<nama>.vercel.app` → redeploy.

---

## Tahap 6 — Checklist keamanan (verifikasi manual)

Uji satu per satu di URL publik:

| Uji | Cara | Hasil yang diharapkan |
|---|---|---|
| Login brute force | POST `/api/login` 6× dengan email+sandi salah | Percobaan ke-6 dan seterusnya `429` |
| Rate limit umum | 70 request cepat ke `/api/products` | `429` setelah 60 |
| Login sosial | POST `/api/auth/social` | `403` (dimatikan di production) |
| Tombol social | Buka modal login di browser | Tombol Google/Apple/Facebook **tidak muncul** |
| Register spam | POST `/api/register` 4× | Percobaan ke-4 `429` |
| Debug info | POST `/api/products/999999` | JSON error biasa, **tanpa** stack trace/env |
| CORS | Request dari origin_random | Ditolak (hanya domain frontend kamu yang boleh) |
| Rahasia bocor | Lihat sumber bundle JS di Vercel | Hanya ada `VITE_API_URL`; tidak ada password/`APP_KEY` |
| Izin admin | Login sebagai `pembeli`, panggil `/api/admin/users` | `403` |

---

## Di mana setiap secret berada (ringkasan)

| Secret | Lokasi | Masuk frontend? |
|---|---|---|
| `DB_PASSWORD` (Supabase) | Railway Variables | ❌ |
| `APP_KEY` | Railway Variables | ❌ |
| `SUPABASE_SERVICE_ROLE_KEY` | Railway Variables | ❌ **dilarang keras** |
| `SUPABASE_ANON_KEY` | Railway Variables | ⚠️ boleh, tapi tidak dipakai |
| `VITE_API_URL` | Vercel Env | ✅ memang publik |

---

## Catatan operasional

### Project Supabase di-pause setelah 7 hari idle

Project free Supabase di-pause otomatis kalau 7 hari tanpa aktivitas. Data **tidak hilang**, tapi aplikasi error sampai di-resume manual.

- **Paling gampang**: buka dashboard Supabase 1–2 hari sebelum presentasi.
- **Otomatis**: GitHub Actions yang menyentuh project tiap 3 hari → `.github/workflows/keep-alive.yml`:

  ```yaml
  name: Keep Supabase alive
  on:
    schedule:
      - cron: '0 8 */3 * *'
  jobs:
    ping:
      runs-on: ubuntu-latest
      steps:
        - name: Ping
          run: curl -s -o /dev/null -w "%{http_code}" "${{ secrets.SUPABASE_URL }}/rest/v1/"
  ```

  Simpan `SUPABASE_URL` di **GitHub → Settings → Secrets and variables → Actions** (bukan di file mana pun), lalu aktifkan **Settings → Actions → General → Workflow permissions → Read and write**.

### Update kode

```bash
git push origin main     # Railway & Vercel auto-redeploy
```

Kalau ada perubahan migration:

```bash
railway run php artisan migrate --force
```

### Rollback

Railway: **Deployments → pilih deployment lama → Redeploy**. Vercel: **Deployments → menu → Promote to Production**.

---

## Trade-off yang diketahui

- **`/api/seller/quick-verify`** membuat penjual bisa memverifikasi dirinya sendiri. Ini fitur simulasi untuk demo. Kalau tidak mau ada di production, ubah [ProductController.php](backend/app/Http/Controllers/Api/ProductController.php) `quickVerify()` agar menolak saat `config('app.env') === 'production'`.
- **Login sosial dimatikan di production** karena endpoint-nya tidak memverifikasi token provider (sekarang hanya simulasi kirim email + nama dari client). Kalau mau mengaktifkan OAuth sungguhan, ganti isi `socialAuth()` dengan verifikasi token Google/Apple/Facebook.
