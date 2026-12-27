import { useState } from 'react'
import { chapters, places, releases } from '../data'
import { media } from '../media'
import { Arrow, Chevron, Photo } from './Common'
import Playcare3D from '../scene/Playcare3D'
import { CHAPTER_SPOTS, SPOTS } from '../scene/world'

const MODES = {
  map: { label: 'Peta 3D', badge: 'Peta 3D orisinal', foot: 'Seret untuk memutar, klik dua kali untuk mengembalikan' },
  archive: { label: '10 arsip', badge: 'Sepuluh arsip di peta', foot: 'Seret untuk memutar, klik dua kali untuk mengembalikan' },
}

/* ---------- Indeks sepuluh arsip (kanan) ---------- */
function ArchiveRail({ active, hover, setHover, select, open }) {
  return (
    <aside className="panel rail">
      <div className="panel-head"><h2>Indeks arsip</h2><span className="chip">10 berkas</span></div>
      <div className="rail-list">
        {chapters.map((d, i) => (
          <button key={d.id} className={`rail-row ${active === i ? 'sel' : ''} ${hover === i ? 'hov' : ''}`}
            onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} onClick={() => select(i)}>
            <Photo className="rail-thumb" src={media.artifact(i)} alt={`Artefak: ${d.artifact}`} />
            <span className="rail-text"><b>{d.id}. {d.title}</b><small>{d.era}</small></span>
            <Chevron />
          </button>
        ))}
      </div>
      {active !== null
        ? <button className="btn-primary wide" onClick={open}>Buka arsip {chapters[active].id} <Arrow /></button>
        : <p className="rail-note">Pilih satu arsip, peta akan ikut bergerak ke lokasinya.</p>}
    </aside>
  )
}

/* ---------- Kartu fokus di atas peta ---------- */
function FocusCard({ chosen, d, open, goChapter }) {
  if (chosen) {
    const linked = chosen.chapter != null ? chapters[chosen.chapter] : null
    return (
      <div className="focus-card" key={chosen.id}>
        <span className="fc-icon" aria-hidden="true">{chosen.name[0]}</span>
        <div className="fc-body">
          <b>{chosen.name}</b>
          <span>{chosen.detail}</span>
          {linked && <button className="link-chip" onClick={() => goChapter(chosen.chapter)}>Terhubung ke arsip {linked.id}: {linked.title}</button>}
        </div>
      </div>
    )
  }
  if (d) {
    const i = chapters.indexOf(d)
    return (
      <div className="focus-card" key={'a' + d.id}>
        <Photo className="fc-thumb art" src={media.artifact(i)} alt={`Artefak: ${d.artifact}`} />
        <div className="fc-body">
          <b>{d.id}. {d.title}</b>
          <span>{d.location} · {d.theme}</span>
        </div>
        <button className="btn-primary" onClick={open}>Buka</button>
      </div>
    )
  }
  return null
}

/* ---------- Sheet 01 ---------- */
export default function MapSheet({ active, hover, setHover, select, reset, open, theme }) {
  const [view, setView] = useState('map')
  const [place, setPlace] = useState(null)
  const d = active !== null ? chapters[active] : null
  const current = hover !== null ? chapters[hover] : d
  const M = MODES[view]
  const isArchive = view === 'archive'
  const chosen = !isArchive ? places.find((p) => p.id === place) || null : null
  const spot = isArchive ? (d ? CHAPTER_SPOTS[active] : null) : chosen ? SPOTS[chosen.id] : null
  const focus = spot ? { x: spot.x, z: spot.z, zoom: 2 } : null

  const switchView = (v) => { setView(v); setPlace(null); reset() }
  const pickChapter = (i) => { select(i); setPlace(null); setView('archive') }
  const pickPlace = (p) => { setPlace(p.id); if (p.chapter != null) select(p.chapter); else reset() }
  const clear = () => { setPlace(null); reset() }
  const pickBuilding = (id) => {
    const pl = places.find((p) => p.id === id)
    if (!isArchive && pl) return pickPlace(pl)
    const i = CHAPTER_SPOTS.findIndex((s) => s === SPOTS[id])
    if (i >= 0) pickChapter(i)
  }

  const pins = isArchive
    ? chapters.map((c, i) => ({
      key: 'c' + c.id, spot: CHAPTER_SPOTS[i], text: c.id, label: c.title, color: c.color,
      hov: hover === i, sel: active === i, dim: active !== null && active !== i,
      onEnter: () => setHover(i), onLeave: () => setHover(null), onClick: () => select(i),
    }))
    : places.map((p) => ({
      key: 'p' + p.id, spot: SPOTS[p.id], kind: 'place', text: '✦', label: p.name, sel: p.id === place, onClick: () => pickPlace(p),
    }))

  return (
    <main className="sheet map-layout">
      <section className="main-col">
        <div className="hero">
          <div>
            <p className="eyebrow"><i className="dot" /> {isArchive && d ? `Arsip ${d.id}` : 'Chapter 3 · Deep Sleep'}</p>
            <h1>{isArchive && d ? d.title : <>Jelajahi <em>Playcare</em></>}</h1>
            <p className="lead">{isArchive && d ? `${d.era} · ${d.theme}` : chosen ? chosen.name : 'Pilih lokasi di peta, atau lompat ke salah satu dari sepuluh arsip sejarah Playtime Co.'}</p>
          </div>
          {(focus || d) && <button className="btn-ghost" onClick={clear}>Perkecil peta</button>}
        </div>

        <div className="tabs" role="tablist" style={{ '--n': 2, '--i': Object.keys(MODES).indexOf(view) }}>
          <span className="tabs-thumb" />
          {Object.entries(MODES).map(([k, m]) => <button key={k} role="tab" aria-selected={view === k} className={view === k ? 'on' : ''} onClick={() => switchView(k)}>{m.label}</button>)}
        </div>

        <div className={`stage v-${view} ${focus ? 'zoomed' : ''}`} style={{ '--accent': current?.color || '#ED2947' }}>
          <Playcare3D theme={theme} pins={pins} focus={focus} lift={chosen ? chosen.id : null} onPickBuilding={pickBuilding} />
          <div className="stage-chip"><i className="dot" /> {M.badge}</div>
          {isArchive && <div className="stage-count">{d ? d.id : '--'}<small>/10</small></div>}
          <FocusCard chosen={chosen} d={isArchive ? d : null} open={open} goChapter={pickChapter} />
          <div className="stage-foot"><span>{M.foot}</span><span>{focus ? 'Mode fokus' : 'Pilih lokasi'}</span></div>
        </div>

        <div className="release-row">
          {releases.map((r) => (
            <a key={r.n} href={r.url} target="_blank" rel="noreferrer" title={r.scope}>
              <b>Chapter {r.n}</b><span>{r.title}</span><small>{r.date}</small>
            </a>))}
        </div>
        <p className="foot-note">Tanggal rilis di atas resmi dan dunia nyata. Periode bertanda * di arsip berasal dari kronologi komunitas, jadi tetap dua hal yang terpisah.</p>
      </section>
      <ArchiveRail active={active} hover={hover} setHover={setHover} select={pickChapter} open={open} />
    </main>
  )
}
