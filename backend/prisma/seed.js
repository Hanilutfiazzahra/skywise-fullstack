const bcrypt = require('bcrypt');
const { PrismaClient } = require('@prisma/client');
const lessons = require('./lessons.seed.json');

const prisma = new PrismaClient();

async function seedAdmin() {
  const password = await bcrypt.hash('skywise123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@skywise.id' },
    update: {},
    create: {
      name: 'Admin Skywise',
      email: 'admin@skywise.id',
      password,
      role: 'ADMIN',
    },
  });
  console.log('Akun admin siap: admin@skywise.id');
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
