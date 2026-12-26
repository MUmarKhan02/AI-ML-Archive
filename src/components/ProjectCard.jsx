import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Github, FileText } from 'lucide-react'
import { Visual } from './Thumb'
import { CategoryBadge, TypeChip, ctaLabel } from './ProjectChips'
import SpotlightLink, { spotMove } from './SpotlightLink'

// Technology tags. They are measured and split into evenly filled rows that fit the card: at least two rows once there are four or more tags (so every card matches), and never a lone tag on a row of its own.
const CHIP = 'whitespace-nowrap shrink-0 text-muted border border-line bg-bg/40 rounded-full py-0.5'
const splitRows = (w, W, minRows, gap, maxRows = Infinity) => {
  const n = w.length, minSize = n >= 4 ? 2 : 1
  const width = (a, b) => { let t = gap * (b - a - 1); for (let i = a; i < b; i++) t += w[i]; return t }
  let best = null
  for (let k = Math.max(1, minRows); k <= Math.min(n, maxRows) && !best; k++) {
    const go = (start, left, cuts, mx) => {
      if (left === 1) {
        if (k > 1 && n - start < minSize) return
        const wd = width(start, n); if (wd > W + 0.5) return
        if (!best || Math.max(mx, wd) < best.m) best = { m: Math.max(mx, wd), cuts: [...cuts, n] }
        return
      }
      for (let end = start + minSize; end <= n - (left - 1) * minSize; end++) {
        const wd = width(start, end); if (wd > W + 0.5) break
        go(end, left - 1, [...cuts, end], Math.max(mx, wd))
      }
    }
    go(0, k, [], 0)
  }
  if (!best) return null
  let from = 0
  return best.cuts.map((c) => { const r = [from, c]; from = c; return r })
}
const Tags = ({ p, compact = false, minRows = 1, maxRows = Infinity }) => {
  const all = p.technologies, gap = compact ? 6 : 8
  const box = useRef(null), meas = useRef(null), [rows, setRows] = useState(null), [shown, setShown] = useState(all.length)
  const tags = all.slice(0, shown)
  const cls = `${CHIP} ${compact ? 'text-[11px] px-2' : 'text-xs px-2.5'}`
  useLayoutEffect(() => {
    const calc = () => {
      if (!box.current || !meas.current) return
      const w = [...meas.current.children].map((el) => el.offsetWidth)
      // If the tags cannot fit in the allowed number of rows, drop the last ones (they are all listed on the project page).
      let n = all.length, r = null
      while (n > 0 && !(r = splitRows(w.slice(0, n), box.current.clientWidth, n >= 4 ? minRows : 1, gap, maxRows))) n--
      setShown(n); setRows(r)
    }
    calc()
    const ro = new ResizeObserver(calc); ro.observe(box.current)
    document.fonts?.ready.then(calc)
    return () => ro.disconnect()
  }, [all.join('|'), minRows, maxRows, compact])
  const chips = (list) => list.map((t) => <li key={t} className={cls}>{t}</li>)
  return <div ref={box} className="relative">
    <ul ref={meas} aria-hidden="true" className="absolute left-0 top-0 h-0 w-max overflow-hidden invisible flex" style={{ gap }}>{chips(all)}</ul>
    {rows
      ? <div className="flex flex-col" style={{ gap }}>{rows.map(([a, b]) => <ul key={a} className="flex" style={{ gap }}>{chips(tags.slice(a, b))}</ul>)}</div>
      : <ul className="flex flex-wrap" style={{ gap }}>{chips(tags)}</ul>}
  </div>
}
const Ext = ({ href, icon: I, children }) => <a href={href} target="_blank" rel="noopener noreferrer" onPointerMove={spotMove} className="spot inline-flex items-center gap-1.5 border border-line hover:border-accent/60 text-ink no-underline rounded-md px-3 py-1.5 text-sm"><I size={14} />{children}</a>

