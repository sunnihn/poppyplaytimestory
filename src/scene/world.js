// Dunia 3D isometrik Playcare. Semua bentuk dibuat dari kode (kotak, silinder, kerucut), tanpa foto.
// Koordinat dunia: bidang 100 x 100, titik (0,0) di pojok. Kamera melihat dari sisi +x dan +z.
import * as THREE from 'three'

export const SIZE = 100
const HUB = [66, 52]

/* Titik penting. h = tinggi bangunan, dipakai untuk menaruh pin tepat di atas atap. */
export const SPOTS = {
  factory: { x: 20, z: 22, h: 9 },
  lab: { x: 14, z: 50, h: 8 },
  shelf: { x: 18, z: 80, h: 10 },
  game: { x: 44, z: 88, h: 6 },
  toy: { x: 46, z: 34, h: 7 },
  home: { x: 66, z: 26, h: 10 },
  school: { x: 88, z: 44, h: 8 },
  counsel: { x: 46, z: 70, h: 8 },
  play: { x: 84, z: 72, h: 12 },
  central: { x: HUB[0], z: HUB[1], h: 8 },
}
/* Posisi pin sepuluh arsip. Urutan sama dengan chapters di data.js. */
export const CHAPTER_SPOTS = [
  SPOTS.factory, SPOTS.toy, SPOTS.home, SPOTS.lab, { ...SPOTS.home, x: 74, z: 31, h: 6 },
  SPOTS.game, SPOTS.shelf, SPOTS.play, SPOTS.central, { x: 32, z: 40, h: 3 },
]

const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.82, metalness: 0.03, ...o })
const rng = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646

