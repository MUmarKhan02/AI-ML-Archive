import { Link } from 'react-router-dom'
import { Cpu, Network, Boxes, Database, Languages, Brain, Shapes, Layers, Eye, ArrowRight } from 'lucide-react'
import { researchAreas } from '../data/site'
import { projects, getProject } from '../lib/projects'

const icons = { Cpu, Network, Boxes, Database, Languages, Brain, Shapes, Layers, Eye }
const Dot = ({ on }) => <span className={`w-2 h-2 rounded-full border border-accent ${on ? 'bg-accent' : ''}`} aria-hidden="true" />
const Stat = ({ n, label }) => <div className="border border-line bg-surface/60 rounded-md px-5 py-4"><p className="font-serif text-3xl text-ink">{n}</p><p className="text-sm text-muted mt-1">{label}</p></div>
const Icon = ({ name, dim }) => { const I = icons[name] || Brain; return <span className={`w-11 h-11 shrink-0 grid place-items-center rounded-md border ${dim ? 'border-line bg-surface/60' : 'border-accent/30 bg-accent/10'}`}><I className={dim ? 'text-muted' : 'text-accent'} size={22} strokeWidth={1.5} /></span> }

export default function Research() {
  const done = researchAreas.filter((a) => a.status === 'experience')
  const exploring = researchAreas.filter((a) => a.status !== 'experience')
  return (<>
    <title>Research interests</title>
    <p className="font-mono text-xs tracking-widest uppercase text-muted">Umar’s AI/ML Archive</p>
    <h1 className="font-serif text-5xl font-medium mt-2">Research interests</h1>
    <p className="text-muted mt-3 max-w-2xl">The areas I work in and the ones I am still learning. Hands-on areas are ones where I have built and evaluated work. Areas I am exploring have limited or no completed work yet.</p>

    <div className="mt-8 grid sm:grid-cols-3 gap-4">
      <Stat n={done.length} label="Areas with hands-on work" />
      <Stat n={exploring.length} label="Areas I am exploring" />
      <Stat n={projects.length} label="Projects in the archive" />
    </div>

    <section className="mt-14">
      <h2 className="font-serif text-3xl">Hands-on experience</h2>
      <p className="text-muted mt-1">Areas where I have built and evaluated models.</p>
      <div className="mt-6 flex flex-wrap gap-5">{done.map((a) => {
        const related = (a.projects || []).map(getProject).filter(Boolean)
        return (
          <article key={a.title} className="card-glow border border-line bg-gradient-to-br from-signal/10 via-surface/60 to-violet/10 rounded-md p-6 flex flex-col transition-shadow grow basis-full md:basis-[calc(50%-0.625rem)]">
            <div className="flex items-start gap-4"><Icon name={a.icon} />
              <div><h3 className="font-serif text-xl leading-snug">{a.title}</h3><p className="text-sm text-muted mt-1 flex items-center gap-2"><Dot on />Hands-on experience</p></div></div>
            {a.note && <p className="text-muted mt-4">{a.note}</p>}
            {related.length > 0 && <div className="mt-auto pt-5"><p className="text-xs text-muted mb-2">Used in</p>
              <ul className="flex flex-wrap gap-2">{related.map((p) => <li key={p.slug}><Link to={`/projects/${p.slug}`} className="inline-flex items-center gap-1.5 text-xs text-ink no-underline border border-line hover:border-accent/60 rounded-full px-3 py-1">{p.title}<ArrowRight size={12} /></Link></li>)}</ul></div>}
          </article>)
      })}</div>
    </section>

    <section className="mt-14">
      <h2 className="font-serif text-3xl">Currently exploring</h2>
      <p className="text-muted mt-1">Areas I am reading and learning about, without completed work yet.</p>
      <div className="mt-6 flex flex-wrap gap-5">{exploring.map((a) => (
        <article key={a.title} className="border border-dashed border-line rounded-md p-5 bg-surface/30 grow basis-full md:basis-[calc(50%-0.625rem)]">
          <div className="flex items-start gap-4"><Icon name={a.icon} dim />
            <div><h3 className="font-serif text-lg leading-snug">{a.title}</h3><p className="text-sm text-muted mt-1 flex items-center gap-2"><Dot />Exploring</p></div></div>
          <p className="text-sm text-muted mt-3">{a.note || 'Reading and learning. No completed work yet.'}</p>
        </article>))}</div>
    </section>
  </>)
}