// Remove o fundo do logotipo (gradiente azul) e gera PNG/WebP com transparência.
import sharp from 'sharp'
import { fileURLToPath } from 'node:url'
const src = fileURLToPath(new URL('../public/img/logo.webp', import.meta.url))
const out = (n) => fileURLToPath(new URL(`../public/img/${n}`, import.meta.url))
const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true })
const { width: W, height: H } = info
const px = (i) => [data[i * 3], data[i * 3 + 1], data[i * 3 + 2]]

// 1) fundo estimado: gradiente suave -> grade 40x40 com média só dos pixels "de fundo"
const G = 40, cw = W / G, ch = H / G
const lum = (p) => 0.3 * p[0] + 0.59 * p[1] + 0.11 * p[2]
let isBg = new Uint8Array(W * H)
for (let i = 0; i < W * H; i++) isBg[i] = lum(px(i)) < 90 && px(i)[2] < 160 ? 1 : 0
const cell = Array.from({ length: G * G }, () => [0, 0, 0, 0])
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const i = y * W + x; if (!isBg[i]) continue
  const c = cell[Math.floor(y / ch) * G + Math.floor(x / cw)], p = px(i)
  c[0] += p[0]; c[1] += p[1]; c[2] += p[2]; c[3]++
}
const grid = cell.map((c) => (c[3] ? [c[0] / c[3], c[1] / c[3], c[2] / c[3]] : null))
// preenche células vazias (onde há texto) com vizinhas, repetindo
for (let k = 0; k < 20; k++) for (let gy = 0; gy < G; gy++) for (let gx = 0; gx < G; gx++) {
  if (grid[gy * G + gx]) continue
  const ns = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => grid[(gy + dy) * G + gx + dx]).filter((v, j) => v && gx + [1, -1, 0, 0][j] >= 0 && gx + [1, -1, 0, 0][j] < G && gy + [0, 0, 1, -1][j] >= 0 && gy + [0, 0, 1, -1][j] < G)
  if (ns.length) grid[gy * G + gx] = [0, 1, 2].map((c) => ns.reduce((s, v) => s + v[c], 0) / ns.length)
}
const bgAt = (x, y) => {
  const fx = Math.min(G - 1.001, Math.max(0, x / cw - 0.5)), fy = Math.min(G - 1.001, Math.max(0, y / ch - 0.5))
  const x0 = Math.floor(fx), y0 = Math.floor(fy), tx = fx - x0, ty = fy - y0
  return [0, 1, 2].map((c) => {
    const g = (a, b) => (grid[b * G + a] || grid[y0 * G + x0])[c]
    return (g(x0, y0) * (1 - tx) + g(x0 + 1, y0) * tx) * (1 - ty) + (g(x0, y0 + 1) * (1 - tx) + g(x0 + 1, y0 + 1) * tx) * ty
  })
}

// 2) cor do texto: branco nas 2 linhas grandes, azul na legenda (estimada)
let bs = [0, 0, 0], bn = 0
for (let y = 490; y < 530; y++) for (let x = 150; x < 650; x++) {
  const p = px(y * W + x), b = bgAt(x, y)
  if (p[2] - b[2] > 60 && p[0] - b[0] > 20) { bs[0] += p[0]; bs[1] += p[1]; bs[2] += p[2]; bn++ }
}
const blue = [50, 120, 190] // azul da legenda do logo (levemente mais claro p/ legibilidade no fundo escuro)
const WHITE = [255, 255, 255]

// 3) alpha por projeção sobre (cor do texto - fundo)
const rgba = Buffer.alloc(W * H * 4)
let minX = W, maxX = 0, minY = H, maxY = 0
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const p = px(y * W + x), b = bgAt(x, y), F = y < 475 ? WHITE : blue
  const d = [0, 1, 2].map((c) => F[c] - b[c])
  let a = [0, 1, 2].reduce((s, c) => s + (p[c] - b[c]) * d[c], 0) / [0, 1, 2].reduce((s, c) => s + d[c] * d[c], 0)
  a = a < 0.06 ? 0 : a > 0.96 ? 1 : a
  const o = (y * W + x) * 4
  rgba[o] = F[0]; rgba[o + 1] = F[1]; rgba[o + 2] = F[2]; rgba[o + 3] = Math.round(a * 255)
  if (a > 0.3) { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y) }
}
const pad = 12
const box = { left: Math.max(0, minX - pad), top: Math.max(0, minY - pad), width: Math.min(W, maxX + pad) - Math.max(0, minX - pad), height: Math.min(H, maxY + pad) - Math.max(0, minY - pad) }
const img = sharp(rgba, { raw: { width: W, height: H, channels: 4 } }).extract(box)
await img.clone().png().toFile(out('logo-transparente.png'))
await img.clone().resize({ width: 600 }).webp({ quality: 90, alphaQuality: 100 }).toFile(out('logo-transparente.webp'))
console.log('blue', blue.map(Math.round), box)
