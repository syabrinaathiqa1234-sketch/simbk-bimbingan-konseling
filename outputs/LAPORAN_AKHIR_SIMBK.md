# LAPORAN PROYEK SEMESTER GANJIL

## SISTEM INFORMASI MANAJEMEN BIMBINGAN KONSELING (SIMBK)

Disusun untuk memenuhi tugas proyek mata kuliah: Belum diinformasikan  
Disusun oleh: Nama dan NPM anggota belum diberikan  
Dosen Pengampu / Pembimbing: Belum diinformasikan  

PROGRAM SARJANA TEKNOLOGI INFORMASI  
FAKULTAS ILMU KOMPUTER  
UNIVERSITAS INTERNASIONAL BATAM  
SEMESTER GANJIL TAHUN AKADEMIK 2026/2027

# BAB I PENDAHULUAN

## 1.1 Latar Belakang

Pengelolaan bimbingan konseling dapat menjadi sulit ketika identitas siswa, catatan kasus, jadwal pertemuan, dan tindak lanjut tersimpan pada dokumen atau media yang berbeda. Keadaan tersebut berisiko membuat riwayat penanganan sulit ditelusuri dan koordinasi jadwal tidak konsisten. SIMBK dirancang untuk menghimpun data layanan BK dalam satu sistem dengan relasi yang jelas dan pencatatan yang dapat ditelusuri. Latar ini merupakan motivasi proyek; observasi lapangan atau wawancara sekolah belum dilakukan.

## 1.2 Rumusan Masalah

1. Bagaimana membangun aplikasi web untuk menyimpan dan menelusuri data bimbingan konseling secara terstruktur?
2. Bagaimana menerapkan API, basis data, serta pengelolaan kasus dan jadwal yang mendukung alur layanan BK?

## 1.3 Tujuan dan Manfaat

Tujuan proyek adalah membangun fondasi SIMBK berbasis web dengan autentikasi, API GraphQL, penyimpanan relasional, serta antarmuka dashboard. Guru BK diharapkan terbantu dalam pencatatan kasus dan jadwal, siswa memperoleh kanal layanan yang terstruktur, dan sekolah memperoleh data ringkasan. Efektivitas penggunaan di sekolah belum diukur.

## 1.4 Batasan Masalah

Pengguna sasaran adalah Admin, Guru BK, dan Siswa. Ruang lingkup mencakup data master, kasus, appointment, sesi, tindak lanjut, lampiran, notifikasi, dashboard, dan laporan. Stack yang digunakan adalah Node.js, Express.js, Apollo Server/GraphQL, MySQL InnoDB dengan utf8mb4, Sequelize, CORS, React, dan Tailwind CSS. Pada versi yang diuji, sebagian halaman non-dashboard masih berupa placeholder dan belum mencakup seluruh alur fitur.

# BAB II LANDASAN TEORI

## 2.1 Solusi Sejenis

**Tabel 2.1 Perbandingan solusi sejenis**

| Nama Solusi | Fitur Utama | Kelebihan | Kekurangan |
|---|---|---|---|
| Google Classroom | Materi, tugas, pengumuman, komunikasi kelas | Terintegrasi dengan layanan Google dan mudah diakses | Bukan sistem khusus konseling; tidak mengelola riwayat kasus BK secara khusus |
| Sistem Informasi Manajemen Sekolah (SIMS) | Data akademik dan administrasi sekolah | Cakupan data sekolah luas | Fitur konseling dapat berbeda antar produk dan belum tentu rinci |
| SIMBK (solusi yang diusulkan) | Kasus, jadwal, sesi, tindak lanjut, referensi dan ringkasan | Skema diarahkan khusus pada proses BK dan memakai soft delete | UI CRUD, screenshot lengkap, dan uji penerimaan sekolah belum tuntas |

## 2.2 Teori dan Teknologi yang Digunakan

Sistem informasi menggabungkan proses, data, pengguna, dan teknologi untuk mendukung kegiatan organisasi. Basis data relasional menyimpan entitas pada tabel dan menjaga hubungan dengan foreign key. Soft delete mempertahankan baris dengan menandai waktu penghapusan; Sequelize paranoid mengabaikan baris tersebut pada query normal.

GraphQL memakai schema bertipe dan resolver untuk memproses query serta mutation. Node.js menjalankan JavaScript di sisi server; Express menangani HTTP dan middleware CORS. Apollo Server menyediakan eksekusi schema GraphQL. MySQL menyimpan data relasional; InnoDB mendukung transaksi dan foreign key, sementara utf8mb4 digunakan untuk karakter Unicode. Sequelize memetakan model JavaScript ke tabel. React menyusun UI dengan komponen, dan Tailwind CSS menyediakan utility class untuk styling responsif.

# BAB III PERANCANGAN DAN IMPLEMENTASI

## 3.1 Analisis Kebutuhan

Kebutuhan fungsional: login berdasarkan role, pengelolaan data siswa/guru/kelas/tahun ajaran dan referensi, pencatatan kasus, pengaturan appointment, dokumentasi sesi, tindak lanjut/lampiran, dashboard, serta laporan. Kebutuhan non-fungsional: hash password, validasi input, soft delete, kontrol akses, konsistensi relasi, dan tampilan responsif. Kebutuhan dihimpun dari spesifikasi proyek dan berkas model Workbench, bukan observasi/wawancara.

