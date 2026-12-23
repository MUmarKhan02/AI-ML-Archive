import { useMemo } from 'react'

// Decorative isometric diagram of an ML pipeline: input tile, stacked network layers, attention
// matrix, a latent-space manifold with clusters, and a loss landscape. Generated in code, no data.
const B = '#5AA2FF', V = '#8B5CF6', C = '#7FD1FF'
const rng = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647
const g = (x, y, a, b, w) => Math.exp(-((x - a) ** 2 + (y - b) ** 2) / w)
const manifold = (x, y) => 0.55 * g(x, y, -0.5, -0.4, 0.12) + 0.5 * g(x, y, 0.55, 0.1, 0.1) + 0.45 * g(x, y, 0.05, 0.65, 0.1) + 0.08 * Math.sin(3 * x) * Math.cos(3 * y)
const loss = (x, y) => 0.75 * Math.min(1, x * x + y * y) + 0.06 * Math.sin(5 * x) * Math.cos(5 * y)
const proj = (cx, cy, s, hs) => (x, y, z) => [cx + (x - y) * s, cy + (x + y) * s * 0.5 - z * hs]
const fmt = (p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)
const surface = (f, pr, N) => {
  const line = (fixed, axis) => 'M' + Array.from({ length: N + 1 }, (_, k) => { const t = -1 + (2 * k) / N, x = axis ? fixed : t, y = axis ? t : fixed; return fmt(pr(x, y, f(x, y))) }).join('L')
  return Array.from({ length: N + 1 }, (_, i) => { const t = -1 + (2 * i) / N; return [line(t, 0), line(t, 1)] }).flat()
}
const panel = (ox, oy, w, h, sh) => (u, v) => [ox + w * u, oy - sh * u + h * v]
const poly = (P) => [P(0, 0), P(1, 0), P(1, 1), P(0, 1)].map(fmt).join(' ')