// view: 'feature' (home, aligned rows), 'list' (wide rows) or 'grid' (compact cards).
export default function ProjectCard({ p, view = 'grid' }) {
  const to = `/projects/${p.slug}`, cta = ctaLabel(p)
  const chips = <><CategoryBadge p={p} /><TypeChip p={p} /></>
  if (view === 'feature') return (
    <article className="card-glow border border-line bg-surface/60 rounded-md overflow-hidden grid md:row-span-6 md:grid-rows-subgrid transition-shadow">
      <Link to={to} tabIndex={-1} aria-hidden="true" className="block relative aspect-[16/9]"><div className="absolute inset-0"><Visual p={p} /></div></Link>
      <div className="px-5 pt-5"><div className="flex flex-wrap gap-2 mb-3">{chips}</div>
        <h3 className="font-serif text-xl leading-snug"><Link to={to} className="text-ink no-underline hover:text-accent">{p.shortTitle || p.title}</Link></h3></div>
      <p className="px-5 pt-2 text-sm text-muted">{p.description}</p>
      <dl className="mx-5 mt-4 pt-4 border-t border-line/60 grid grid-cols-[64px_1fr] gap-x-3 gap-y-2 text-sm content-start">
        {(p.facts || []).flatMap((f) => [<dt key={f.label} className="text-muted">{f.label}</dt>, <dd key={f.label + 'v'} className="text-ink">{f.value}</dd>])}</dl>
      <div className="px-5 pt-4 content-start"><Tags p={p} compact minRows={2} maxRows={2} /></div>
      <div className="mt-5 px-5 py-4 flex items-center gap-4 border-t border-line/60 text-sm">
        {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub repository" className="text-muted hover:text-accent"><Github size={18} /></a>}
        {p.report && <a href={p.report} target="_blank" rel="noopener noreferrer" aria-label="Report (PDF)" className="text-muted hover:text-accent"><FileText size={18} /></a>}
        <Link to={to} className="ml-auto inline-flex items-center gap-1.5 no-underline">{cta} <ArrowRight size={14} /></Link>
      </div>
    </article>)
  if (view === 'list') return (
    <article className="card-glow border border-line bg-surface/60 rounded-md overflow-hidden grid sm:grid-cols-[320px_1fr] transition-shadow">
      <Link to={to} tabIndex={-1} aria-hidden="true" className="block relative min-h-[180px]"><div className="absolute inset-0"><Visual p={p} /></div></Link>
      <div className="p-5 flex flex-col gap-3">
        <div className="flex items-center gap-2 flex-wrap">{chips}{p.status && <span className="text-xs px-2.5 py-0.5 rounded-full border border-line text-muted">{p.status}</span>}
          {p.date && <span className="ml-auto text-sm text-muted">{p.date}</span>}</div>
        <h3 className="font-serif text-2xl leading-snug"><Link to={to} className="text-ink no-underline hover:text-accent">{p.title}</Link></h3>
        <p className="text-muted max-w-3xl">{p.description}</p>
        <Tags p={p} />
        <div className="flex flex-wrap gap-3 mt-1">
          <SpotlightLink to={to} className="glow-btn grad-btn text-white no-underline rounded-md px-4 py-1.5 text-sm inline-flex items-center gap-1.5 [--spot:rgba(255,255,255,0.28)]">{cta} <ArrowRight size={14} /></SpotlightLink>
          {p.github && <Ext href={p.github} target="_blank" rel="noopener noreferrer" icon={Github}>Code on GitHub</Ext>}
          {p.report && <Ext href={p.report} target="_blank" rel="noopener noreferrer" icon={FileText}>Report (PDF)</Ext>}
        </div>
      </div>
    </article>)
  return (
    <article className="card-glow border border-line bg-surface/60 rounded-md overflow-hidden flex flex-col transition-shadow">
      <Link to={to} tabIndex={-1} aria-hidden="true" className="block relative aspect-[16/9]"><div className="absolute inset-0"><Visual p={p} /></div></Link>
      <div className="p-5 flex-1 flex flex-col gap-3">
        <div className="flex flex-wrap gap-2">{chips}</div>
        <h3 className="font-serif text-xl leading-snug"><Link to={to} className="text-ink no-underline hover:text-accent">{p.shortTitle || p.title}</Link></h3>
        <p className="text-muted text-sm">{p.description}</p>
        <Tags p={p} minRows={2} maxRows={2} />
        <div className="mt-auto pt-4 flex items-center gap-4 border-t border-line/60 text-sm">
          {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub repository" className="text-muted hover:text-accent"><Github size={17} /></a>}
          {p.report && <a href={p.report} target="_blank" rel="noopener noreferrer" aria-label="Report (PDF)" className="text-muted hover:text-accent"><FileText size={17} /></a>}
          {p.date && <span className="text-muted">{p.date}</span>}
          <Link to={to} className="ml-auto inline-flex items-center gap-1.5 no-underline">{cta} <ArrowRight size={14} /></Link>
        </div>
      </div>
    </article>)
}