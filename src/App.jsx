import { useState } from 'react'
import { useKeys, useTheme } from './hooks'
import Header from './components/Header'
import MapSheet from './components/MapSheet'
import AlmanacSheet from './components/AlmanacSheet'
import SourcesModal from './components/SourcesModal'

export default function App() {
  const [theme, toggleTheme] = useTheme()
  const [sheet, setSheet] = useState(0)
  const [active, setActive] = useState(null)
  const [hover, setHover] = useState(null)
  const [modal, setModal] = useState(false)

  const select = (i) => { setActive(i); setHover(null) }
  const reset = () => { setActive(null); setHover(null) }
  const changeSheet = (s) => { if (s === 1 && active === null) setActive(0); setSheet(s); setHover(null) }
  const open = () => changeSheet(1)

  useKeys((e) => {
    if (modal) return
    if (e.key === 'Escape') { sheet === 1 ? setSheet(0) : reset() }
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') setActive((i) => Math.max(0, Math.min(9, (i ?? 0) + (e.key === 'ArrowRight' ? 1 : -1))))
  }, [sheet, modal])

  return (
    <div className="app">
      <div className="bg-blobs" aria-hidden="true"><i /><i /><i /></div>
      <Header sheet={sheet} setSheet={changeSheet} showSources={() => setModal(true)} theme={theme} toggleTheme={toggleTheme} />
      {sheet === 0
        ? <MapSheet theme={theme} active={active} hover={hover} setHover={setHover} select={select} reset={reset} open={open} />
        : <AlmanacSheet index={active ?? 0} select={select} back={() => setSheet(0)} />}
      <footer className="foot"><span>Proyek fan tidak resmi, tidak berafiliasi dengan MOB Entertainment.</span><span>Tanpa data karangan: semua tanggal dan tautan bersumber.</span></footer>
      {modal && <SourcesModal close={() => setModal(false)} />}
    </div>
  )
}
