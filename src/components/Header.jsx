import { Arrow } from './Common'

const Sun = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
const Moon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>

/* Saklar siang/malam. */
export function ThemeToggle({ theme, toggle }) {
  const day = theme === 'day'
  return (
    <button className={`theme-toggle ${day ? 'is-day' : ''}`} onClick={toggle} role="switch" aria-checked={day} aria-label={day ? 'Ganti ke mode malam' : 'Ganti ke mode siang'}>
      <span className="tt-icon tt-sun"><Sun /></span>
      <span className="tt-icon tt-moon"><Moon /></span>
      <span className="tt-knob" />
      <span className="tt-text">{day ? 'Pagi' : 'Malam'}</span>
    </button>
  )
}

export default function Header({ sheet, setSheet, showSources, theme, toggleTheme }) {
  return (
    <header className="topbar">
      <div className="brand">
        <span className="horror-wordmark">POPPY PLAYTIME</span>
        <small>The Playcare Archive · proyek fan tidak resmi</small>
      </div>
      <nav className="seg" style={{ '--i': sheet }} aria-label="Dua sheet utama">
        <span className="seg-thumb" />
        <button className={sheet === 0 ? 'on' : ''} onClick={() => setSheet(0)}>Peta</button>
        <button className={sheet === 1 ? 'on' : ''} onClick={() => setSheet(1)}>Almanac</button>
      </nav>
      <div className="top-actions">
        <ThemeToggle theme={theme} toggle={toggleTheme} />
        <button className="btn-ghost" onClick={showSources}>Referensi <Arrow /></button>
      </div>
    </header>
  )
}
