import { useEffect } from 'react'
import { sources } from '../data'
import { Arrow } from './Common'

export default function SourcesModal({ close }) {
  useEffect(() => {
    const fn = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [close])
  const groups = ['Official', 'Artist portfolio', 'Community wiki']
  const names = { Official: 'Sumber resmi', 'Artist portfolio': 'Portofolio seniman', 'Community wiki': 'Wiki komunitas' }
  return (
    <div className="modal-back" onClick={close}>
      <section className="modal" role="dialog" aria-modal="true" aria-label="Referensi riset" onClick={(e) => e.stopPropagation()}>
        <button className="modal-x" onClick={close} aria-label="Tutup">×</button>
        <h2>Referensi riset</h2>
        <p>Sumber resmi MOB Entertainment, portofolio concept artist, dan wiki komunitas. Tanggal bertanda * berasal dari kronologi komunitas. Fenomena psikologi adalah tema kajian, bukan hasil penelitian.</p>
        {groups.map((g) => (
          <div key={g} className="ref-group"><h3>{names[g]}</h3>
            {sources.filter((s) => s.type === g).map((s) => <a key={s.url} href={s.url} target="_blank" rel="noreferrer"><span>{s.name}</span><Arrow /></a>)}
          </div>))}
      </section>
    </div>
  )
}
