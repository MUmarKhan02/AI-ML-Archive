import { useEffect, useRef } from 'react'

// Fixed full-screen canvas: drifting neural network with energy pulses that travel along
// connections and chain-fire through neighbouring nodes. Decorative only.
const A = '90,162,255' // accent
const S = '124,92,255' // signal blue

export default function NeuralBackground() {
  const ref = useRef(null)

  useEffect(() => {
    const c = ref.current, ctx = c.getContext('2d')
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let w, h, L, nodes = [], pulses = [], raf = 0, last = 0, spawn = 0, resizeT, surge = null, surgeT = 5

    const init = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2)
      w = innerWidth; h = innerHeight; L = Math.min(170, Math.max(110, w / 9))
      c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(110, Math.max(35, (w * h) / 14000)))
      nodes = Array.from({ length: n }, () => {
        const z = Math.random() // depth: far (0) to near (1)
        const sp = 0.06 + z * 0.14, a = Math.random() * 6.283
        return { x: Math.random() * w, y: Math.random() * h, z, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 0.8 + z * 1.8, glow: 0 }
      })
      pulses = []; surge = null
    }

    const near = (i) => nodes.reduce((o, n, j) => (j !== i && Math.hypot(n.x - nodes[i].x, n.y - nodes[i].y) < L ? (o.push(j), o) : o), [])
    const fire = (a, gen) => {
      const nb = near(a); if (!nb.length || pulses.length > 60) return
      pulses.push({ a, b: nb[(Math.random() * nb.length) | 0], t: 0, gen })
    }

    // Rare "surge": a bright signal that races through a chain of connected nodes across the whole screen.
    const makeSurge = () => {
      const [dx, dy] = [[1, 0], [-1, 0], [0, 1], [0, -1]][(Math.random() * 4) | 0]
      const dim = dx ? w : h, along = (n) => n.x * dx + n.y * dy
      const adj = nodes.map((_, i) => near(i))
      const order = nodes.map((_, i) => i).sort((a, b) => along(nodes[a]) - along(nodes[b]))
      let best = null, bestSpan = 0
      for (const st of order.slice(0, 8)) { // try a few start nodes on the entry edge
        const prev = new Map([[st, -1]]), q = [st]; let far = st
        for (let k = 0; k < q.length; k++) { // breadth-first search through connected nodes
          const c = q[k]; if (along(nodes[c]) > along(nodes[far])) far = c
          for (const j of adj[c]) if (!prev.has(j)) { prev.set(j, c); q.push(j) }
        }
        const path = []; for (let c = far; c !== -1; c = prev.get(c)) path.push(c)
        path.reverse()
        const span = along(nodes[far]) - along(nodes[st])
        if (path.length >= 6 && span > bestSpan) { best = path; bestSpan = span }
        if (bestSpan > dim * 0.6) break
      }
      return best ? { path: best, s: 0, k: 0 } : null
    }
    const geom = (sg) => { const pts = sg.path.map((i) => nodes[i]), cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y)); return { pts, cum } }
    const TRAIL = 320

    const step = (dt) => {
      for (const n of nodes) {
        n.x += n.vx * dt * 60; n.y += n.vy * dt * 60; n.glow = Math.max(0, n.glow - dt * 1.4)
        if (n.x < -30) n.x = w + 30; else if (n.x > w + 30) n.x = -30
        if (n.y < -30) n.y = h + 30; else if (n.y > h + 30) n.y = -30
      }
      if (surge) {
        const { cum } = geom(surge); surge.s += dt * 1100
        while (surge.k < surge.path.length && cum[surge.k] <= surge.s) nodes[surge.path[surge.k++]].glow = 1.5
        if (surge.s - TRAIL > cum[cum.length - 1]) surge = null
      } else if ((surgeT -= dt) < 0) { surge = makeSurge(); surgeT = surge ? 15 + Math.random() * 14 : 3 }
      if ((spawn -= dt) < 0) { spawn = 0.35 + Math.random() * 0.8; fire((Math.random() * nodes.length) | 0, 0) }
      pulses = pulses.filter((p) => {
        const a = nodes[p.a], b = nodes[p.b], len = Math.hypot(b.x - a.x, b.y - a.y)
        if (len > L * 1.15) return false
        p.t += (dt * (190 + b.z * 90)) / Math.max(len, 1)
        if (p.t < 1) return true
        b.glow = 1
        if (p.gen < 5) for (let k = 0; k < 2; k++) if (Math.random() < 0.7) fire(p.b, p.gen + 1)
        return false
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.lineWidth = 1
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y)
        if (d > L) continue
        const depth = (a.z + b.z) / 2, al = (1 - d / L) * (0.05 + depth * 0.11) + (a.glow + b.glow) * 0.1
        ctx.strokeStyle = `rgba(${A},${al})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
      }
      for (const n of nodes) {
        ctx.fillStyle = `rgba(${A},${0.15 + n.z * 0.3 + n.glow * 0.55})`
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r * (1 + n.glow * 0.8), 0, 6.283); ctx.fill()
        if (n.glow > 0.05) { ctx.fillStyle = `rgba(${S},${n.glow * 0.16})`; ctx.beginPath(); ctx.arc(n.x, n.y, n.r * 7, 0, 6.283); ctx.fill() }
      }
      for (const p of pulses) {
        const a = nodes[p.a], b = nodes[p.b], x = a.x + (b.x - a.x) * p.t, y = a.y + (b.y - a.y) * p.t
        const t0 = Math.max(0, p.t - 0.14), tx = a.x + (b.x - a.x) * t0, ty = a.y + (b.y - a.y) * t0
        ctx.strokeStyle = `rgba(${A},.55)`; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(x, y); ctx.stroke()
        ctx.fillStyle = `rgba(${S},.18)`; ctx.beginPath(); ctx.arc(x, y, 7, 0, 6.283); ctx.fill()
        ctx.fillStyle = 'rgba(214,226,255,.9)'; ctx.beginPath(); ctx.arc(x, y, 1.8, 0, 6.283); ctx.fill()
      }
    }

    const drawSurge = () => {
      if (!surge) return
      const { pts, cum } = geom(surge), s = surge.s, total = cum[cum.length - 1]
      ctx.lineCap = 'round'
      for (let i = 1; i < pts.length; i++) {
        const a = Math.max(cum[i - 1], s - TRAIL), b = Math.min(cum[i], s)
        if (b <= a) continue
        const len = cum[i] - cum[i - 1] || 1, ta = (a - cum[i - 1]) / len, tb = (b - cum[i - 1]) / len, al = 1 - (s - (a + b) / 2) / TRAIL
        const x1 = pts[i - 1].x + (pts[i].x - pts[i - 1].x) * ta, y1 = pts[i - 1].y + (pts[i].y - pts[i - 1].y) * ta
        const x2 = pts[i - 1].x + (pts[i].x - pts[i - 1].x) * tb, y2 = pts[i - 1].y + (pts[i].y - pts[i - 1].y) * tb
        ctx.strokeStyle = `rgba(${S},${al * 0.3})`; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke()
        ctx.strokeStyle = `rgba(220,232,255,${al * 0.95})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke()
      }
      if (s <= total) {
        let i = 1; while (i < cum.length - 1 && cum[i] < s) i++
        const t = (s - cum[i - 1]) / (cum[i] - cum[i - 1] || 1), x = pts[i - 1].x + (pts[i].x - pts[i - 1].x) * t, y = pts[i - 1].y + (pts[i].y - pts[i - 1].y) * t
        ctx.fillStyle = `rgba(${S},.25)`; ctx.beginPath(); ctx.arc(x, y, 18, 0, 6.283); ctx.fill()
        ctx.fillStyle = `rgba(${A},.4)`; ctx.beginPath(); ctx.arc(x, y, 8, 0, 6.283); ctx.fill()
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, 2.8, 0, 6.283); ctx.fill()
      }
    }

    const loop = (ts) => { const dt = Math.min(0.05, (ts - last) / 1000 || 0); last = ts; step(dt); draw(); drawSurge(); raf = requestAnimationFrame(loop) }
    const start = () => { if (!reduce && !raf) { last = performance.now(); raf = requestAnimationFrame(loop) } }
    const stop = () => { cancelAnimationFrame(raf); raf = 0 }
    const onVis = () => (document.hidden ? stop() : start())
    const onResize = () => { clearTimeout(resizeT); resizeT = setTimeout(() => { init(); if (reduce) draw() }, 150) }

    init(); draw(); start()
    document.addEventListener('visibilitychange', onVis); addEventListener('resize', onResize)
    return () => { stop(); clearTimeout(resizeT); document.removeEventListener('visibilitychange', onVis); removeEventListener('resize', onResize) }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="fixed inset-0 w-full h-full -z-10 pointer-events-none" />
}