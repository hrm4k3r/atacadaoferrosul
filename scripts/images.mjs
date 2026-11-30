import sharp from 'sharp'
import { fileURLToPath } from 'node:url'
const root = fileURLToPath(new URL('../../', import.meta.url))
const out = fileURLToPath(new URL('../public/img/', import.meta.url))
const jobs = [
  // [origem, destino, largura]
  ['9.jpeg', 'hero', 1400], ['8.jpeg', 'galeria-1', 1000], ['4.jpeg', 'galeria-2', 1000],
  ['5.jpeg', 'galeria-3', 1000], ['1.jpeg', 'galeria-4', 1000], ['3.jpeg', 'galeria-5', 1000],
  ['recortes/01-metalon.jpg', 'metalon', 700], ['recortes/02-perfil-u.jpg', 'perfil-u', 700],
  ['recortes/03-cantoneira.jpg', 'cantoneira', 700], ['recortes/04-tubos-de-ferro.jpg', 'tubos', 700],
  ['recortes/05-telhas.jpg', 'telhas', 700], ['recortes/06-vergalhao.jpg', 'vergalhao', 700],
  ['recortes/07-tela-soldada.jpg', 'tela-soldada', 700], ['recortes/08-calhas.jpg', 'calhas', 700],
  ['recortes/09-cadeira-marelli-usada.jpg', 'cadeira', 700],
]
for (const [src, name, w] of jobs) {
  await sharp(root + src).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 74 }).toFile(`${out}${name}.webp`)
}
