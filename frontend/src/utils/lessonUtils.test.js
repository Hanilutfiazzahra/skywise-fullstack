import { describe, it, expect } from 'vitest';
import { filterLessons, toggleBookmarkId, paginate } from './lessonUtils.js';

const lessons = [
  { id: 'a', title: 'Mengenal Tata Surya', description: 'Matahari dan planet', theme: 'Tata Surya' },
  { id: 'b', title: 'Mars si Planet Merah', description: 'Planet berbatu', theme: 'Tata Surya' },
  { id: 'c', title: 'Apa itu Bintang?', description: 'Bintang bersinar', theme: 'Bintang' },
];

describe('filterLessons', () => {
  it('mengembalikan semua materi kalau tema dan kata kunci kosong', () => {
    const hasil = filterLessons(lessons, {});
    expect(hasil).toHaveLength(3);
  });

  it('menyaring materi berdasarkan tema', () => {
    const hasil = filterLessons(lessons, { themeTitle: 'Bintang' });
    expect(hasil.map((l) => l.id)).toEqual(['c']);
  });

  it('mencari kata kunci tanpa peduli huruf besar dan spasi di pinggir', () => {
    const hasil = filterLessons(lessons, { keyword: '  MARS ' });
    expect(hasil.map((l) => l.id)).toEqual(['b']);
  });

  it('mengembalikan array kosong kalau input bukan array', () => {
    expect(filterLessons(null, { keyword: 'mars' })).toEqual([]);
  });
});

describe('toggleBookmarkId', () => {
  it('menambahkan id yang belum ada', () => {
    expect(toggleBookmarkId(['a'], 'b')).toEqual(['a', 'b']);
  });

  it('menghapus id yang sudah ada', () => {
    expect(toggleBookmarkId(['a', 'b'], 'a')).toEqual(['b']);
  });

  it('tidak mengubah array asli', () => {
    const asli = ['a'];
    toggleBookmarkId(asli, 'b');
    expect(asli).toEqual(['a']);
  });

  it('tetap jalan kalau bookmark awal bukan array', () => {
    expect(toggleBookmarkId(undefined, 'a')).toEqual(['a']);
  });
});

describe('paginate', () => {
  const data = [1, 2, 3, 4, 5, 6, 7];

  it('mengambil halaman pertama sesuai jumlah per halaman', () => {
    const hasil = paginate(data, 1, 3);
    expect(hasil.items).toEqual([1, 2, 3]);
    expect(hasil.totalPages).toBe(3);
  });

  it('halaman terakhir berisi sisa data', () => {
    expect(paginate(data, 3, 3).items).toEqual([7]);
  });

  it('halaman di luar batas dikembalikan ke batas terdekat', () => {
    expect(paginate(data, 99, 3).page).toBe(3);
    expect(paginate(data, -5, 3).page).toBe(1);
  });

  it('daftar kosong tetap punya 1 halaman', () => {
    const hasil = paginate([], 1, 3);
    expect(hasil.items).toEqual([]);
    expect(hasil.totalPages).toBe(1);
  });
});