## 3.2 Rancangan Solusi

**Gambar 3.1 Diagram alur:** pengguna masuk melalui React, request dikirim ke Express/Apollo GraphQL, resolver memvalidasi input dan memanggil Sequelize, lalu MySQL menyimpan atau mengembalikan data. Diagram sumber tersedia di `docs/flowchart.svg`.

Skema mengikuti model Workbench: users, roles, teachers, students, classrooms, academic_years, counseling_cases, counseling_appointments, counseling_sessions, counseling_followups, counseling_attachments, notifications, genders, case_statuses, case_priorities, counseling_categories, counseling_media, appointment_statuses, followup_statuses, dan student_class_histories; model juga memuat counseling_methods, counseling_notes, referral_sources, dan session_outcomes. Status/kategori menggunakan tabel lookup, bukan ENUM.

## 3.3 Implementasi

Backend memakai Express, CORS, Apollo Server, Sequelize, bcryptjs, dan JWT. Seeder membuat database demo untuk Admin, Guru BK, serta Siswa. Model memakai `create_at`, `update_at`, `delete_at`; opsi `paranoid` membuat delete menandai waktu dan query biasa mengabaikan baris terhapus. Resolver GraphQL memeriksa login, menjalankan dashboard, dan menyediakan mutation saveRecord serta softDelete. Frontend React/Tailwind berhasil dibangun ke bundle produksi; UI dashboard tersedia, sedangkan halaman lain masih memerlukan pengembangan alur CRUD.

![Bukti ringkasan tes GraphQL dan build (hasil CLI, bukan screenshot UI)](../docs/screenshots/08_bukti_pengujian.png)

**Gambar 3.2 Bukti pengujian backend dan build.** Gambar merupakan ringkasan hasil CLI aktual, bukan tangkapan layar antarmuka. Screenshot UI login, dashboard, data master, kasus, jadwal, laporan, dan validasi belum tersedia.

## 3.4 Pengujian

**Tabel 3.1 Hasil pengujian fitur**

| Fitur yang Diuji | Hasil yang Diharapkan | Hasil Aktual | Status |
|---|---|---|---|
| Build frontend | Bundle produksi berhasil dibuat | Vite memproses 1.576 modul dan membuat `frontend/dist` | Berhasil |
| MySQL dan seeder | Skema dan akun demo tersedia | Database `simbk` dibuat pada MySQL 8.4.3; seeder selesai | Berhasil |
| Login | Kredensial demo menghasilkan token | Login bcrypt/JWT berhasil melalui GraphQL | Berhasil |
| Dashboard | Query statistik berhasil | Query dashboard GraphQL mengembalikan data | Berhasil |
| Create dan update kasus | Record tersimpan dan berubah | Mutation create lalu update berhasil | Berhasil |
| Soft delete | Baris ditandai terhapus dan tersembunyi pada query biasa | Mutation berhasil; record tidak muncul di query normal | Berhasil |
| Validasi | Input invalid ditolak | Belum dijalankan sebagai tes runtime terpisah | Belum diuji |
| Screenshot UI | Screenshot 1280x800 tersimpan | Browser automation tidak menghasilkan PNG UI | Belum tersedia |

## 3.5 Pembagian Tugas

**Tabel 3.2 Pembagian tugas anggota kelompok**

| Nama Anggota | Peran | Kontribusi |
|---|---|---|
| Belum diinformasikan | Belum ditetapkan | Menunggu data anggota |
| Belum diinformasikan | Belum ditetapkan | Menunggu data anggota |
| Belum diinformasikan | Belum ditetapkan | Menunggu data anggota |
| Belum diinformasikan | Belum ditetapkan | Menunggu data anggota |

# BAB IV PENUTUP

## 4.1 Kesimpulan

Fondasi SIMBK berhasil dibuat dengan backend GraphQL, database MySQL yang diseed, autentikasi demo, dan build frontend produksi. Uji login, dashboard, create, update, soft delete, dan penyaringan record terhapus lulus. Dengan demikian, kebutuhan API dan persistence utama telah terbukti pada skenario tersebut. Aplikasi belum lengkap sebagai produk UI karena halaman CRUD, validasi terpisah, screenshot antarmuka, dan uji penerimaan sekolah belum selesai.

## 4.2 Saran

Lengkapi form CRUD seluruh modul dan proteksi role di resolver, tambahkan validasi frontend/backend yang konsisten, uji appointment/session/follow-up/attachment end-to-end, buat screenshot UI setelah browser automation berfungsi, dan lakukan review bersama pengguna sekolah. Lengkapi identitas anggota, mata kuliah, dan dosen sebelum penyerahan.

# DAFTAR PUSTAKA

GraphQL Foundation. (n.d.). *Introduction to GraphQL*. https://graphql.org/learn/introduction/

Oracle. (n.d.). *MySQL 8.4 Reference Manual: Character Sets, Collations, Unicode*. https://dev.mysql.com/doc/refman/8.4/en/charset.html

React. (n.d.). *Describing the UI*. https://react.dev/learn/describing-the-ui

Sequelize. (n.d.). *Paranoid*. https://sequelize.org/docs/v6/core-concepts/paranoid/
