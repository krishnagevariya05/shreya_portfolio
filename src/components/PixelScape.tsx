import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

// A tiny-pixel countryside along the bottom of the hero. It has no sky layer, so it sits
// straight on the page background, and tells four short chapters one after another:
//   morning walk -> spring blossoms -> rain -> rainbow -> winter aurora.
// A small pixel traveller walks through every chapter. Hover paints pixels in the
// cursor gradient (#FF8FC7 -> #FFC531).
type RGB = [number, number, number]
const PINK: RGB = [255, 143, 199]
const GOLD: RGB = [255, 197, 49]
const WHITE: RGB = [255, 252, 244]

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const smooth = (t: number) => { const k = clamp(t); return k * k * (3 - 2 * k) }
const mix = (a: RGB, b: RGB, t: number): RGB => {
  const k = clamp(t)
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]
}
const rgb = (c: RGB, k = 1) => `rgb(${Math.min(255, c[0] * k) | 0},${Math.min(255, c[1] * k) | 0},${Math.min(255, c[2] * k) | 0})`
const hash = (c: number, r: number) => (((c * 73856093) ^ (r * 19349663)) >>> 0) % 1000 / 1000
const rng = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }

type SceneId = 'morning' | 'spring' | 'rain' | 'rainbow' | 'winter'
type Scene = {
  id: SceneId
  hills: [RGB, RGB][]
  tree: [RGB, RGB]
  trunk: RGB
  roof: RGB
  tint: number
  window: RGB
  flowers: boolean
  pine?: boolean
  top: RGB // traveller's jumper
}

const SCENES: Scene[] = [
  { id: 'morning', hills: [[[176, 218, 184], [140, 196, 160]], [[128, 198, 140], [86, 164, 112]], [[100, 184, 112], [60, 138, 88]]], tree: [[28, 128, 128], [56, 160, 144]], trunk: [120, 84, 60], roof: [190, 62, 46], tint: 1, window: [170, 206, 232], flowers: true, top: [198, 58, 33] },
  { id: 'spring', hills: [[[196, 232, 170], [160, 214, 148]], [[156, 222, 136], [112, 194, 114]], [[128, 210, 112], [84, 172, 92]]], tree: [[240, 140, 184], [255, 196, 220]], trunk: [112, 78, 68], roof: [204, 92, 120], tint: 1, window: [170, 206, 232], flowers: true, top: [26, 74, 170] },
  { id: 'rain', hills: [[[178, 198, 200], [146, 174, 180]], [[138, 170, 172], [98, 142, 152]], [[112, 154, 154], [70, 118, 126]]], tree: [[36, 96, 104], [66, 128, 132]], trunk: [96, 74, 62], roof: [190, 62, 46], tint: 0.9, window: [255, 206, 120], flowers: false, top: [198, 58, 33] },
  { id: 'rainbow', hills: [[[190, 230, 178], [152, 210, 152]], [[150, 220, 146], [102, 190, 120]], [[120, 208, 118], [72, 168, 96]]], tree: [[36, 150, 112], [92, 192, 132]], trunk: [112, 82, 62], roof: [190, 62, 46], tint: 1, window: [170, 206, 232], flowers: true, top: [26, 74, 170] },
  { id: 'winter', hills: [[[196, 214, 240], [160, 186, 224]], [[178, 202, 236], [140, 170, 216]], [[160, 188, 228], [120, 154, 206]]], tree: [[30, 92, 82], [58, 126, 102]], trunk: [80, 60, 50], roof: [236, 242, 252], tint: 0.98, window: [255, 214, 130], flowers: false, pine: true, top: [26, 74, 170] },
]

const SCENE_MS = 14000
const FADE_MS = 2200
const FLOWER_COLORS: RGB[] = [PINK, GOLD, WHITE, [226, 84, 52]]

type Built = { ground: HTMLCanvasElement }

