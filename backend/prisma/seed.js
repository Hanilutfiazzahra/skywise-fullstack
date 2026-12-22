const bcrypt = require('bcrypt');
const { PrismaClient } = require('@prisma/client');
const lessons = require('./lessons.seed.json');

const prisma = new PrismaClient();

async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL || 'admin@skywise.id';
  const passwordAsli = process.env.ADMIN_PASSWORD;

  if (!passwordAsli || passwordAsli.length < 8) {
    throw new Error('ADMIN_PASSWORD belum diatur atau kurang dari 8 karakter.');
  }

  const password = await bcrypt.hash(passwordAsli, 10);
  await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      name: 'Admin Skywise',
      email,
      password,
      role: 'ADMIN',
    },
  });
  console.log(`Akun admin siap: ${email}`);
}

async function seedLessons() {
  const jumlah = await prisma.lesson.count();
  if (jumlah > 0) {
    console.log(`Tabel lessons sudah berisi ${jumlah} data, seed materi dilewati.`);
    return;
  }

  const waktuAwal = Date.now();
  await prisma.lesson.createMany({
    data: lessons.map((lesson, index) => ({
      ...lesson,
      publishedAt: new Date(lesson.publishedAt),
      createdAt: new Date(waktuAwal + index * 1000),
    })),
  });
  console.log(`Seed selesai: ${lessons.length} materi dimasukkan.`);
}

async function main() {
  await seedAdmin();
  await seedLessons();
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
