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
