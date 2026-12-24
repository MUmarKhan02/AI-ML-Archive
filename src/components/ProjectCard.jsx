import { Link } from 'react-router-dom'
import { ArrowRight, Github, FileText } from 'lucide-react'
import { Visual } from './Thumb'
import { CategoryBadge, TypeChip, ctaLabel } from './ProjectChips'

const Tags = ({ p, max = 6 }) => <ul className="flex flex-wrap gap-2">{p.technologies.slice(0, max).map((t) => <li key={t} className="text-xs text-muted border border-line bg-bg/40 rounded-full px-2.5 py-0.5">{t}</li>)}</ul>
// Splits tags into evenly sized rows (at most 3 per row) so a lone tag is never left on its own line.
const tagRows = (tags) => {
  const rc = Math.ceil(tags.length / 3) || 1, base = Math.floor(tags.length / rc), extra = tags.length % rc
  let i = 0
  return Array.from({ length: rc }, (_, r) => { const n = base + (r < extra ? 1 : 0); const row = tags.slice(i, i + n); i += n; return row })
}
const Ext = ({ href, icon: I, children }) => <a href={href} className="inline-flex items-center gap-1.5 border border-line hover:border-accent/60 text-ink no-underline rounded-md px-3 py-1.5 text-sm"><I size={14} />{children}</a>

// view: 'feature' (home, aligned rows), 'list' (wide rows) or 'grid' (compact cards).
export default function ProjectCard({ p, view = 'grid' }) {
  const to = `/projects/${p.slug}`, cta = ctaLabel(p)
  const chips = <><CategoryBadge p={p} /><TypeChip p={p} /></>
  if (view === 'feature') return (
    <article className="card-glow border border-line bg-surface/60 rounded-md overflow-hidden grid md:row-span-6 md:grid-rows-subgrid transition-shadow">
      <Link to={to} tabIndex={-1} aria-hidden="true" className="block relative aspect-[16/9]"><Visual p={p} /></Link>
      <div className="px-5 pt-5"><div className="flex flex-wrap gap-2 mb-3">{chips}</div>
        <h3 className="font-serif text-xl leading-snug"><Link to={to} className="text-ink no-underline hover:text-accent">{p.title}</Link></h3></div>
      <p className="px-5 pt-2 text-sm text-muted">{p.description}</p>
      <dl className="mx-5 mt-4 pt-4 border-t border-line/60 grid grid-cols-[64px_1fr] gap-x-3 gap-y-2 text-sm content-start">
        {(p.facts || []).flatMap((f) => [<dt key={f.label} className="text-muted">{f.label}</dt>, <dd key={f.label + 'v'} className="text-ink">{f.value}</dd>])}</dl>
      <div className="px-5 pt-4 flex flex-col gap-1.5 content-start">{tagRows(p.technologies).map((row, r) => (
        <ul key={r} className="flex flex-wrap gap-1.5">{row.map((t) => <li key={t} className="text-[11px] whitespace-nowrap text-muted border border-line bg-bg/40 rounded-full px-2 py-0.5">{t}</li>)}</ul>))}</div>
      <div className="mt-5 px-5 py-4 flex items-center gap-4 border-t border-line/60 text-sm">
        {p.github && <a href={p.github} aria-label="GitHub repository" className="text-muted hover:text-accent"><Github size={18} /></a>}
        {p.report && <a href={p.report} aria-label="Report (PDF)" className="text-muted hover:text-accent"><FileText size={18} /></a>}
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
          <Link to={to} className="grad-btn text-white no-underline rounded-md px-4 py-1.5 text-sm inline-flex items-center gap-1.5">{cta} <ArrowRight size={14} /></Link>
          {p.github && <Ext href={p.github} icon={Github}>Code on GitHub</Ext>}
          {p.report && <Ext href={p.report} icon={FileText}>Report (PDF)</Ext>}
        </div>
      </div>
    </article>)
  return (
    <article className="card-glow border border-line bg-surface/60 rounded-md overflow-hidden flex flex-col transition-shadow">
      <Link to={to} tabIndex={-1} aria-hidden="true" className="block relative aspect-[16/9]"><Visual p={p} /></Link>
      <div className="p-5 flex-1 flex flex-col gap-3">
        <div className="flex flex-wrap gap-2">{chips}</div>
        <h3 className="font-serif text-xl leading-snug"><Link to={to} className="text-ink no-underline hover:text-accent">{p.title}</Link></h3>
        <p className="text-muted text-sm">{p.description}</p>
        <Tags p={p} />
        <div className="mt-auto pt-4 flex items-center gap-4 border-t border-line/60 text-sm">
          {p.github && <a href={p.github} aria-label="GitHub repository" className="text-muted hover:text-accent"><Github size={17} /></a>}
          {p.report && <a href={p.report} aria-label="Report (PDF)" className="text-muted hover:text-accent"><FileText size={17} /></a>}
          {p.date && <span className="text-muted">{p.date}</span>}
          <Link to={to} className="ml-auto inline-flex items-center gap-1.5 no-underline">{cta} <ArrowRight size={14} /></Link>
        </div>
      </div>
    </article>)
}