export default function PixelScape() {
  const wrap = useRef<HTMLDivElement>(null)
  const cv = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const canvas = cv.current!
    const ctx = canvas.getContext('2d')!
    let cols = 0, rows = 0, cell = 3, dpr = 1, raf = 0, visible = true
    let heat = new Float32Array(0)
    let tops: Int16Array[] = []
    let trees: { c: number; layer: number; h: number; rr: number }[] = []
    let houses: { c: number; wall: RGB }[] = []
    let blooms: { c: number; col: RGB }[] = []
    let flies: { x: number; y: number; ph: number; sp: number }[] = []
    const cache = new Map<number, Built>()
    let cur = 0, nxt = -1, sceneStart = performance.now(), fadeStart = 0
    let SA = 1

    const make = () => {
      const k = document.createElement('canvas')
      k.width = cols * cell * dpr
      k.height = rows * cell * dpr
      const x = k.getContext('2d')!
      x.setTransform(dpr, 0, 0, dpr, 0, 0)
      return { k, x }
    }

    // ---------- terrain (shared by every chapter so the traveller's path stays put)
    const buildTerrain = () => {
      const hill = (c: number, base: number, amp: number, hillsAcross: number, ph: number) => {
        const f = (Math.PI * 2 * hillsAcross) / cols
        const v = Math.round(rows * base - (Math.sin(c * f + ph) * amp + Math.sin(c * f * 2.3 + ph * 1.7) * amp * 0.4))
        return clamp(v, 4, rows - 3)
      }
      const defs: [number, number, number, number][] = [[0.64, rows * 0.07, 2.2, 1], [0.76, rows * 0.055, 3.2, 2.4], [0.88, rows * 0.04, 4.4, 4.1]]
      tops = defs.map(([b, a, n, p]) => {
        const arr = new Int16Array(cols)
        for (let c = 0; c < cols; c++) arr[c] = hill(c, b, a, n, p)
        return arr
      })
      const rand = rng(11)
      houses = [0.12, 0.46, 0.83].map((f, i) => ({ c: Math.round(cols * f + rand() * 8), wall: [[250, 232, 206], [255, 214, 190], [214, 228, 250]][i] as RGB }))
      trees = []
      for (let c = 5; c < cols - 5; c += 8 + Math.floor(rand() * 10)) {
        if (houses.some((h) => Math.abs(h.c - c) < 9)) continue
        trees.push({ c, layer: rand() < 0.55 ? 1 : 2, h: 5 + Math.floor(rand() * 4), rr: 3 })
      }
      blooms = []
      for (let c = 2; c < cols - 2; c += 3 + Math.floor(rand() * 4)) blooms.push({ c, col: FLOWER_COLORS[Math.floor(rand() * FLOWER_COLORS.length)] })
      flies = Array.from({ length: Math.max(8, Math.round(cols / 22)) }, () => ({ x: rand() * cols, y: rows * (0.6 + rand() * 0.25), ph: rand() * 6.28, sp: 0.6 + rand() * 0.8 }))
    }

    const size = () => {
      const b = wrap.current!.getBoundingClientRect()
      cell = innerWidth >= 1500 ? 4 : 3
      cols = Math.ceil(b.width / cell)
      rows = Math.max(36, Math.ceil(b.height / cell))
      dpr = Math.min(devicePixelRatio || 1, 2)
      canvas.width = cols * cell * dpr
      canvas.height = rows * cell * dpr
      canvas.style.width = `${cols * cell}px`
      canvas.style.height = `${rows * cell}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      heat = new Float32Array(cols * rows)
      cache.clear()
      buildTerrain()
    }

    // ---------- pre-rendered ground layer per chapter (no sky: it sits on the page)
    const px = (x: CanvasRenderingContext2D, c: number, r: number, color: string, a = 1) => {
      if (c < 0 || r < 0 || c >= cols || r >= rows) return
      x.globalAlpha = a
      x.fillStyle = color
      x.fillRect(c * cell, r * cell, cell - 1, cell - 1)
    }
    const renderGround = (s: Scene) => {
      const { k, x } = make()
      for (let c = 0; c < cols; c++) for (let r = tops[0][c]; r < rows; r++) {
        const layer = r >= tops[2][c] ? 2 : r >= tops[1][c] ? 1 : 0
        const depth = r - tops[layer][c]
        const col = mix(s.hills[layer][0], s.hills[layer][1], depth / Math.min(rows - tops[layer][c], 12))
        const edge = layer === 0 ? Math.min(1, 0.6 + depth * 0.14) : 1
        const bottom = smooth((rows - 1 - r) / (rows * 0.14)) // melts into the next section
        px(x, c, r, rgb(col, 0.95 + hash(c, r) * 0.08), edge * bottom)
      }
      houses.forEach((h) => {
        const base = tops[1][clamp(h.c, 0, cols - 1)]
        const wall = rgb(h.wall, s.tint)
        for (let dr = 0; dr < 5; dr++) for (let dc = 0; dc < 9; dc++) px(x, h.c + dc, base - 5 + dr, wall)
        for (let dr = 0; dr < 3; dr++) for (let dc = -1 + dr; dc < 10 - dr; dc++) px(x, h.c + dc, base - 8 + dr, rgb(s.roof, s.id === 'winter' ? 1 : s.tint))
        for (let dr = 0; dr < 2; dr++) for (let dc = 0; dc < 2; dc++) px(x, h.c + 1 + dc, base - 4 + dr, rgb(s.window))
        for (let dr = 0; dr < 3; dr++) px(x, h.c + 6, base - 3 + dr, rgb([110, 76, 56], s.tint))
        px(x, h.c + 7, base - 9, rgb([120, 90, 80], s.tint)); px(x, h.c + 7, base - 10, rgb([120, 90, 80], s.tint))
      })
      trees.forEach((t) => {
        const base = tops[t.layer][t.c]
        if (s.pine) {
          const tip = base - t.h - 4
          px(x, t.c, base - 2, rgb(s.trunk)); px(x, t.c, base - 1, rgb(s.trunk))
          for (let r = tip; r <= base - 3; r++) {
            const w = Math.floor((r - tip) * 0.42)
            for (let dc = -w; dc <= w; dc++) {
              const snow = hash(t.c + dc, r) < 0.22 && dc <= 0
              px(x, t.c + dc, r, snow ? 'rgb(246,250,255)' : rgb(mix(s.tree[0], s.tree[1], hash(t.c + dc, r) * 0.6 + (r - tip) / (t.h + 3) * 0.4)))
            }
          }
          return
        }
        for (let r = base - t.h + 2; r < base; r++) px(x, t.c, r, rgb(s.trunk))
        for (let dr = -Math.ceil(t.rr * 1.3); dr <= Math.ceil(t.rr * 1.3); dr++) for (let dc = -t.rr; dc <= t.rr; dc++) {
          if ((dc / t.rr) ** 2 + (dr / (t.rr * 1.3)) ** 2 > 1) continue
          const n = hash(t.c + dc, base + dr)
          px(x, t.c + dc, base - t.h + dr, rgb(mix(s.tree[0], s.tree[1], n + (-dc - dr) * 0.03)))
        }
      })
      if (s.flowers) blooms.forEach((b) => px(x, b.c, tops[2][b.c] + (hash(b.c, 3) < 0.5 ? 0 : 1), rgb(b.col)))
      return k
    }
    const get = (i: number): Built => {
      let b = cache.get(i)
      if (!b) {
        b = { ground: renderGround(SCENES[i]) }
        cache.set(i, b)
        if (cache.size > 3) for (const key of cache.keys()) if (key !== cur && key !== nxt && key !== i) { cache.delete(key); break }
      }
      return b
    }

    // ---------- per-frame drawing helpers
    const dot = (c: number, r: number, color: RGB | string, a = 1) => {
      c = Math.round(c); r = Math.round(r)
      if (c < 0 || r < 0 || c >= cols || r >= rows) return
      ctx.globalAlpha = a * SA
      ctx.fillStyle = typeof color === 'string' ? color : rgb(color)
      ctx.fillRect(c * cell, r * cell, cell - 1, cell - 1)
    }
    const sprite = (pat: string[], x: number, y: number, pal: Record<string, RGB>, a = 1) =>
      pat.forEach((row, ry) => [...row].forEach((ch, rx) => { if (pal[ch]) dot(x + rx, y + ry, pal[ch], a) }))
    const disc = (cx: number, cy: number, rad: number, col: (d: number) => RGB, a = 1) => {
      for (let r = Math.floor(cy - rad); r <= cy + rad; r++) for (let c = Math.floor(cx - rad); c <= cx + rad; c++) {
        const d = Math.hypot(c - cx, r - cy)
        if (d <= rad) dot(c, r, col(d / rad), a)
      }
    }
    const halo = (cx: number, cy: number, r0: number, r1: number, col: RGB, a: number) => {
      for (let r = Math.floor(cy - r1); r <= cy + r1; r++) for (let c = Math.floor(cx - r1); c <= cx + r1; c++) {
        const d = Math.hypot(c - cx, r - cy)
        if (d > r0 && d <= r1) dot(c, r, col, a * (1 - (d - r0) / (r1 - r0)))
      }
    }
    // clouds are a light sky-blue with a deeper underside so they read on the cream page
    const cloud = (cx: number, cy: number, s: number, col: RGB, a: number) => {
      const blobs: [number, number, number, number][] = [[-1.4, 0.3, 1.4, 0.7], [0, -0.2, 1.7, 0.95], [1.5, 0.3, 1.3, 0.65]]
      for (let r = Math.floor(cy - s); r <= cy + s * 0.6; r++) for (let c = Math.floor(cx - s * 3); c <= cx + s * 3; c++) {
        if (blobs.some(([bx, by, ba, bb]) => ((c - cx - bx * s) / (ba * s)) ** 2 + ((r - cy - by * s) / (bb * s)) ** 2 <= 1)) dot(c, r, r > cy + s * 0.25 ? mix(col, [120, 146, 200], 0.5) : col, a)
      }
    }
    const wrapX = (v: number, span: number, pad: number) => (((v % span) + span) % span) - pad
    const clouds = (n: number, ts: number, y0: number, col: RGB, a: number, sz: number, seed: number) =>
      Array.from({ length: n }, (_, i) => cloud(wrapX(i * seed + ts * (0.0009 + i * 0.0003), cols + 60, 30), rows * (y0 + i * 0.08), sz + (i % 2) * 0.9, col, a))
    const balloon = (cx: number, cy: number, A: RGB, B: RGB) => {
      for (let r = -5; r <= 3; r++) for (let c = -4; c <= 4; c++) {
        const w = r < 0 ? 4 : r < 2 ? 4 - r * 0.8 : 4 - (r - 1) * 1.1
        if (Math.abs(c) <= w) dot(cx + c, cy + r, Math.floor((c + 5) / 2) % 2 ? A : B)
      }
      dot(cx - 2, cy + 4, [90, 70, 60]); dot(cx + 2, cy + 4, [90, 70, 60])
      for (let c = -1; c <= 1; c++) for (let r = 5; r <= 6; r++) dot(cx + c, cy + r, [140, 92, 60])
    }
    const falling = (n: number, ts: number, spMin: number, spVar: number, sway: number, drift: number, cols2: RGB[], a: number, seed: number) => {
      for (let i = 0; i < n; i++) {
        const sp = spMin + hash(i, seed) * spVar
        const y = ((ts * sp + hash(i, seed + 1) * rows) % (rows + 4)) - 2
        const x = wrapX(hash(i, seed + 2) * cols + Math.sin(ts * 0.0012 + i) * sway + ts * drift * (0.5 + hash(i, seed + 3)), cols + 8, 4)
        dot(x, y, cols2[i % cols2.length], a)
      }
    }

    const BIRD = [['#...#', '.#.#.', '..#..'], ['..#..', '.#.#.', '#...#']]
    const walker = (ts: number) => {
      const wx = wrapX(ts * 0.011, cols + 24, 12)
      const c0 = Math.round(wx)
      return { c0, y0: tops[2][clamp(c0, 0, cols - 1)] - 8 }
    }
    const traveller = (ts: number, sc: Scene) => {
      const { c0, y0 } = walker(ts)
      const step = Math.floor(ts / 180) % 2
      const pal: Record<string, RGB> = { H: [34, 26, 30], S: [238, 188, 152], T: sc.top, L: [38, 40, 64] }
      sprite(['.HHH.', 'HSSSH', '.TTT.', 'TTTTT', '.TTT.', '.LLL.', step ? '.L.L.' : '.LLL.', step ? 'L...L' : '..L..'], c0 - 2, y0, pal)
      if (sc.id === 'morning') for (let r = 2; r < 5; r++) dot(c0 - 3, y0 + r, [26, 74, 170]) // backpack
      else if (sc.id === 'spring') { dot(c0 + 4, y0 + 3, PINK); dot(c0 + 5, y0 + 3, GOLD); dot(c0 + 4, y0 + 4, [90, 170, 100]) } // bouquet
      else if (sc.id === 'rain') { for (let r = 0; r < 2; r++) for (let c = -3 + r; c <= 3 - r; c++) dot(c0 + c, y0 - 3 + r, [198, 58, 33]); dot(c0 + 3, y0 - 1, [60, 60, 70]); for (let r = 0; r < 4; r++) dot(c0 + 3, y0 + r, [60, 60, 70]) } // umbrella
      else if (sc.id === 'winter') { for (let c = -2; c <= 2; c++) dot(c0 + c, y0 + 2, [214, 52, 52]); dot(c0 + 2, y0 + 3, [214, 52, 52]); dot(c0 + 2, y0 + 4, [214, 52, 52]) } // scarf
    }

    // ---------- one chapter
    const drawScene = (i: number, a: number, ts: number, phase: number) => {
      SA = a
      const sc = SCENES[i], g = get(i)
      const W = cols * cell, H = rows * cell
      const CLOUD: RGB = [198, 218, 246]

      // ----- sky-side story elements (hidden behind the hills)
      if (sc.id === 'morning') {
        const p = clamp(phase / 0.9)
        const sx = cols * (0.22 + 0.2 * p), sy = rows * 0.72 - Math.sin(p * Math.PI * 0.5) * rows * 0.42
        halo(sx, sy, 4, 9, [255, 214, 120], 0.4)
        disc(sx, sy, 4, (d) => mix([255, 205, 70], [255, 160, 70], d))
        clouds(3, ts, 0.18, CLOUD, 0.95, 2.4, 83)
        ;([[[226, 84, 52], [255, 214, 150]], [[58, 110, 214], [170, 200, 255]], [[236, 110, 160], [255, 200, 224]]] as RGB[][]).forEach((c2, n) => {
          const y = rows * 0.95 - ((ts * 0.0036 * (0.8 + n * 0.25) + n * 30) % (rows * 0.66))
          balloon(cols * (0.2 + n * 0.3) + Math.sin(ts * 0.0004 + n * 2) * 8 + ((ts * 0.0006 * (n + 1)) % 20), y, c2[0], c2[1])
        })
      } else if (sc.id === 'spring') {
        disc(cols * 0.8, rows * 0.3, 3.2, (d) => mix([255, 226, 120], [255, 190, 90], d))
        halo(cols * 0.8, rows * 0.3, 3.2, 8, [255, 220, 130], 0.4)
        clouds(3, ts, 0.2, [255, 214, 230], 0.95, 2.4, 120)
      } else if (sc.id === 'rain') {
        clouds(4, ts, 0.1, [120, 140, 176], 0.97, 3.2, 90)
      } else if (sc.id === 'rainbow') {
        const al = smooth(phase * 3.2) * (1 - smooth((phase - 0.85) * 6))
        const cx = cols * 0.5, cy = rows * 0.97, R = Math.min(rows * 0.62, cols * 0.3)
        const RB: RGB[] = [[226, 60, 60], [250, 140, 40], [250, 200, 40], [70, 180, 90], [60, 130, 230], [130, 80, 200]]
        RB.forEach((col, k) => {
          const rad = R - k * 1.7
          for (let t = 0; t <= Math.PI; t += 0.5 / rad) { const px2 = cx + Math.cos(t) * rad, py2 = cy - Math.sin(t) * rad; dot(px2, py2, col, 0.92 * al); dot(px2, py2 + 1, col, 0.92 * al) }
        })
        disc(cols * 0.12, rows * 0.28, 3.2, (d) => mix([255, 226, 120], [255, 190, 90], d))
        halo(cols * 0.12, rows * 0.28, 3.2, 8, [255, 220, 130], 0.4)
        clouds(3, ts, 0.16, [198, 218, 246], 0.95, 2.4, 140)
      } else {
        const BANDS: RGB[] = [[40, 190, 140], [60, 150, 230], [190, 90, 220]]
        BANDS.forEach((col, k) => {
          const pulse = 0.5 + 0.35 * Math.sin(ts * 0.0006 + k * 1.3)
          for (let c = 0; c < cols; c++) {
            const yc = rows * (0.22 + k * 0.08) + Math.sin(c * 0.045 + ts * 0.0004 + k * 1.7) * rows * 0.05
            for (let d = -3; d <= 3; d++) dot(c, yc + d, col, pulse * (1 - Math.abs(d) / 4) * 0.85)
          }
        })
      }

      ctx.globalAlpha = a
      ctx.drawImage(g.ground, 0, 0, W, H)

      // ----- foreground story elements
      if (sc.id === 'rain') {
        const n = Math.round(cols * 0.45)
        for (let i = 0; i < n; i++) {
          const x = (hash(i, 7) * cols + ts * 0.012) % cols
          const y = ((ts * (0.05 + hash(i, 8) * 0.03) + hash(i, 9) * rows) % rows)
          dot(x, y, [60, 100, 190], 0.85); dot(x - 0.4, y - 1, [60, 100, 190], 0.5)
        }
        for (let i = 0; i < 7; i++) { const t = ((ts * 0.002 + i * 0.37) % 1); const x = hash(i, 21) * cols, y = rows * 0.93; halo(x, y, t * 3, t * 3 + 1, [90, 130, 210], 0.6 * (1 - t)) }
        // lightning flash
        const fl = Math.sin(ts * 0.0007) > 0.985 ? 0.25 : 0
        if (fl) { ctx.globalAlpha = fl; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cols * cell, rows * cell) }
      } else if (sc.id === 'rainbow') {
        for (let i = 0; i < 14; i++) { const t = (ts * 0.0006 + hash(i, 5)) % 1; dot(hash(i, 6) * cols, rows * (0.55 + hash(i, 4) * 0.35), [120, 170, 240], Math.sin(t * Math.PI) * 0.8) }
      } else if (sc.id === 'spring') {
        falling(Math.round(cols * 0.28), ts, 0.006, 0.006, 5, 0.004, [[255, 140, 190], [255, 182, 214], [244, 120, 170]], 0.95, 5)
        const BF: RGB[] = [GOLD, [60, 130, 240], PINK]
        for (let b = 0; b < 3; b++) {
          const bx = wrapX(ts * 0.008 * (1 + b * 0.3) + b * 90, cols + 40, 20), by = rows * (0.5 + b * 0.1) + Math.sin(ts * 0.003 + b) * 4
          sprite(Math.floor(ts / 150 + b) % 2 ? ['#.#', '.#.'] : ['...', '###'], Math.round(bx), Math.round(by), { '#': BF[b] })
        }
      } else if (sc.id === 'winter') {
        falling(Math.round(cols * 0.55), ts, 0.004, 0.005, 4, 0.002, [[120, 156, 214], [168, 194, 236]], 0.95, 13)
        houses.forEach((h, hi) => {
          const base = tops[1][clamp(h.c, 0, cols - 1)]
          for (let k = 0; k < 3; k++) {
            const life = ((ts * 0.006 + k * 6 + hi * 4) % 14) / 14
            dot(h.c + 7 + Math.sin(ts * 0.002 + k + hi) * 1.5 + life * 3, base - 11 - life * 11, [150, 160, 190], 0.85 * (1 - life))
          }
        })
      }
    }

    const heatPaint = () => {
      ctx.globalAlpha = 1
      for (let i = 0; i < heat.length; i++) {
        const h = heat[i]
        if (h <= 0.03) { heat[i] = 0; continue }
        ctx.globalAlpha = Math.min(0.9, h)
        ctx.fillStyle = rgb(mix(GOLD, PINK, h))
        ctx.fillRect((i % cols) * cell, ((i / cols) | 0) * cell, cell - 1, cell - 1)
        heat[i] = h * 0.95
      }
      ctx.globalAlpha = 1
    }

    const frame = (ts: number) => {
      ctx.clearRect(0, 0, cols * cell, rows * cell)
      if (nxt < 0 && ts - sceneStart > SCENE_MS) { nxt = (cur + 1) % SCENES.length; fadeStart = ts }
      let who = cur
      const phase = clamp((ts - sceneStart) / SCENE_MS)
      if (nxt < 0) {
        drawScene(cur, 1, ts, phase)
      } else {
        const p = clamp((ts - fadeStart) / FADE_MS)
        drawScene(cur, 1 - p * 0.6, ts, phase)
        drawScene(nxt, p, ts, clamp((ts - fadeStart) / SCENE_MS))
        if (p > 0.5) who = nxt
        if (p >= 1) { cur = nxt; nxt = -1; sceneStart = fadeStart }
      }
      SA = 1
      traveller(ts, SCENES[who])
      heatPaint()
    }
    const loop = (ts: number) => { if (visible) frame(ts); raf = requestAnimationFrame(loop) }
    const still = () => { ctx.clearRect(0, 0, cols * cell, rows * cell); drawScene(0, 1, 30000, 0.5); SA = 1; traveller(30000, SCENES[0]) }

    size()
    if (reduce) still(); else raf = requestAnimationFrame(loop)

    const ro = new ResizeObserver(() => { size(); if (reduce) still() })
    ro.observe(wrap.current!)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(canvas)

    const move = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect()
      const c = Math.floor((e.clientX - b.left) / cell), r = Math.floor((e.clientY - b.top) / cell)
      const R = 6
      for (let dr = -R; dr <= R; dr++) for (let dc = -R; dc <= R; dc++) {
        const cc = c + dc, rr = r + dr
        if (cc < 0 || rr < 0 || cc >= cols || rr >= rows) continue
        const v = 1 - Math.hypot(dc, dr) / (R + 0.5)
        if (v > 0) heat[rr * cols + cc] = Math.max(heat[rr * cols + cc], v)
      }
    }
    if (!reduce) canvas.addEventListener('pointermove', move)

    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); canvas.removeEventListener('pointermove', move) }
  }, [reduce])

  return (
    <div ref={wrap} className="relative mt-auto h-[25svh] min-h-[170px] w-full overflow-hidden">
      <canvas ref={cv} className="absolute bottom-0 left-0 block" role="img"
        aria-label="Animated pixel countryside telling four short chapters: a morning walk, spring blossoms, golden hour and a winter aurora. Move the pointer over it to paint pixels." />
    </div>
  )
}
