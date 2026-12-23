import useLightImage from '../lib/useLightImage'

// Abstract placeholder art for project cards. Replace with a real image via `thumbnail:` in frontmatter.
export default function Thumb({ kind }) {
  const s = { fill: 'none', stroke: '#5AA2FF', strokeWidth: 1.2 }
  return (
    <svg viewBox="0 0 300 170" className="w-full h-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      {kind === 'mri' && [0, 1, 2].map((i) => <g key={i} transform={`translate(${50 + i * 100} 85)`} {...s}>
        <ellipse rx="40" ry="52" opacity=".9" /><ellipse rx="32" ry="42" opacity=".5" /><ellipse rx="22" ry="30" opacity=".3" />
        <path d="M0-40V40" opacity=".4" /><path d={`M-28 ${-6 + i * 4}Q0 ${12 - i * 6} 28 ${-6 + i * 4}`} opacity=".4" /></g>)}
      {kind === 'grid' && Array.from({ length: 18 }, (_, i) => <rect key={i} x={20 + (i % 6) * 43} y={22 + Math.floor(i / 6) * 43} width="38" height="38"
        fill={`hsl(${215 + ((i * 37) % 60)},60%,${22 + ((i * 13) % 26)}%)`} opacity=".85" />)}
      {kind === 'basket' && <g>
        {[[70, 55, '#5AA2FF'], [150, 105, '#8B5CF6'], [235, 55, '#7FD1FF']].flatMap(([cx, cy, c], k) => Array.from({ length: 9 }, (_, i) =>
          <circle key={`${k}-${i}`} cx={cx + Math.cos(i * 2.4 + k) * (12 + (i % 3) * 9)} cy={cy + Math.sin(i * 2.4 + k) * (10 + (i % 3) * 7)} r="3.2" fill={c} opacity=".85" />))}
        <circle cx="52" cy="135" r="26" {...s} strokeDasharray="3 4" opacity=".5" />
        {Array.from({ length: 6 }, (_, i) => <circle key={`d${i}`} cx={52 + Math.cos(i * 2.1) * (6 + (i % 3) * 7)} cy={135 + Math.sin(i * 2.1) * (5 + (i % 3) * 6)} r="2.6" fill="#5AA2FF" opacity=".25" />)}</g>}
      {kind === 'chart' && <g {...s}><path d="M15 150H285" opacity=".25" /><path d="M15 120L45 95L70 108L100 70L130 85L160 50L190 75L220 40L250 58L285 30" />
        <path d="M15 135L50 122L80 128L110 104L140 112L170 94L200 102L230 82L260 92L285 74" stroke="#8B5CF6" opacity=".85" /></g>}
      {kind === 'docs' && <g {...s}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${70 + i * 52} ${40 + (i % 2) * 14})`}><rect width="46" height="62" opacity={0.9 - i * 0.2} />
        <path d="M8 14H38M8 24H38M8 34H28" opacity=".5" /></g>)}<path d="M40 140Q150 105 260 140" opacity=".6" /></g>}
      {!['mri', 'grid', 'docs', 'basket', 'chart'].includes(kind) && <g {...s}><circle cx="150" cy="85" r="40" /><circle cx="150" cy="85" r="18" opacity=".5" /></g>}
    </svg>
  )
}
// Chart-style thumbnails (light background) are shown in dark mode and always fit whole; photos and dark art fill the frame.
export function Visual({ p }) {
  const light = useLightImage(p.thumbnail)
  const fit = p.thumbnailFit || (light ? 'contain' : 'cover')
  return <div className="relative w-full h-full bg-gradient-to-b from-signal/25 to-violet/15 overflow-hidden">
    {p.thumbnail
      ? <img src={p.thumbnail} alt="" loading="lazy" className={`w-full h-full transition-opacity duration-200 ${light === null ? 'opacity-0' : ''} ${fit === 'contain' ? 'object-contain p-2' : 'object-cover'} ${light ? 'dark-chart' : ''}`} />
      : <Thumb kind={p.visual} />}</div>
}