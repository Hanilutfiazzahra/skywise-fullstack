export const DAFTAR_TEMA = [
  'Kita Ada di Mana?',
  'Tata Surya',
  'Bintang',
  'Galaksi',
  'Fenomena Langit',
];

const IKON_TEMA: Record<string, string> = {
  'Kita Ada di Mana?': '🌍',
  'Tata Surya': '☀️',
  Bintang: '⭐',
  Galaksi: '🌌',
  'Fenomena Langit': '🌠',
};

export type LessonDraft = {
  title: string;
  theme: string;
  icon: string;
  description: string;
  content: string;
  funFact: string;
  level: number;
};

function bersihkan(nilai: unknown, maks: number): string {
  if (typeof nilai !== 'string') return '';
  return nilai
    .replace(/<[^>]*>/g, ' ')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, maks)
    .trim();
}

function ambilTema(nilai: unknown): string {
  const teks = bersihkan(nilai, 50).toLowerCase();
  const cocok = DAFTAR_TEMA.find((t) => t.toLowerCase() === teks);
  return cocok ?? 'Tata Surya';
}

function ambilLevel(nilai: unknown): number {
  const angka = typeof nilai === 'string' ? Number(nilai) : nilai;
  if (typeof angka !== 'number' || !Number.isFinite(angka)) return 1;
  const bulat = Math.round(angka);
  if (bulat < 1 || bulat > 3) return 1;
  return bulat;
}

function ambilIkon(nilai: unknown, tema: string): string {
  if (typeof nilai === 'string') {
    const emoji = nilai.match(/\p{Extended_Pictographic}(️)?/u);
    if (emoji) return emoji[0];
  }
  return IKON_TEMA[tema];
}

export function normalizeLessonDraft(raw: unknown, topic: string): LessonDraft {
  const data =
    raw && typeof raw === 'object' && !Array.isArray(raw)
      ? (raw as Record<string, unknown>)
      : {};

  const theme = ambilTema(data.theme);
  let title = bersihkan(data.title, 100);
  if (title.length < 3) title = bersihkan(topic, 100);
  if (title.length < 3) title = 'Materi Baru';

  let description = bersihkan(data.description, 300);
  if (description.length < 5) description = `Pengenalan singkat tentang ${title}.`.slice(0, 300);

  return {
    title,
    theme,
    icon: ambilIkon(data.icon, theme),
    description,
    content: bersihkan(data.content, 3000),
    funFact: bersihkan(data.funFact, 300),
    level: ambilLevel(data.level),
  };
}
