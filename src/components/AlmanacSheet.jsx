import { useEffect, useState } from 'react'
import { chapters } from '../data'
import { characters, byId, timelineCharacters } from '../characters'
import { media } from '../media'
import { Arrow, Chevron, Photo, Portrait } from './Common'

/* Kiri: foto lokasi + artefak (mode arsip) atau potret karakter (mode karakter). */
function Exhibit({ d, index, c, mode }) {
  if (mode === 'characters') {
    return (
      <section className="exhibit char">
        <div className="halo" />
        <span className="exhibit-tag">Chapter {c.chapter}</span>
        <Portrait key={c.id} character={c} className="hero-portrait" />
        <div className="exhibit-cap"><span>Referensi resmi MOB Entertainment</span><a href={c.source} target="_blank" rel="noreferrer">Lihat sumber <Arrow /></a></div>
      </section>
    )
  }
  return (
    <section className="exhibit">
      <Photo key={'s' + index} className="exhibit-bg" src={media.eventShot(index)} alt={`Potongan diorama di sekitar lokasi arsip ${d.id}: ${d.location}`} />
      <div className="exhibit-shade" />
      <span className="exhibit-tag">Lokasi tematik · pin {d.id} di diorama</span>
      <div className="artifact-card" key={'a' + index}>
        <Photo src={media.artifact(index)} alt={`Artefak: ${d.artifact}`} />
        <span>Artefak arsip: {d.artifact}</span>
      </div>
      <div className="exhibit-cap"><span>{d.location}</span><span>Ilustrasi orisinal, bukan geografi kanon</span></div>
    </section>
  )
}

