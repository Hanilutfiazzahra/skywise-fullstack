export function filterLessons(lessons, { themeTitle = null, keyword = '' } = {}) {
  if (!Array.isArray(lessons)) return [];
  const kata = String(keyword).trim().toLowerCase();
  return lessons.filter((lesson) => {
    const cocokTema = !themeTitle || lesson.theme === themeTitle;
    const cocokKata = !kata || [lesson.title, lesson.description, lesson.theme].some((teks) => String(teks || '').toLowerCase().includes(kata));
    return cocokTema && cocokKata;
  });
}

export function toggleBookmarkId(bookmarks, id) {
  const daftar = Array.isArray(bookmarks) ? bookmarks : [];
  return daftar.includes(id) ? daftar.filter((item) => item !== id) : [...daftar, id];
}

export function paginate(items, page = 1, perPage = 6) {
  const daftar = Array.isArray(items) ? items : [];
  const totalPages = Math.max(1, Math.ceil(daftar.length / perPage));
  const current = Math.min(Math.max(1, Number(page) || 1), totalPages);
  const start = (current - 1) * perPage;
  return { items: daftar.slice(start, start + perPage), page: current, totalPages };
}
