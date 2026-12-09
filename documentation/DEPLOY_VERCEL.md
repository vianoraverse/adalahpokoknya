# Deploy ke Vercel

Website versi online jalan di **Vercel** (server) dengan basis data **Neon** (PostgreSQL). Keduanya gratis.

## Sebelum mulai

- Akun Neon dipegang Pida. Minta **alamat basis data (connection string)** lewat chat pribadi, bentuknya:
  `postgresql://neondb_owner:PASSWORD@ep-....neon.tech/neondb?sslmode=require&channel_binding=require`
- **Jangan pernah** taruh alamat atau password asli di file yang ikut ke GitHub, termasuk `.env.example`.
  Repo ini publik. Tempatnya cuma di `.env` (tidak ikut ke GitHub) atau di pengaturan Vercel.

## Langkah

1. Buka [vercel.com](https://vercel.com), daftar dengan **Continue with GitHub** pakai akun pemilik repo.
2. Klik **Add New… > Project**, pilih repo `adalahpokoknya`, klik **Import**.
3. Framework terdeteksi sebagai **Express**. Build command dan output directory dibiarkan kosong.
4. Buka **Environment Variables**, isi:

   | Nama | Isi |
   | --- | --- |
   | `DATABASE_URL` | alamat Neon dari Pida |
   | `JWT_SECRET` | teks acak panjang (minimal 32 karakter), bebas asal tidak ditebak |
   | `ADMIN_EMAIL` | email akun admin, misalnya `admin@yourway.local` |
   | `ADMIN_PASSWORD` | password admin baru, **jangan** `admin12345` |

5. Klik **Deploy**. Setelah selesai, Vercel memberi alamat `https://....vercel.app`.

Server membuat tabel dan data awal sendiri saat pertama kali dibuka. Akun admin hanya dibuat kalau basis data
masih kosong. Kalau basis data Neon sudah pernah dipakai dari laptop dan admin sudah ada, password admin
yang berlaku tetap yang lama; ganti lewat menu **Pengaturan** setelah masuk sebagai admin.

## Setelah deploy

- Setiap `git push` ke `main` otomatis membuat Vercel deploy ulang.
- Kalau ada error, lihat di Vercel: project > **Logs**.
- Data demo (`npm run demo`) tidak ikut dibuat di Vercel. Kalau perlu akun demo di versi online, jalankan
  `npm run demo` sekali di laptop dengan `DATABASE_URL` di `.env` berisi alamat Neon yang sama.
- Mengubah Environment Variables butuh deploy ulang (Deployments > titik tiga > **Redeploy**).
