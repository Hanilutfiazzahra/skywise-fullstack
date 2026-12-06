import { BookOpen, House, LogIn, LogOut, ShieldCheck, Sun, Moon, Bookmark, Images } from 'lucide-react';

export default function Header({ page, isAdmin, loggedIn, onNavigate, onLogout, lightTheme, onToggleTheme }) {
  return (
    <header className="site-header">
      <div className="nav-inner">
        <button className="brand brand-button" onClick={() => onNavigate('home')} aria-label="Skywise beranda">
          <img src="/assets/images/skywise-logo-modern.png" alt="Logo Skywise" width="420" height="163" />
        </button>

        <nav className="main-nav" aria-label="Navigasi utama">
          <button className={page === 'home' ? 'active' : ''} onClick={() => onNavigate('home')}>
            <House size={16} /> Beranda
          </button>

          <button className={page === 'lessons' || page === 'detail' ? 'active' : ''} onClick={() => onNavigate('lessons')}>
            <BookOpen size={16} /> Materi
          </button>

          <button className={page === 'gallery' ? 'active' : ''} onClick={() => onNavigate('gallery')}>
            <Images size={16} /> Galeri
          </button>

          {loggedIn && (
            <button className={page === 'bookmarks' ? 'active' : ''} onClick={() => onNavigate('bookmarks')}>
              <Bookmark size={16} /> Bookmark
            </button>
          )}

          {isAdmin && (
            <button className={page === 'admin' ? 'active' : ''} onClick={() => onNavigate('admin')}>
              <ShieldCheck size={16} /> Kelola Materi
            </button>
          )}

          {!loggedIn && (
            <button className={page === 'admin-login' ? 'active' : ''} onClick={() => onNavigate('admin-login')}>
              <LogIn size={16} /> Login
            </button>
          )}
        </nav>

        <button className="theme-toggle" onClick={onToggleTheme} aria-label="Ganti tema">
          {lightTheme ? <Moon size={16} /> : <Sun size={16} />} {lightTheme ? 'Gelap' : 'Cerah'}
        </button>

        {loggedIn && (
          <button className="header-logout" onClick={onLogout}>
            <LogOut size={15} /> Keluar
          </button>
        )}
      </div>
    </header>
  );
}