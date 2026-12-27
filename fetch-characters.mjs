// Unduh potret karakter dari halaman resmi lalu simpan ke src/assets/characters/<id>.<ext>.
// Sumber: https://poppyplaytime.com/pages/meet-the-characters
// Jalankan di komputer yang punya internet:  npm run fetch:characters
// Sesudah itu `npm run build:standalone` menanam semua foto ke dalam satu HTML.
import { mkdir, writeFile } from 'node:fs/promises'
import { characters } from '../src/characterList.js'

const out = new URL('../src/assets/characters/', import.meta.url)
const headers = { 'user-agent': 'Mozilla/5.0 PlaycareArchive-fan-project', referer: 'https://poppyplaytime.com/pages/meet-the-characters' }
const ext = { 'image/png': 'png', 'image/webp': 'webp', 'image/jpeg': 'jpg' }
await mkdir(out, { recursive: true })

/* Ambil gambar og:image dari halaman profil, kalau gagal pakai alamat potret di characterList.js. */
async function findImage(c) {
  try {
    const html = await (await fetch(c.source, { headers })).text()
    const m = html.match(/property=["']og:image["'][^>]*content=["']([^"']+)/i) || html.match(/content=["']([^"']+)["'][^>]*property=["']og:image["']/i)
    if (m) return new URL(m[1].replace(/&amp;/g, '&'), c.source).href
  } catch { /* lanjut ke cadangan */ }
  return c.portrait
}

let ok = 0
for (const c of characters) {
  try {
    const res = await fetch(await findImage(c), { headers })
    if (!res.ok) throw new Error('HTTP ' + res.status)
    const type = (res.headers.get('content-type') || '').split(';')[0]
    await writeFile(new URL(`${c.id}.${ext[type] || 'png'}`, out), Buffer.from(await res.arrayBuffer()))
    console.log('ok    ', c.name); ok++
  } catch (e) { console.log('gagal ', c.name, '-', e.message) }
}
console.log(`\n${ok}/${characters.length} potret tersimpan di src/assets/characters`)
