# Skywise

Skywise adalah platform belajar astronomi untuk pemula dan anak-anak. Pengguna bisa menjelajahi materi per tema, menyimpan bookmark, dan admin bisa mengelola materi. Aplikasi ini memakai login berbasis JWT dengan password yang di-hash.

## Tech Stack

- Backend: NestJS, Prisma ORM
- Frontend: React (Vite)
- Database: PostgreSQL

## Struktur Repo

```
backend/    NestJS + Prisma
frontend/   React
docs/       screenshot dan dokumentasi
```

## Menjalankan

### Backend

1. Buat database `skywise_db` di PostgreSQL.
2. Salin `backend/.env.example` menjadi `backend/.env`, lalu isi password PostgreSQL dan `JWT_SECRET`.
3. Jalankan:

```
cd backend
npm install
npx prisma migrate dev
npx prisma db seed
npm run start:dev
```

Backend berjalan di http://localhost:3000.

### Frontend

1. Salin `frontend/.env.example` menjadi `frontend/.env`.
2. Jalankan:

```
cd frontend
npm install
npm run dev
```

Frontend berjalan di http://localhost:5173.

## Akun

- Admin (dibuat oleh seed): `admin@skywise.id` / `skywise123`
- Pengguna biasa: daftar lewat halaman login (Belum punya akun? Daftar)

## Endpoint

| Method | Path | Akses |
|---|---|---|
| POST | /auth/register | publik |
| POST | /auth/login | publik, dibatasi 5 kali per menit |
| GET | /auth/me | butuh token |
| GET | /lessons, /lessons/stats, /lessons/:id | butuh token |
| POST, PATCH, DELETE | /lessons | butuh token dengan role admin |

## Keamanan

- Password di-hash dengan bcrypt, tidak disimpan sebagai plaintext.
- JWT diterbitkan saat login dan dikirim lewat header `Authorization: Bearer <token>`.
- `JwtAuthGuard` melindungi endpoint privat (401 tanpa token atau token salah), `RolesGuard` membatasi aksi admin (403).
- `helmet` memasang security header, dan `@nestjs/throttler` membatasi login (429).
- Input divalidasi dengan class-validator, dan query database memakai Prisma.

## Screenshot

Screenshot ada di folder `docs/screenshots_11`.

## Tugas 12: Testing dan Optimisasi Performa

Bagian ini menambahkan unit test dan optimisasi performa pada frontend Skywise (React + Vite).

### 1. Fungsi yang diuji

Tiga fungsi murni ada di `frontend/src/utils/lessonUtils.js`.

| Fungsi | Seharusnya | Tidak seharusnya |
|---|---|---|
| `filterLessons(lessons, { themeTitle, keyword })` | Mengembalikan materi yang cocok dengan tema dan kata kunci (dicari di judul, deskripsi, dan tema, tanpa peduli huruf besar dan spasi di pinggir). Kalau tema dan kata kunci kosong, semua materi dikembalikan. | Tidak error kalau input bukan array (hasilnya `[]`). |
| `toggleBookmarkId(bookmarks, id)` | Menambah id yang belum ada, dan menghapus id yang sudah ada. | Tidak mengubah array aslinya. |
| `paginate(items, page, perPage)` | Mengembalikan item satu halaman beserta nomor halaman dan total halaman. | Halaman di luar batas tidak error (dijepit ke halaman 1 atau halaman terakhir), dan daftar kosong tetap dianggap 1 halaman. |

### 2. Unit test

Test memakai Vitest dengan pola Arrange-Act-Assert, 4 test untuk tiap fungsi (total 12), termasuk kasus normal dan kasus tepi. File test: `frontend/src/utils/lessonUtils.test.js`.

Cara menjalankan:

```
cd frontend
npm test
```

Hasil: 12 dari 12 test lulus.

![Hasil test](docs/screenshots_12/03-test-hijau.png)

### 3. Audit performa sebelum optimisasi

