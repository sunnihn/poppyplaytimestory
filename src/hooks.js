import { useCallback, useEffect, useState } from 'react'

// Tema siang/malam: ingat pilihan pengguna, ikuti pengaturan sistem kalau belum memilih.
export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'night')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', theme === 'day' ? '#e9f2ff' : '#0a1730')
    try { localStorage.setItem('playcare-theme', theme) } catch (e) {}
  }, [theme])
  const toggle = useCallback(() => setTheme((t) => (t === 'night' ? 'day' : 'night')), [])
  return [theme, toggle]
}

// Escape / panah kiri-kanan
export function useKeys(handler, deps) {
  useEffect(() => {
    const fn = (e) => handler(e)
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, deps)
}