export function createWorld() {
  const scene = new THREE.Scene()
  const glow = []        // bahan jendela: menyala saat malam
  const clouds = []
  const pickable = []    // grup bangunan yang bisa diklik
  const P = (x, z) => [x - SIZE / 2, z - SIZE / 2]

  const windowMat = () => { const m = mat(0xffd58a, { emissive: 0xffb347, emissiveIntensity: 0.05 }); glow.push(m); return m }
  const WIN = windowMat()
  const add = (parent, geo, material, x, y, z, o = {}) => {
    const m = new THREE.Mesh(geo, material)
    m.position.set(x, y, z); m.castShadow = o.cast !== false; m.receiveShadow = true
    if (o.rot) m.rotation.set(...o.rot)
    parent.add(m); return m
  }
  const box = (g, w, h, d, material, x, y, z) => add(g, new THREE.BoxGeometry(w, h, d), material, x, y + h / 2, z)
  const roof = (g, w, d, h, material, y, x = 0, z = 0) => {
    const r = add(g, new THREE.ConeGeometry(Math.hypot(w, d) / 2, h, 4), material, x, y + h / 2, z, { rot: [0, Math.PI / 4, 0] })
    r.scale.set(w / Math.hypot(w, d) * 1.414, 1, d / Math.hypot(w, d) * 1.414); return r
  }
  const windows = (g, w, d, y0, rows, cols, size = 0.9) => {
    const geo = new THREE.BoxGeometry(size, size * 1.2, 0.12)
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      add(g, geo, WIN, -w / 2 + ((c + 0.5) * w) / cols, y0 + r * 2.4, d / 2 + 0.05, { cast: false })
      add(g, geo, WIN, w / 2 + 0.05, y0 + r * 2.4, -d / 2 + ((c + 0.5) * d) / cols, { cast: false }).rotation.y = Math.PI / 2
    }
  }
  const place = (id, spot, build) => {
    const g = new THREE.Group()
    const [x, z] = P(spot.x, spot.z); g.position.set(x, 0, z)
    build(g); g.userData = { id, baseY: 0 }
    scene.add(g); pickable.push(g); return g
  }

  /* ---------- Tanah, jalan, air ---------- */
  const grass = mat(0x5f9a4a), soil = mat(0x6b4a33), dirt = mat(0xb48a58, { side: THREE.DoubleSide })
  const ground = new THREE.Mesh(new THREE.BoxGeometry(SIZE, 4, SIZE), [soil, soil, grass, soil, soil, soil])
  ground.position.y = -2; ground.receiveShadow = true; scene.add(ground)

  const road = (x1, z1, x2, z2, w = 3.6) => {
    const [ax, az] = P(x1, z1), [bx, bz] = P(x2, z2), len = Math.hypot(bx - ax, bz - az)
    const m = add(scene, new THREE.BoxGeometry(len, 0.16, w), dirt, (ax + bx) / 2, 0.08, (az + bz) / 2, { cast: false })
    m.rotation.y = -Math.atan2(bz - az, bx - ax)
  }
  const [hx, hz] = P(...HUB)
  const ring = add(scene, new THREE.RingGeometry(11.6, 15.4, 56), dirt, hx, 0.1, hz, { cast: false, rot: [-Math.PI / 2, 0, 0] })
  void ring
  ;[SPOTS.toy, SPOTS.home, SPOTS.school, SPOTS.play, SPOTS.counsel].forEach((s) => road(HUB[0], HUB[1], s.x, s.z + 4))
  ;[[20, 28, 28, 46], [14, 52, 28, 47], [28, 46, 52, 52], [18, 78, 28, 48], [44, 84, 28, 48]].forEach((r) => road(...r))
  const pond = add(scene, new THREE.CylinderGeometry(5.5, 5.5, 0.3, 32), mat(0x4aa3d8, { roughness: 0.2, metalness: 0.2 }), P(30, 62)[0], 0.15, P(30, 62)[1], { cast: false })
  void pond

  /* ---------- Bangunan ---------- */
  place('factory', SPOTS.factory, (g) => {
    const brick = mat(0xa5472f), dark = mat(0x4a3a36)
    box(g, 16, 7, 10, brick, 0, 0, 0)
    for (let i = 0; i < 3; i++) add(g, new THREE.BoxGeometry(5, 2.4, 10.4), dark, -5.3 + i * 5.3, 8.2, 0, { rot: [0, 0, 0] }).scale.set(1, 1, 1)
    add(g, new THREE.CylinderGeometry(1.1, 1.5, 15, 14), mat(0x8c3a28), 6, 7.5, -2)
    box(g, 4.4, 4, 0.2, mat(0x2a2220), 0, 0, 5.1)
    add(g, new THREE.TorusGeometry(1.6, 0.35, 8, 14), mat(0xd9a441), 5, 4, 5.2, { cast: false })
    windows(g, 16, 10, 3.6, 1, 4)
  })
  place('lab', SPOTS.lab, (g) => {
    box(g, 12, 6, 10, mat(0xd4dde6), 0, 0, 0)
    box(g, 12.4, 1.6, 10.4, mat(0x5aa9e6, { emissive: 0x2a6fd0, emissiveIntensity: 0.1 }), 0, 6, 0)
    add(g, new THREE.CylinderGeometry(1.8, 1.8, 7, 18), mat(0x9ec9e6, { transparent: true, opacity: 0.85 }), 4, 3.5, 6.4)
    add(g, new THREE.CylinderGeometry(1.4, 1.4, 5, 18), mat(0x9ec9e6, { transparent: true, opacity: 0.85 }), -1, 2.5, 6.4)
    windows(g, 12, 10, 2.2, 1, 3)
  })
  place('shelf', SPOTS.shelf, (g) => {
    const wood = mat(0x8a5a35), cols = [0xf13b4f, 0x4c9cff, 0xf2c14e, 0x6fcf97, 0xb36bff]
    for (let r = 0; r < 4; r++) {
      box(g, 14, 0.5, 4, wood, 0, r * 2.6, 0)
      for (let i = 0; i < 6; i++) box(g, 1.6, 1.6 + ((i + r) % 3) * 0.3, 1.8, mat(cols[(i + r) % 5]), -5.6 + i * 2.2, r * 2.6 + 0.5, 0)
    }
    box(g, 0.6, 10.4, 4, wood, -7, 0, 0); box(g, 0.6, 10.4, 4, wood, 7, 0, 0)
  })
  place('game', SPOTS.game, (g) => {
    box(g, 14, 4, 8, mat(0x6f4bd8), 0, 0, 0); box(g, 14.4, 0.8, 8.4, mat(0xf2c14e), 0, 4, 0)
    add(g, new THREE.TorusGeometry(3.4, 0.45, 10, 28), mat(0xf13b4f, { emissive: 0xf13b4f, emissiveIntensity: 0.15 }), 0, 7.4, 0, { rot: [0, 0, 0] })
    ;[-4, 0, 4].forEach((x, i) => box(g, 2, 2.6, 1.4, mat([0x4c9cff, 0x6fcf97, 0xf13b4f][i]), x, 0, 4.6))
  })
  place('toy', SPOTS.toy, (g) => {
    box(g, 10, 5.5, 7, mat(0xc9704a), 0, 0, 0); box(g, 10.8, 0.8, 7.8, mat(0x7a3f2c), 0, 5.5, 0)
    roof(g, 10.4, 7.4, 2.4, mat(0x9c3a2c), 6.3)
    box(g, 11, 1.2, 1.4, mat(0xf2c14e), 0, 3.1, 4.2)
    ;[-3, 0, 3].forEach((x, i) => box(g, 1.6, 1.6, 1.6, mat([0xf13b4f, 0x4c9cff, 0x6fcf97][i]), x, 0, 5.2))
    windows(g, 10, 7, 1.6, 1, 3)
  })
  place('home', SPOTS.home, (g) => {
    const wall = mat(0xe3c9a0), tile = mat(0x7a2f3a)
    box(g, 9, 7, 7, wall, -6, 0, 0); roof(g, 9.6, 7.6, 3.6, tile, 7, -6, 0)
    box(g, 9, 5.5, 7, mat(0xd7b88e), 5.5, 0, 0); roof(g, 9.6, 7.6, 3.2, tile, 5.5, 5.5, 0)
    box(g, 2.6, 13, 2.6, mat(0xc9ab80), 0, 0, -1); roof(g, 3.2, 3.2, 2.8, tile, 13, 0, -1)
    windows(g, 9, 7, 1.8, 2, 3)
  })
  place('school', SPOTS.school, (g) => {
    box(g, 12, 4.6, 8, mat(0x9a4b36), 0, 0, 0); roof(g, 12.6, 8.6, 2.6, mat(0x45566b), 4.6)
    box(g, 3.2, 8.6, 3.2, mat(0xb15a43), 0, 0, -0.6); roof(g, 3.8, 3.8, 2.4, mat(0x45566b), 8.6, 0, -0.6)
    add(g, new THREE.CylinderGeometry(0.7, 0.7, 0.3, 14), mat(0xf6f1de), 0, 7, 1.12, { rot: [Math.PI / 2, 0, 0], cast: false })
    windows(g, 12, 8, 1.6, 1, 4)
  })
  place('counsel', SPOTS.counsel, (g) => {
    const stone = mat(0xe8e0d0)
    box(g, 14, 5.8, 8, stone, 0, 0, 0); box(g, 15, 0.8, 9, mat(0xcfc6b4), 0, 5.8, 0)
    for (let i = 0; i < 6; i++) add(g, new THREE.CylinderGeometry(0.4, 0.45, 5.8, 10), stone, -5 + i * 2, 2.9, 4.8)
    const ped = add(g, new THREE.CylinderGeometry(0, 6.4, 2.2, 3), stone, 0, 7.9, 4.6, { rot: [0, Math.PI / 2, 0] }); ped.scale.set(1, 1, 0.6)
    for (let i = 0; i < 3; i++) box(g, 10 - i, 0.4, 1.2, mat(0xcfc6b4), 0, i * 0.4, 5.9 - i * 0.5)
    windows(g, 14, 8, 2.4, 1, 5, 0.8)
  })
  place('play', SPOTS.play, (g) => {
    const n = 14
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, s = (Math.PI * 2) / n
      add(g, new THREE.CylinderGeometry(0, 8.4, 5.2, 1, 1, false, a, s), mat(i % 2 ? 0xf6f1de : 0xe48a3b), 0, 10.2, 0)
      add(g, new THREE.CylinderGeometry(8.4, 7.4, 5.2, 1, 1, true, a, s), mat(i % 2 ? 0xf6f1de : 0xe48a3b, { side: THREE.DoubleSide }), 0, 5.6, 0)
    }
    add(g, new THREE.CylinderGeometry(0.15, 0.15, 3, 8), mat(0xffffff), 0, 14.4, 0)
    add(g, new THREE.BoxGeometry(2.4, 1.4, 0.15), mat(0xf13b4f), 1.3, 15.2, 0, { cast: false })
    add(g, new THREE.CylinderGeometry(7, 7, 3.2, 28), mat(0xf2c14e), 0, 1.6, 0)
    box(g, 2.8, 2.4, 0.3, mat(0x3b2a2a), 0, 0, 7.1)
    add(g, new THREE.TorusGeometry(3.2, 0.9, 10, 30), mat(0x6fcf97), 8, 1, 4, { rot: [Math.PI / 2, 0, 0] })
  })
  place('central', SPOTS.central, (g) => {
    const stone = mat(0xcdbfa6), ivy = mat(0x4f8a3c), fur = mat(0xd8cdbd)
    add(g, new THREE.CylinderGeometry(7.6, 8.2, 2, 30), stone, 0, 1, 0)
    add(g, new THREE.CylinderGeometry(6.6, 6.8, 0.8, 30), ivy, 0, 2.4, 0)
    add(g, new THREE.CylinderGeometry(4.4, 4.8, 3, 24), stone, 0, 3.9, 0)
    add(g, new THREE.CylinderGeometry(4.6, 4.6, 0.7, 24), ivy, 0, 5.6, 0)
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2
      const c = new THREE.Group(); c.position.set(Math.cos(a) * 2.8, 6, Math.sin(a) * 2.8); c.rotation.y = -a
      add(c, new THREE.SphereGeometry(0.9, 12, 10), fur, 0, 1.1, 0); add(c, new THREE.SphereGeometry(0.62, 12, 10), fur, 0, 2.3, 0)
      add(c, new THREE.ConeGeometry(0.28, 0.6, 4), fur, -0.32, 3.0, 0); add(c, new THREE.ConeGeometry(0.28, 0.6, 4), fur, 0.32, 3.0, 0)
      g.add(c)
    }
  })

  /* ---------- Pohon dan lampu ---------- */
  const rand = rng(7)
  const keep = Object.values(SPOTS)
  const treeG = new THREE.ConeGeometry(2.1, 5, 7), crownG = new THREE.SphereGeometry(2.3, 10, 8), trunkG = new THREE.CylinderGeometry(0.4, 0.5, 2, 6)
  const trunk = mat(0x6b4a33), greens = [mat(0x3f7f3a), mat(0x4f9444), mat(0x2f6b3b)]
  for (let i = 0, n = 0; i < 400 && n < 64; i++) {
    const x = 4 + rand() * 92, z = 4 + rand() * 92
    if (keep.some((s) => Math.hypot(s.x - x, s.z - z) < 11)) continue
    const dh = Math.hypot(x - HUB[0], z - HUB[1]); if (dh < 20) continue
    if (Math.hypot(x - 30, z - 62) < 8) continue
    const [wx, wz] = P(x, z), s = 0.8 + rand() * 0.7, t = new THREE.Group()
    t.position.set(wx, 0, wz); t.scale.setScalar(s)
    add(t, trunkG, trunk, 0, 1, 0)
    if (n % 2) add(t, treeG, greens[n % 3], 0, 4.4, 0); else add(t, crownG, greens[n % 3], 0, 3.8, 0)
    scene.add(t); n++
  }

  /* ---------- Awan ---------- */
  const cloudMat = mat(0xffffff, { roughness: 1 })
  for (let i = 0; i < 7; i++) {
    const c = new THREE.Group(); const [cx, cz] = P(10 + rand() * 80, 10 + rand() * 80)
    c.position.set(cx, 22 + rand() * 8, cz)
    for (let k = 0; k < 4; k++) add(c, new THREE.SphereGeometry(2.2 + rand() * 1.6, 12, 10), cloudMat, k * 2.4 - 3.6, rand(), rand() * 1.4, { cast: false })
    c.userData = { y: c.position.y, ph: rand() * 6, sp: 0.4 + rand() * 0.4 }
    scene.add(c); clouds.push(c)
  }
  scene.userData.cloudMat = cloudMat

  /* ---------- Cahaya ---------- */
  const hemi = new THREE.HemisphereLight(0xffffff, 0x6b7a5a, 1)
  const sun = new THREE.DirectionalLight(0xffffff, 2)
  sun.position.set(60, 90, 40); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048)
  Object.assign(sun.shadow.camera, { left: -80, right: 80, top: 80, bottom: -80, near: 1, far: 260 }); sun.shadow.bias = -0.0006
  scene.add(hemi, sun)

  const setTheme = (night) => {
    hemi.color.set(night ? 0x7f9ae8 : 0xffffff); hemi.groundColor.set(night ? 0x2a3556 : 0x7e8c64); hemi.intensity = night ? 1.7 : 1.15
    sun.color.set(night ? 0x8fa8ff : 0xfff1d6); sun.intensity = night ? 1.3 : 2.3
    glow.forEach((m) => { m.emissiveIntensity = night ? 1.5 : 0.05 })
    cloudMat.color.set(night ? 0x8a9bc4 : 0xffffff)
    grass.color.set(night ? 0x3d7050 : 0x5f9a4a); dirt.color.set(night ? 0x8a7258 : 0xb48a58)
  }
  const world = (spot) => { const [x, z] = P(spot.x, spot.z); return new THREE.Vector3(x, spot.h + 2.6, z) }
  return { scene, clouds, pickable, setTheme, world, P }
}
