import { useState } from 'react';
import { Plus, BookOpenText, Sparkles } from 'lucide-react';
import { generateLessonDraft } from '../services/lessonService.js';

const themes = [
  { value: 'Kita Ada di Mana?', icon: '🌍' },
  { value: 'Tata Surya', icon: '☀️' },
  { value: 'Bintang', icon: '⭐' },
  { value: 'Galaksi', icon: '🌌' },
  { value: 'Fenomena Langit', icon: '🌠' },
];

export default function LessonForm({ onAddLesson, mode = 'admin' }) {
  const isUser = mode === 'user';
  const [title, setTitle] = useState('');
  const [theme, setTheme] = useState('');
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');
  const [funFact, setFunFact] = useState('');
  const [level, setLevel] = useState(null);
  const [error, setError] = useState('');
  const [topic, setTopic] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [aiNote, setAiNote] = useState('');

  async function handleGenerate() {
    if (topic.trim().length < 3) {
      setAiError('Tulis topik minimal 3 karakter.');
      return;
    }
    setAiLoading(true);
    setAiError('');
    setAiNote('');
    try {
      const { draft } = await generateLessonDraft(topic.trim());
      setTitle(draft.title);
      setTheme(draft.theme);
      setDescription(draft.description);
      setContent(draft.content);
      setFunFact(draft.funFact);
      setLevel(draft.level);
      setError('');
      setAiNote('Ini baru draf dari AI. Periksa dan ubah dulu, lalu tekan "Tambah materi" kalau sudah sesuai.');
    } catch (err) {
      setAiError(err.message);
    } finally {
      setAiLoading(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim() || !theme || !description.trim()) {
      setError('Lengkapi judul, tema, dan deskripsi materi terlebih dahulu.');
      return;
    }
    const selectedTheme = themes.find((item) => item.value === theme);
    const lesson = {
      id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
      title: title.trim(),
      theme,
      icon: selectedTheme?.icon ?? '📘',
      description: description.trim(),
    };
    if (content.trim()) lesson.content = content.trim();
    if (funFact.trim()) lesson.funFact = funFact.trim();
    if (level) lesson.level = level;
    onAddLesson(lesson);
    setTitle('');
    setTheme('');
    setDescription('');
    setContent('');
    setFunFact('');
    setLevel(null);
    setTopic('');
    setError('');
    setAiError('');
    setAiNote('');
  }

  return (
    <section className="panel form-panel" id="form-materi">
      <div className="panel-heading">
        <div className="panel-heading-icon"><BookOpenText size={20} /></div>
        <div><h2>{isUser ? 'Usulkan materi' : 'Tambah materi'}</h2><p>{isUser ? 'Punya ide topik astronomi? Kirim usulan materi melalui formulir ini.' : 'Isi detail untuk menambahkan materi baru ke daftar.'}</p></div>
      </div>
      {!isUser && (
        <div className="ai-box">
          <label className="field">
            <span>Topik untuk dibuatkan draf oleh AI</span>
            <input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Contoh: Jelaskan Bulan untuk anak SD" maxLength={200} disabled={aiLoading} />
          </label>
          <button className="button button-quiet" type="button" onClick={handleGenerate} disabled={aiLoading}>
            <Sparkles size={16} /> {aiLoading ? 'Membuat draf...' : 'Buat Draf dengan AI'}
          </button>
          {aiError && <p className="form-error" role="alert">{aiError}</p>}
          {aiNote && <p className="ai-note">{aiNote}</p>}
        </div>
      )}
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <label className="field field-title">
            <span>Judul materi <b>*</b></span>
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Contoh: Mengenal Planet Saturnus" maxLength={100} />
          </label>
          <label className="field">
            <span>Tema pembelajaran <b>*</b></span>
            <select value={theme} onChange={(e) => setTheme(e.target.value)}>
              <option value="">Pilih tema</option>
              {themes.map((item) => <option key={item.value} value={item.value}>{item.icon} {item.value}</option>)}
            </select>
          </label>
          <label className="field field-description">
            <span>Deskripsi singkat <b>*</b></span>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Tulis gambaran singkat tentang materi ini..." rows={3} maxLength={300} />
            <small>{description.length}/300 karakter</small>
          </label>
          {!isUser && (
            <>
              <label className="field field-description">
                <span>Isi materi (opsional)</span>
                <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Penjelasan materi..." rows={5} maxLength={3000} />
              </label>
              <label className="field field-description">
                <span>Tahukah kamu? (opsional)</span>
                <textarea value={funFact} onChange={(e) => setFunFact(e.target.value)} placeholder="Satu fakta menarik..." rows={2} maxLength={300} />
              </label>
            </>
          )}
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="form-actions">
          <span className="required-note"><b>*</b> Wajib diisi</span>
          <button className="button button-primary" type="submit"><Plus size={18} /> {isUser ? 'Kirim usulan' : 'Tambah materi'}</button>
        </div>
      </form>
    </section>
  );
}
