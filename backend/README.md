# Skywise Backend

Backend NestJS untuk Skywise, platform belajar astronomi untuk pemula dan anak-anak. Backend ini mengelola data **Materi (Lesson)** dengan struktur MVC dan menyimpannya secara permanen di **PostgreSQL** memakai **Prisma ORM**.

Frontend: https://github.com/Hanilutfiazzahra/skywise-react

## Teknologi

NestJS, TypeScript, PostgreSQL, Prisma ORM 6, class-validator

## Menjalankan

1. Pasang PostgreSQL dan buat database `skywise_db`.
2. Salin `.env.example` menjadi `.env`, lalu isi password PostgreSQL.
3. Jalankan:

```
npm install
npx prisma migrate dev
npx prisma db seed
npm run start:dev
```

Server berjalan di http://localhost:3000.

## Endpoint

| Method | Path | Fungsi |
|---|---|---|
| GET | /lessons | Ambil semua materi |
| GET | /lessons?theme=Tata Surya | Filter materi berdasarkan tema |
| GET | /lessons/stats | Jumlah materi total dan per tema |
| GET | /lessons/:id | Ambil satu materi |
| POST | /lessons | Tambah materi |
| PATCH | /lessons/:id | Ubah sebagian data materi |
| DELETE | /lessons/:id | Hapus materi |

## Model Data

Model `Lesson` ada di `prisma/schema.prisma` dan dipetakan ke tabel `lessons`.

| Field | Tipe | Keterangan |
|---|---|---|
| id | String (uuid) | dibuat otomatis |
| title | String | judul materi, tidak boleh kembar |
| theme | String | salah satu dari lima tema Skywise |
| icon | String | default 📘 |
| description | String | deskripsi singkat |
| content | String | isi materi |
| funFact | String | fakta unik |
| level | Int | 1 sampai 3 |
| published | Boolean | status tayang |
| publishedAt | DateTime | tanggal terbit |
| createdAt | DateTime | waktu data dibuat |

## Struktur

- `src/prisma/prisma.service.ts`: `PrismaService`, provider yang membuka dan menutup koneksi database.
- `src/lessons/lessons.service.ts`: logika CRUD memakai Prisma Client (menggantikan array di memori).
- `src/lessons/lessons.controller.ts`: endpoint HTTP, memanggil Service lewat dependency injection.
- `prisma/schema.prisma`: definisi model dan koneksi database.
- `prisma/seed.js`: mengisi 10 materi awal.

## Validasi dan Error

- Validasi input memakai class-validator dan `ValidationPipe` global di `main.ts`.
- 404 `NotFoundException` saat id materi tidak ditemukan.
- 409 `ConflictException` saat judul materi sudah ada.

## Pengujian

Request tes ada di `docs/lessons.http` dan `docs/lessons-query.http`. Screenshot semua tahap ada di folder `docs/screenshots_10`.

## Screenshot

### 1. Database dan model Prisma
![Database dibuat](docs/screenshots_10/01-database-dibuat.jpg)
![Schema Prisma](docs/screenshots_10/02-schema-prisma.jpg)

### 2. Migrasi dan seed
![Migrasi](docs/screenshots_10/03-migrasi.jpg)
![Tabel lessons](docs/screenshots_10/04-tabel-lessons.jpg)
![Seed](docs/screenshots_10/05-seed.jpg)
![Prisma Studio](docs/screenshots_10/06-prisma-studio.jpg)

### 3. PrismaService dan LessonsService
![PrismaService](docs/screenshots_10/07-prisma-service.png)
![LessonsService](docs/screenshots_10/08-service-prisma.png)

### 4. CRUD dan data permanen
![GET semua](docs/screenshots_10/09-get-semua.jpg)
![POST sukses](docs/screenshots_10/10-post-sukses.jpg)
![Data tetap setelah restart](docs/screenshots_10/11-data-tetap-setelah-restart.jpg)
![PATCH](docs/screenshots_10/12-patch.jpg)
![DELETE](docs/screenshots_10/13-delete.jpg)
![DELETE 404](docs/screenshots_10/14-delete-404.jpg)
![POST judul kembar 409](docs/screenshots_10/15-post-judul-kembar-409.jpg)
![POST tidak valid 400](docs/screenshots_10/16-post-tidak-valid-400.jpg)

### 5. Query lanjutan
![Filter tema](docs/screenshots_10/17-filter-tema.png)
![Statistik](docs/screenshots_10/18-statistik.png)

### 6. Tampilan frontend
![Desktop](docs/screenshots_10/19-tampilan-desktop.png)
![Mobile](docs/screenshots_10/20-tampilan-mobile.png)