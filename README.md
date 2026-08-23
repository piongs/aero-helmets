# Aero Helmets — Website UMKM Helm

Website katalog & toko online untuk UMKM helm, dibangun ulang dari nol dengan tampilan baru yang lebih rapi dan halus (smooth). Sudah termasuk panel admin lengkap untuk mengelola produk, kategori, pesanan, pesan masuk, FAQ, dan pengaturan situs — tanpa perlu sentuh kode.

## Teknologi

- **React** (via **Next.js 14** — App Router)
- **JavaScript** murni (bukan TypeScript)
- **SQLite** sebagai database, lewat `@libsql/client` (library resmi yang kompatibel penuh dengan SQLite)
- **Tailwind CSS** untuk styling, **Framer Motion** untuk animasi halus
- Desain khas "technical blueprint" (biru cobalt + navy + aksen amber) — bukan template AI generik

## ⚠️ Penting soal SQLite + Vercel (baca ini dulu)

Vercel menjalankan aplikasi di **serverless function** yang filesystem-nya **read-only dan sementara**. Artinya kalau database SQLite disimpan sebagai file biasa di server, **setiap perubahan lewat admin panel (tambah produk, pesanan masuk, dll) akan hilang** setiap kali ada deploy baru atau bahkan di request yang berbeda.

Solusinya: pakai **Turso** — database yang mesinnya **SQLite asli**, SQL-nya 100% sama, tapi diakses lewat jaringan sehingga datanya tetap tersimpan permanen meski di-deploy ke Vercel. Turso punya **free tier yang sangat cukup** untuk UMKM (500 database, jutaan baris baca/tulis per bulan, gratis).

Kalau kamu **tidak** mengatur Turso, situs tetap akan jalan (pakai file SQLite lokal sementara) — cocok untuk development di komputer sendiri, tapi **jangan dipakai untuk production** karena data admin akan hilang-hilang.

## Menjalankan di Komputer Sendiri (Development)

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`. Database SQLite lokal (`aero.db`) akan otomatis dibuat dan diisi data contoh saat pertama kali dijalankan — tidak perlu setup apa-apa untuk coba-coba di lokal.

**Login admin default:**
- URL: `http://localhost:3000/admin/login`
- Username: `admin`
- Password: `admin123`

**Segera ganti password ini** lewat menu **Pengaturan → Akun Admin** setelah login pertama kali.

## Deploy Gratis ke Vercel (Langkah Lengkap)

### 1. Siapkan database Turso (2 menit, gratis)

```bash
# Install Turso CLI
curl -sSfL https://get.tur.so/install.sh | bash

# Login / daftar (buka browser)
turso auth login

# Buat database
turso db create aero-helmets

# Ambil URL database
turso db show aero-helmets --url

# Buat token akses
turso db tokens create aero-helmets
```

Simpan hasil dari 2 perintah terakhir — itu yang akan dipakai di Vercel.

Tidak mau pakai terminal? Bisa juga daftar & buat database lewat dashboard di [turso.tech](https://turso.tech).

### 2. Upload proyek ke GitHub

Buat repository baru di GitHub, lalu:

```bash
git init
git add .
git commit -m "Aero Helmets website"
git branch -M main
git remote add origin <url-repo-github-kamu>
git push -u origin main
```

### 3. Deploy di Vercel

1. Buka [vercel.com](https://vercel.com) → **Add New Project** → pilih repo GitHub tadi.
2. Sebelum klik Deploy, buka bagian **Environment Variables**, tambahkan:

   | Key | Value |
   |---|---|
   | `TURSO_DATABASE_URL` | hasil dari `turso db show aero-helmets --url` |
   | `TURSO_AUTH_TOKEN` | hasil dari `turso db tokens create aero-helmets` |
   | `SESSION_SECRET` | string acak bebas, contoh: hasil `openssl rand -hex 32` |

3. Klik **Deploy**. Tunggu 1–2 menit.
4. Selesai — situs kamu sudah online dengan URL gratis dari Vercel (bisa dihubungkan ke domain sendiri nanti kalau mau).

Database akan otomatis terisi data contoh saat pertama kali diakses. Setelah itu, langsung masuk ke `/admin/login`, ganti password, lalu mulai ganti semua produk/kategori/pengaturan sesuai bisnis aslimu lewat panel admin (tidak perlu sentuh kode lagi).

## Struktur Fitur

**Halaman Publik:**
- Beranda — hero, kategori, produk unggulan, section teknis
- Katalog — pencarian, filter kategori, urutkan harga/terbaru
- Detail Produk — galeri, pilih ukuran, tambah ke keranjang, tanya via WhatsApp
- Keranjang & Checkout — checkout otomatis lanjut ke WhatsApp dengan rincian pesanan
- Tentang, Kontak (form tersimpan ke database), FAQ

**Panel Admin** (`/admin`):
- Dashboard ringkasan
- CRUD Produk (kategori, harga, stok, ukuran, sertifikasi, dll)
- CRUD Kategori
- Kelola Pesanan (ubah status: Menunggu/Diproses/Selesai/Dibatalkan)
- Pesan Masuk dari form kontak
- CRUD FAQ
- Pengaturan situs (hero, tentang kami, kontak, WhatsApp) + ganti username/password admin

## Mengganti Gambar Produk

Semua gambar produk saat ini memakai foto stok dari Pexels sebagai contoh. Ganti lewat admin panel: masukkan URL gambar produk kamu sendiri (bisa upload ke layanan gratis seperti [Cloudinary](https://cloudinary.com) atau [ImgBB](https://imgbb.com), lalu tempel URL-nya di form produk/kategori).

## Catatan Keamanan

- Password admin di-hash dengan bcrypt, sesi login pakai cookie `httpOnly` + JWT bertanda tangan (`SESSION_SECRET`) — jangan bagikan `SESSION_SECRET` ke publik.
- Selalu ganti password default sebelum situs dipakai publik.
