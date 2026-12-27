import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { createWorld, SPOTS } from './world'

/* Peta 3D isometrik. Pin adalah tombol HTML biasa yang posisinya dihitung dari koordinat dunia tiap frame,
   jadi tetap bisa difokus dengan keyboard dan dibaca pembaca layar. */
const AZ0 = Math.PI / 4, EL = 0.62, VIEW_H = 96

export default function Playcare3D({ theme, pins, focus, lift, onPickBuilding, children }) {
  const host = useRef(null), pinEls = useRef({}), api = useRef({})
  const [ok, setOk] = useState(true)
  api.current.pins = pins; api.current.lift = lift; api.current.focus = focus; api.current.pick = onPickBuilding

  useEffect(() => {
    const el = host.current
    let renderer
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }) } catch { setOk(false); return }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping
    el.prepend(renderer.domElement)
    const world = createWorld(); api.current.world = world
    const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -400, 600)
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const st = { az: AZ0, tx: 0, tz: 0, zoom: 1, taz: AZ0, ttx: 0, ttz: 0, tzoom: 1, drag: null, moved: 0, hover: null }
    api.current.st = st

    const size = () => {
      const w = el.clientWidth, h = el.clientHeight; renderer.setSize(w, h, false)
      const asp = w / h, vh = Math.max(VIEW_H, 128 / asp); cam.userData = { vh, asp }
      cam.left = (-vh * asp) / 2; cam.right = (vh * asp) / 2; cam.top = vh / 2; cam.bottom = -vh / 2; cam.updateProjectionMatrix()
    }
    size(); const ro = new ResizeObserver(size); ro.observe(el)

    const ray = new THREE.Raycaster(), ptr = new THREE.Vector2()
    const hit = (e) => {
      const r = renderer.domElement.getBoundingClientRect()
      ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ptr, cam)
      const h = ray.intersectObjects(world.pickable, true)[0]; let o = h && h.object
      while (o && !o.userData.id) o = o.parent
      return o || null
    }
    const cv = renderer.domElement
    cv.style.touchAction = 'none'
    cv.onpointerdown = (e) => { st.drag = { x: e.clientX, az: st.taz }; st.moved = 0; cv.setPointerCapture(e.pointerId) }
    cv.onpointermove = (e) => {
      if (st.drag) { const dx = e.clientX - st.drag.x; st.moved = Math.max(st.moved, Math.abs(dx)); st.taz = Math.max(AZ0 - 0.9, Math.min(AZ0 + 0.9, st.drag.az - dx * 0.006)); return }
      const o = hit(e); st.hover = o; cv.style.cursor = o && api.current.pick ? 'pointer' : 'grab'
    }
    cv.onpointerup = (e) => { const was = st.drag; st.drag = null; if (was && st.moved < 5) { const o = hit(e); if (o && api.current.pick) api.current.pick(o.userData.id) } }
    cv.ondblclick = () => { st.taz = AZ0 }
    cv.onpointerleave = () => { st.hover = null }

    const v = new THREE.Vector3(), t0 = performance.now(); let raf, visible = true
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting }); io.observe(el)
    const loop = (now) => {
      raf = requestAnimationFrame(loop); if (!visible || document.hidden) return
      const f = api.current.focus, k = calm ? 1 : 0.085
      if (f) { const [fx, fz] = world.P(f.x, f.z); st.ttx = fx; st.ttz = fz; st.tzoom = f.zoom || 1.9 } else { st.ttx = 0; st.ttz = 0; st.tzoom = 1 }
      st.az += (st.taz - st.az) * k; st.tx += (st.ttx - st.tx) * k; st.tz += (st.ttz - st.tz) * k; st.zoom += (st.tzoom - st.zoom) * k
      cam.zoom = st.zoom; cam.updateProjectionMatrix()
      cam.position.set(st.tx + Math.sin(st.az) * Math.cos(EL) * 220, Math.sin(EL) * 220, st.tz + Math.cos(st.az) * Math.cos(EL) * 220)
      cam.lookAt(st.tx, 0, st.tz)
      const tt = (now - t0) / 1000
      if (!calm) world.clouds.forEach((c) => { c.position.y = c.userData.y + Math.sin(tt * c.userData.sp + c.userData.ph) * 1.2; c.position.x += 0.004 })
      world.pickable.forEach((g) => { const want = st.hover === g || api.current.lift === g.userData.id ? 0.9 : 0; g.position.y += (want - g.position.y) * 0.18 })
      renderer.render(world.scene, cam)
      const w = el.clientWidth, h = el.clientHeight
      for (const p of api.current.pins) {
        const node = pinEls.current[p.key]; if (!node) continue
        v.copy(world.world(p.spot)); if (p.dx) v.x += p.dx; if (p.dz) v.z += p.dz
        v.project(cam); node.style.transform = `translate3d(${((v.x + 1) / 2) * w}px, ${((1 - v.y) / 2) * h}px, 0)`
      }
    }
    raf = requestAnimationFrame(loop)
    api.current.ready = true
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); renderer.dispose(); renderer.domElement.remove() }
  }, [])

  useEffect(() => { api.current.world && api.current.world.setTheme(theme !== 'day') }, [theme, ok])

  if (!ok) return <div className="world3d nogl">{children}<p className="nogl-note">Perangkat ini belum mendukung WebGL, jadi peta 3D tidak bisa ditampilkan.</p></div>
  return (
    <div className="world3d" ref={host}>
      {pins.map((p) => (
        <div key={p.key} className="pin3d" ref={(n) => { pinEls.current[p.key] = n }}>
          <button className={`pin ${p.kind === 'place' ? 'place' : ''} ${p.hov ? 'hov' : ''} ${p.sel ? 'sel' : ''} ${p.dim ? 'dim' : ''}`}
            style={{ '--pin': p.color, '--zoom': 1 }} aria-label={p.label} aria-pressed={!!p.sel}
            onMouseEnter={p.onEnter} onMouseLeave={p.onLeave} onFocus={p.onEnter} onBlur={p.onLeave} onClick={p.onClick}>
            <span className="pin-ring" /><span className="pin-core">{p.text}</span><span className="pin-tip">{p.label}</span>{p.kind === 'place' && <span className="pin-name">{p.label}</span>}
          </button>
        </div>
      ))}
      {children}
    </div>
  )
}
export { SPOTS }