export default function AlmanacSheet({ index, select, back }) {
  const d = chapters[index]
  const [mode, setMode] = useState('archive')
  const [filter, setFilter] = useState('all')
  const [selectedId, setSelectedId] = useState(timelineCharacters[index][0])
  useEffect(() => { setSelectedId(timelineCharacters[index][0]); setMode('archive') }, [index])
  const c = byId[selectedId] || byId[timelineCharacters[index][0]]
  const gallery = filter === 'all' ? characters : characters.filter((p) => p.chapter === filter)
  const at = gallery.findIndex((p) => p.id === c.id)
  const choose = (id) => { setSelectedId(id); setMode('characters') }
  const step = (delta) => { const t = at < 0 ? 0 : Math.min(gallery.length - 1, Math.max(0, at + delta)); if (gallery[t]) choose(gallery[t].id) }

  useEffect(() => {
    if (mode !== 'characters') return
    const key = (e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); e.stopImmediatePropagation(); step(e.key === 'ArrowRight' ? 1 : -1) } }
    window.addEventListener('keydown', key, true)
    return () => window.removeEventListener('keydown', key, true)
  }, [mode, at, filter])

  return (
    <main className="sheet almanac" style={{ '--accent': mode === 'characters' ? '#448FF4' : d.color }}>
      <div className="almanac-top">
        <button className="btn-ghost" onClick={back}><Chevron dir="left" /> Kembali ke peta</button>
        <div className="tabs small" style={{ '--n': 2, '--i': mode === 'archive' ? 0 : 1 }}>
          <span className="tabs-thumb" />
          <button className={mode === 'archive' ? 'on' : ''} onClick={() => { setMode('archive'); setSelectedId(timelineCharacters[index][0]); setFilter('all') }}>Timeline</button>
          <button className={mode === 'characters' ? 'on' : ''} onClick={() => setMode('characters')}>Karakter</button>
        </div>
        <span className="muted">{mode === 'characters' ? 'Arsip karakter' : `Berkas ${d.id} dari 10`}</span>
      </div>

      <div className="archive-main" key={mode + '-' + d.id + '-' + c.id}>
        <Exhibit d={d} index={index} c={c} mode={mode} />
        {mode === 'archive' ? (
          <section className="dossier">
            <span className="chip red">Berkas {d.id} · {d.era}</span>
            <h1>{d.title.replace(/\.$/, "")}<span className="period">.</span></h1>
            <div className="meta-row">
              <div><small>Tokoh atau subjek terkait</small><b>{d.character}</b></div>
              <div><small>Lokasi</small><b>{d.location}</b></div>
            </div>
            <p className="lore">{d.lore}</p>
            <p className="links"><a href={d.source} target="_blank" rel="noreferrer">Cerita resmi <Arrow /></a><a href={d.extra} target="_blank" rel="noreferrer">Rujukan tambahan <Arrow /></a></p>
            <small className="certainty">{d.certainty}. Gambar tokoh hanyalah referensi visual, bukan dokumentasi peristiwa.</small>
            <div className="connection"><span>Kaitan dengan dunia nyata</span><h2>{d.theme}</h2><p>{d.scene}</p></div>
            <div className="related">
              <small>Tokoh terkait, klik untuk lihat profilnya</small>
              <div>{timelineCharacters[index].map((id) => (
                <button key={id} className={id === c.id ? 'on' : ''} onClick={() => setSelectedId(id)}>
                  <Portrait character={byId[id]} thumb className="mini" /><span>{byId[id].name}</span>
                </button>))}</div>
            </div>
            <div className="nav-row">
              <button className="btn-ghost" disabled={index === 0} onClick={() => select(index - 1)}><Chevron dir="left" /> Sebelumnya</button>
              <button className="btn-ghost" disabled={index === 9} onClick={() => select(index + 1)}>Berikutnya <Chevron /></button>
              <button className="btn-primary" onClick={() => choose(c.id)}>Profil {c.name} <Arrow /></button>
            </div>
          </section>
        ) : (
          <section className="dossier">
            <span className="chip red">Profil karakter · Chapter {c.chapter}</span>
            <h1>{c.name}<span className="period">.</span></h1>
            <div className="meta-row"><div><small>Identitas</small><b>{c.experiment ? 'Experiment ' + c.experiment : 'Arsip karakter'}</b></div></div>
            <p className="lore">{c.role}</p>
            <p className="links"><a href={c.source} target="_blank" rel="noreferrer">Profil resmi MOB Entertainment <Arrow /></a></p>
            <div className="connection"><span>Referensi visual</span><h2>Potret resmi</h2><p>Gambar ditampilkan langsung dari laman resmi sebagai rujukan dokumenter, bukan hasil rekonstruksi.</p></div>
            <div className="nav-row">
              <button className="btn-ghost" disabled={at === 0} onClick={() => step(-1)}><Chevron dir="left" /> Sebelumnya</button>
              <button className="btn-ghost" disabled={at === gallery.length - 1} onClick={() => step(1)}>Berikutnya <Chevron /></button>
              <button className="btn-primary" onClick={() => { setMode('archive'); setSelectedId(timelineCharacters[index][0]) }}>Kembali ke timeline</button>
            </div>
          </section>
        )}
      </div>

      {mode === 'archive' ? (
        <div className="strip-wrap">
          <div className="strip-head"><span>Sepuluh arsip</span><span className="muted">Gunakan tombol panah kiri dan kanan</span></div>
          <div className="strip">
            {chapters.map((x, i) => (
              <button key={x.id} className={`strip-card ${i === index ? 'on' : ''}`} onClick={() => select(i)} aria-label={`Arsip ${x.id}: ${x.title}`}>
                <Photo src={media.artifact(i)} alt={`Artefak: ${x.artifact}`} /><b>{x.id}</b><span>{x.title}</span>
              </button>))}
          </div>
        </div>
      ) : (
        <div className="strip-wrap">
          <div className="strip-head">
            <span>Almanac karakter · {gallery.length} dari {characters.length}</span>
            <div className="filters">{['all', '01', '02', '03', '04', '05'].map((f) => (
              <button key={f} className={filter === f ? 'on' : ''} onClick={() => { setFilter(f); if (f !== 'all' && c.chapter !== f) { const first = characters.find((ch) => ch.chapter === f); if (first) setSelectedId(first.id) } }}>{f === 'all' ? 'Semua' : 'Ch ' + f}</button>))}</div>
          </div>
          <div className="strip">
            {gallery.map((ch) => (
              <button key={ch.id} className={`strip-card char ${c.id === ch.id ? 'on' : ''}`} onClick={() => choose(ch.id)} aria-label={`Karakter ${ch.name}`}>
                <Portrait character={ch} thumb /><span>{ch.name}</span><small>Ch {ch.chapter}</small>
              </button>))}
          </div>
        </div>
      )}
    </main>
  )
}
