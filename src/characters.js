export * from './characterList.js'

// Foto lokal (opsional). Taruh file di src/assets/characters/<id>.webp lalu id-nya otomatis dipakai lebih dulu.
// Urutan sumber foto: file lokal, lalu gambar resmi di situs MOB Entertainment, lalu kartu cadangan.
const localFiles = import.meta.glob('./assets/characters/*.{webp,png,jpg}', { eager: true, query: '?url', import: 'default' })
export const localPortrait = (id) => {
  const hit = Object.keys(localFiles).find((k) => k.split('/').pop().replace(/\.\w+$/, '') === id)
  return hit ? localFiles[hit] : null
}
