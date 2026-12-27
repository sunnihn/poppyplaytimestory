// Semua foto lokal ada di src/assets. Vite memberi URL final (tertanam penuh pada build standalone).
const files = import.meta.glob('./assets/**/*.webp', { eager: true, query: '?url', import: 'default' })
const get = (p) => files['./assets/' + p]
const two = (n) => String(n).padStart(2, '0')

export const media = {
  campus: get('campus.webp'),            // diorama tematik orisinal (10 arsip)
  artifact: (i) => get(`artifacts/${two(i + 1)}.webp`),   // artefak tiap arsip
  eventShot: (i) => get(`crops/event-${two(i + 1)}.webp`), // potongan diorama di sekitar pin arsip
}
