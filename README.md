# SIMBK — Sistem Informasi Manajemen Bimbingan Konseling

Aplikasi web untuk mengelola data master, kasus konseling, janji, sesi, tindak lanjut, dan ringkasan layanan BK. Stack: Node.js, Express, Apollo Server/GraphQL, Sequelize, MySQL 8, React, Vite, dan Tailwind CSS.

## Struktur

- `backend/src/db.js`: model Sequelize, relasi, timestamp, dan soft delete.
- `backend/src/index.js`: Express, CORS, Apollo Server, schema, resolver, dan autentikasi JWT.
- `backend/src/seed.js`: sinkronisasi skema untuk development dan akun demo.
- `frontend/src.jsx`, `frontend/style.css`: aplikasi React dan gaya Tailwind.
- `docs/screenshots/`: tujuan penyimpanan screenshot.
- `outputs/`: laporan akhir.

## Prasyarat

Node.js 20+, npm, dan MySQL 8.0+. Pastikan MySQL berjalan (Laragon/XAMPP) pada port yang ditetapkan. Periksa port agar hanya ada satu server MySQL aktif.

## Instalasi dan konfigurasi

```powershell
cd backend
Copy-Item .env.example .env
```

Atur nilai pada `backend/.env`:

```dotenv
PORT=4000
FRONTEND_URL=http://localhost:5173
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=simbk
DB_USER=root
DB_PASSWORD=
JWT_SECRET=ganti-dengan-secret-random-yang-panjang
```

Buat database memakai MySQL client/phpMyAdmin:

```sql
CREATE DATABASE simbk CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Pasang dependensi pada masing-masing folder jika belum tersedia:

```powershell
cd backend
npm install
cd ..\frontend
npm install
```

## Skema, migrasi development, dan seeding

Bootstrap development menggunakan Sequelize `sync()` dari seeder. Ini membuat tabel dan foreign key dari model bila belum tersedia, lalu mengisi lookup serta akun demo. Jalankan setelah database siap:

```powershell
cd backend
npm run seed
```

Akun demo:

| Role | Email | Password |
|---|---|---|
| Admin | `admin@simbk.local` | `Admin123!` |
| Guru BK | `guru@simbk.local` | `Guru123!` |
| Siswa | `siswa@simbk.local` | `Siswa123!` |

Password disimpan dengan bcryptjs. Akun dan secret tersebut hanya untuk development; ubah sebelum dipakai pada server bersama. Untuk deployment, ganti `sync()` dengan migrasi Sequelize bernomor dan ditinjau.

## Menjalankan aplikasi

Terminal 1:

```powershell
cd backend
npm start
```

Terminal 2:

```powershell
cd frontend
npm run dev
```

Buka `http://localhost:5173`. GraphQL ada di `http://localhost:4000/graphql`; health check backend di `http://localhost:4000/health`.

## Catatan implementasi

Semua model memakai `create_at`, `update_at`, dan `delete_at`; Sequelize paranoid memfilter baris terhapus dan `destroy()` mengisi `delete_at`. Lookup status, kategori, gender, media, metode, outcome, dan sumber rujukan dimodelkan sebagai tabel relasi, bukan MySQL ENUM. Schema Workbench memuat data pengguna, siswa, guru, kelas, tahun ajaran, kasus, janji, sesi, catatan, tindak lanjut, lampiran, notifikasi, riwayat kelas, dan lookup.

Cakupan resolver dan UI pada versi ini adalah kerangka awal. Otorisasi per aksi/role, form lengkap untuk seluruh tabel, validasi komprehensif, alur laporan cetak, dan uji penerimaan sekolah masih perlu dilengkapi. `npm run seed` bukan migrasi produksi.

## Pemeriksaan

Build frontend:

```powershell
cd frontend
npm run build
```

Pemeriksaan backend/API:

```powershell
cd backend
npm run test:api
```

Tes API membutuhkan backend aktif dan database MySQL yang sudah diseed. Hasil uji yang sudah benar-benar dilakukan dicatat dalam `outputs/LAPORAN_AKHIR_SIMBK.md`.