export default function NeuralGraphic({ className = '' }) {
  const d = useMemo(() => {
    const r = rng(11), layers = Array.from({ length: 5 }, (_, i) => panel(70 + i * 52, 300 - i * 30, 38, 92, 19))
    const node = (i, j) => layers[i](0.5, (j + 0.5) / 6)
    const edges = []
    for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) for (let k = 0; k < 6; k++) if (Math.abs(j - k) <= 2) edges.push([node(i, j), node(i + 1, k), i])
    const pr = proj(480, 170, 62, 60)
    const clusters = [[-0.5, -0.4, V], [0.55, 0.1, C], [0.05, 0.65, B]].map(([a, b, col]) => ({
      col, c: pr(a, b, manifold(a, b) + 0.05),
      dots: Array.from({ length: 16 }, () => { const x = a + (r() - 0.5) * 0.34, y = b + (r() - 0.5) * 0.34; return pr(x, y, manifold(x, y) + 0.04) }),
    }))
    const tile = panel(14, 318, 40, 84, 20)
    const slabs = [0, 1, 2].map((k) => panel(24 + k * 10, 158 - k * 9, 46, 30, 23))
    const lp = proj(548, 372, 30, 30)
    return {
      layers, node, edges, clusters, tile, slabs,
      mPaths: surface(manifold, pr, 13), lPaths: surface(loss, lp, 9),
      floor: [pr(-1, -1, 0), pr(1, -1, 0), pr(1, 1, 0), pr(-1, 1, 0)].map(fmt).join(' '),
      lossDot: lp(0, 0, loss(0, 0)),
      attn: Array.from({ length: 36 }, (_, n) => { const i = n % 6, j = (n / 6) | 0; return Math.abs(i - j) === 0 ? 0.9 : r() < 0.18 ? 0.5 : 0.12 }),
    }
  }, [])
  const L = (x, y, t) => <text x={x} y={y} fill="#8D9BC2" fontSize="9.5" className="font-mono" textAnchor="middle">{t}</text>
  return (
    <svg viewBox="0 0 640 440" className={className} role="img" aria-label="Illustration of a neural network pipeline: input, stacked layers, attention, latent space and loss landscape">
      <style>{`.flow{stroke-dasharray:3 9;animation:fl 2.4s linear infinite}@keyframes fl{to{stroke-dashoffset:-48}}@media (prefers-reduced-motion:reduce){.flow{animation:none}}`}</style>
      <defs><radialGradient id="ng-halo" cx=".55" cy=".45"><stop offset="0" stopColor="#7C5CFF" stopOpacity=".28" /><stop offset=".6" stopColor="#2F6BFF" stopOpacity=".1" /><stop offset="1" stopColor="#2F6BFF" stopOpacity="0" /></radialGradient></defs>
      <ellipse cx="330" cy="225" rx="320" ry="210" fill="url(#ng-halo)" />

      {/* input tile */}
      <g>{Array.from({ length: 25 }, (_, n) => { const i = n % 5, j = (n / 5) | 0; const P = d.tile
        return <polygon key={n} points={[P(i / 5, j / 5), P((i + 1) / 5, j / 5), P((i + 1) / 5, (j + 1) / 5), P(i / 5, (j + 1) / 5)].map(fmt).join(' ')} fill={`hsl(${215 + ((n * 37) % 60)},65%,${28 + ((n * 13) % 30)}%)`} opacity=".85" stroke="#050A1C" strokeWidth=".6" /> })}</g>
      {[1, 3, 4].map((j) => <line key={j} x1={d.tile(1, (j + 0.5) / 6)[0]} y1={d.tile(1, (j + 0.5) / 6)[1]} x2={d.node(0, j)[0]} y2={d.node(0, j)[1]} stroke={B} strokeOpacity=".4" />)}

      {/* feature tensors */}
      {d.slabs.map((P, k) => <g key={k}><polygon points={poly(P)} fill={B} fillOpacity=".1" stroke={B} strokeOpacity=".7" /><polyline points={[P(0.5, 0), P(0.5, 1)].map(fmt).join(' ')} stroke={B} strokeOpacity=".35" /><polyline points={[P(0, 0.5), P(1, 0.5)].map(fmt).join(' ')} stroke={B} strokeOpacity=".35" /></g>)}
      {L(58, 118, 'Feature tensors')}

      {/* attention matrix */}
      <g transform="translate(135 112)">{d.attn.map((o, n) => <rect key={n} x={(n % 6) * 9} y={((n / 6) | 0) * 9} width="8" height="8" fill={o > 0.8 ? V : B} opacity={o} />)}</g>
      {L(162, 104, 'Multi-head attention')}
      <line x1="162" y1="170" x2="196" y2="228" stroke={B} strokeOpacity=".45" strokeDasharray="2 3" />

      {/* layers */}
      {d.edges.map(([a, b, i], n) => <line key={n} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={i > 1 ? V : B} strokeOpacity=".22" strokeWidth=".7" />)}
      {d.layers.map((P, i) => <g key={i}><polygon points={poly(P)} fill={i > 2 ? V : B} fillOpacity={0.07 + i * 0.025} stroke={i > 2 ? V : B} strokeOpacity=".6" />
        {[0, 1, 2, 3, 4, 5].map((j) => <circle key={j} cx={d.node(i, j)[0]} cy={d.node(i, j)[1]} r="2.4" fill={i > 2 ? '#B9A4FF' : '#BCD6FF'} />)}</g>)}

      {/* manifold */}
      <polygon points={d.floor} fill={B} fillOpacity=".05" stroke={B} strokeOpacity=".4" />
      <g fill="none" stroke={B} strokeOpacity=".4" strokeWidth=".7">{d.mPaths.map((p, i) => <path key={i} d={p} />)}</g>
      {d.clusters.map((c, i) => <g key={i}>
        <circle cx={c.c[0]} cy={c.c[1]} r="16" fill={c.col} fillOpacity=".18" />
        {c.dots.map((p, n) => <circle key={n} cx={p[0]} cy={p[1]} r={n % 5 ? 1.5 : 2.3} fill={c.col} />)}</g>)}
      {L(440, 62, 'Latent manifold')}

      {/* flows from last layer into clusters */}
      {d.clusters.flatMap((c, i) => [0, 1].map((k) => { const s = d.layers[4](1, 0.3 + i * 0.22 + k * 0.08), e = [c.c[0] + k * 6 - 3, c.c[1] + k * 4]
        const path = `M${fmt(s)} C${s[0] + 80} ${s[1]} ${e[0] - 90} ${e[1] + 30} ${fmt(e)}`
        return <g key={`${i}${k}`}><path d={path} fill="none" stroke={c.col} strokeOpacity=".3" /><path d={path} fill="none" stroke={c.col} strokeWidth="1.6" strokeLinecap="round" className="flow" style={{ animationDelay: `${-(i * 0.7 + k * 0.4)}s` }} /></g> }))}

      {/* loss landscape */}
      <g fill="none" stroke={V} strokeOpacity=".5" strokeWidth=".7">{d.lPaths.map((p, i) => <path key={i} d={p} />)}</g>
      <circle cx={d.lossDot[0]} cy={d.lossDot[1]} r="9" fill={C} fillOpacity=".2" /><circle cx={d.lossDot[0]} cy={d.lossDot[1]} r="2.6" fill="#DDEBFF" />
      {L(548, 424, 'Loss landscape')}
    </svg>
  )
}