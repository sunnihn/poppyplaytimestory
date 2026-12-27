import { useEffect, useRef, useState } from 'react'
import { localPortrait } from '../characters'

const initials = (n) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('')

/* Foto dengan efek muncul halus. */
export function Photo({ src, alt, className = '', ...rest }) {
  const [ok, setOk] = useState(false)
  const ref = useRef(null)
  useEffect(() => { setOk(!!(ref.current && ref.current.complete && ref.current.naturalWidth)) }, [src])
  return <img ref={ref} src={src} alt={alt} draggable="false" onLoad={() => setOk(true)} className={`photo ${ok ? 'is-in' : ''} ${className}`} {...rest} />
}

/* Potret karakter: file lokal, lalu gambar resmi, lalu kartu cadangan yang tetap terhubung ke profil resmi. */
export function Portrait({ character, thumb = false, className = '' }) {
  const wanted = thumb ? character.thumb : character.portrait
  const list = [localPortrait(character.id), wanted].filter(Boolean)
  const [step, setStep] = useState(0)
  const [ok, setOk] = useState(false)
  const ref = useRef(null)
  useEffect(() => { setStep(0); setOk(false) }, [character.id, thumb])
  const src = list[step]
  useEffect(() => { if (ref.current && ref.current.complete && ref.current.naturalWidth) setOk(true) }, [src])
  return (
    <div className={`portrait ${ok ? 'is-in' : ''} ${className}`}>
      {src ? (
        <img ref={ref} src={src} alt={`${character.name}, gambar referensi resmi`} loading={thumb ? 'lazy' : 'eager'} decoding="async"
          referrerPolicy="no-referrer" draggable="false" onLoad={() => setOk(true)} onError={() => { setOk(false); setStep((s) => s + 1) }} />
      ) : (
        <div className="portrait-fallback">
          <span className="badge-initial">{initials(character.name)}</span>
          <strong>{character.name}</strong>
          {!thumb && <><small>Foto resmi butuh koneksi internet.</small><a href={character.source} target="_blank" rel="noreferrer">Buka profil resmi</a></>}
        </div>
      )}
    </div>
  )
}

export const Arrow = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8 7h9v9" /></svg>
export const Chevron = ({ dir = 'right' }) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ transform: dir === 'left' ? 'rotate(180deg)' : 'none' }}><path d="m9 6 6 6-6 6" /></svg>