Audit memakai Lighthouse (mode Mobile) pada halaman utama dari build produksi (`npm run build` lalu `npm run preview`). Pengukuran memakai build produksi karena mode `npm run dev` belum meminimalkan JavaScript sehingga skornya tidak mewakili kondisi sebenarnya.

Skor Performance: **92**. Rekomendasi teratas:

- Reduce unused JavaScript (perkiraan hemat 41 KiB).
- Image elements do not have explicit `width` and `height`.
- Avoid long main-thread tasks (5 tugas panjang).

![Skor sebelum](docs/screenshots_12/01-lighthouse-sebelum-skor.png)
![Rekomendasi sebelum](docs/screenshots_12/02-lighthouse-sebelum-rekomendasi.png)

### 4. Optimisasi yang diterapkan

1. **Debounce pada pencarian materi** (`src/hooks/useDebounce.js`). Kolom cari menunggu 400 ms setelah pengguna berhenti mengetik, baru materi disaring. Tanpa ini, setiap ketikan memicu penyaringan dan render ulang daftar.
2. **`useMemo` pada hasil filter dan pagination** (`App.jsx`). Hasil penyaringan dan pemotongan halaman hanya dihitung ulang kalau datanya, tema, kata kunci, atau halamannya berubah, bukan pada setiap render.
3. **Pagination daftar materi**. Daftar dibatasi 5 materi per halaman dengan tombol Sebelumnya dan Berikutnya, sehingga browser tidak merender semua kartu sekaligus.
4. **Code splitting dengan `React.lazy`**. Halaman Galeri dimuat hanya saat dibuka. Hasil build memperlihatkan file terpisah `GalleryPage-....js` (3,28 kB, gzip 1,46 kB) di luar file utama `index-....js` (261,30 kB, gzip 81,51 kB).
5. **`loading="lazy"` pada gambar galeri** (`GalleryCard.jsx`). Gambar di bawah layar baru diunduh saat didekati.
6. **Atribut `width` dan `height` pada logo** (`Header.jsx` dan halaman login). Browser menyisakan ruang yang tepat sebelum gambar selesai dimuat sehingga tata letak tidak bergeser.

### 5. Audit sesudah optimisasi

| | Sebelum | Sesudah |
|---|---|---|
| Skor Performance | 92 | 92 |
| Peringatan `width` dan `height` pada gambar | Ada | Hilang |
| Reduce unused JavaScript | 41 KiB | 40 KiB |
| Cumulative Layout Shift | belum diukur | 0 |
| First Contentful Paint | belum diukur | 1,8 s |
| Largest Contentful Paint | belum diukur | 3,2 s |
| Total Blocking Time | belum diukur | 100 ms |
| Speed Index | belum diukur | 1,8 s |

![Skor sesudah](docs/screenshots_12/04-lighthouse-sesudah-skor.png)
![Metrik sesudah](docs/screenshots_12/04b-lighthouse-sesudah-metrics.png)
![Rekomendasi sesudah](docs/screenshots_12/04c-lighthouse-sesudah-rekomendasi.png)

**Penjelasan.** Skor halaman utama tetap 92 karena sejak awal skornya sudah tinggi dan halaman utama hanya berisi teks dan satu logo. Perubahan yang terukur adalah hilangnya peringatan ukuran gambar: dengan `width` dan `height`, tata letak tidak bergeser (CLS 0). Debounce, `useMemo`, dan pagination bekerja saat pengguna mencari dan berpindah halaman di menu Materi, jadi manfaatnya ada pada kelancaran interaksi dan jumlah elemen yang dirender, yang tidak ikut terukur oleh audit pemuatan halaman utama. Code splitting dan lazy loading mengurangi pekerjaan di awal, tetapi karena bagian galeri kecil, dampaknya pada skor kecil. Largest Contentful Paint (3,2 s) menjadi metrik yang paling bisa diperbaiki berikutnya.

### 6. Tampilan desktop dan mobile

![Desktop](docs/screenshots_12/05-tampilan-desktop.png)
![Mobile](docs/screenshots_12/06-tampilan-mobile.png)