import { useEffect, useState, useRef } from 'react'
import { useParams, Link } from 'react-router-dom'
import { MDXProvider } from '@mdx-js/react'
import { Github, FileText, Play, ArrowLeft } from 'lucide-react'
import { projects, getProject } from '../lib/projects'
import * as mdx from '../components/mdx'
import { CategoryBadge, TypeChip, isApp } from '../components/ProjectChips'
import NotFound from './NotFound'

export default function ProjectPage() {
  const { slug } = useParams(); const p = getProject(slug)
  const [Body, setBody] = useState(null); const [toc, setToc] = useState([]); const [active, setActive] = useState('')
  const ref = useRef(null)
  useEffect(() => { setBody(null); p?.load().then((m) => setBody(() => m.default)) }, [slug])
  useEffect(() => {
    if (!Body || !ref.current) return
    const hs = [...ref.current.querySelectorAll('h2[id]')]; setToc(hs.map((h) => ({ id: h.id, text: h.textContent })))
    // The active section is the last heading above the 30% line of the screen. At the very bottom of the page it is always the last heading, even when that section is too short to reach the line.
    let frame = 0
    const update = () => {
      frame = 0
      const line = window.innerHeight * 0.3
      let cur = hs[0]?.id || ''
      for (const h of hs) { if (h.getBoundingClientRect().top <= line) cur = h.id; else break }
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = hs[hs.length - 1]?.id || cur
      setActive(cur)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (frame) cancelAnimationFrame(frame) }
  }, [Body])
  if (!p) return <NotFound />
  const app = isApp(p)
  const i = projects.indexOf(p), prev = projects[i - 1], next = projects[i + 1]
  return (<>
    <title>{p.title}</title><meta name="description" content={p.description} />
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      <Link to="/projects" className="inline-flex items-center gap-2 border border-line hover:border-accent/60 text-ink no-underline rounded-full px-4 py-1.5 text-sm"><ArrowLeft size={14} />All projects</Link>
      <nav aria-label="Breadcrumb" className="text-sm text-muted"><Link to="/projects">Projects</Link> / <span>{p.title}</span></nav>
    </div>
    <header className="mt-6 max-w-3xl">
      <div className="flex flex-wrap items-center gap-2 mb-4"><CategoryBadge p={p} /><TypeChip p={p} />{p.status && <span className="text-xs px-2.5 py-0.5 rounded-full border border-line text-muted">{p.status}</span>}</div>
      <h1 className="font-serif text-4xl sm:text-5xl font-medium leading-tight">{p.title}</h1>
      <p className="mt-4 text-lg text-muted">{p.description}</p>
      <p className="mt-4 flex flex-wrap gap-5 text-sm">
        {p.github && <a href={p.github} className="inline-flex items-center gap-1.5"><Github size={16} />{app ? 'Source code' : 'Repository'}</a>}
        {p.report && <a href={p.report} className="inline-flex items-center gap-1.5"><FileText size={16} />Report (PDF)</a>}
        {p.demo && <a href={p.demo} className="inline-flex items-center gap-1.5"><Play size={16} />Watch demo</a>}
      </p>
      {p.facts?.length > 0 && <dl className="mt-6 grid sm:grid-cols-3 gap-px bg-line border border-line rounded-md overflow-hidden">{p.facts.map((f) => (
        <div key={f.label} className="bg-surface/90 px-4 py-3"><dt className="text-xs text-muted">{f.label}</dt><dd className="text-sm text-ink mt-0.5">{f.value}</dd></div>))}</dl>}
    </header>
    <div className="mt-10 grid lg:grid-cols-[1fr_220px] gap-12">
      <article ref={ref} className={`paper ${app ? 'paper-app' : ''}`}>{Body ? <MDXProvider components={mdx}><Body /></MDXProvider> : <p className="text-muted font-sans">Loading project…</p>}</article>
      {toc.length > 0 && <aside className="hidden lg:block"><nav aria-label="Contents" className="sticky top-24 text-sm"><p className="text-muted mb-3">On this page</p>
        <ol className="space-y-2">{toc.map((t) => <li key={t.id}><a href={`#${t.id}`} className={`no-underline ${active === t.id ? 'text-ink' : 'text-muted hover:text-ink'}`}>{t.text}</a></li>)}</ol></nav></aside>}
    </div>
    <nav className="mt-16 border-t border-line pt-6 flex flex-wrap items-center justify-between gap-4 text-sm">
      {prev ? <Link to={`/projects/${prev.slug}`}>Previous: {prev.title}</Link> : <span />}
      <Link to="/projects" className="inline-flex items-center gap-2 border border-line hover:border-accent/60 text-ink no-underline rounded-full px-4 py-1.5 text-sm"><ArrowLeft size={14} />Back to all projects</Link>
      {next ? <Link to={`/projects/${next.slug}`}>Next: {next.title}</Link> : <span />}
    </nav>
  </>)
}