import { useState } from 'react'
import { Search, LayoutGrid, List } from 'lucide-react'
import { projects, allTech } from '../lib/projects'
import ProjectCard from '../components/ProjectCard'
import { spotMove } from '../components/SpotlightLink'

const saved = () => { try { return localStorage.getItem('projects-view') } catch { return null } }
export default function Projects() {
  const [q, setQ] = useState(''); const [cat, setCat] = useState('all'); const [tech, setTech] = useState('')
  const [view, setViewState] = useState(saved() || 'list')
  const setView = (v) => { setViewState(v); try { localStorage.setItem('projects-view', v) } catch { /* storage unavailable */ } }
  const list = projects.filter((p) => (cat === 'all' || p.category === cat) && (!tech || p.technologies.includes(tech)) &&
    (!q || `${p.title} ${p.description} ${p.technologies.join(' ')}`.toLowerCase().includes(q.toLowerCase())))
  const chip = (v, l) => <button key={v} onClick={() => setCat(v)} aria-pressed={cat === v} onPointerMove={spotMove} className={`spot px-4 py-1.5 text-sm rounded-full border ${cat === v ? 'grad-btn text-white border-transparent' : 'border-line text-muted hover:text-ink hover:border-accent/50'}`}>{l}</button>
  const toggle = (v, Icon, label) => <button key={v} onClick={() => setView(v)} aria-pressed={view === v} aria-label={label} className={`p-1.5 rounded-md ${view === v ? 'grad-btn text-white' : 'text-muted hover:text-ink'}`}><Icon size={17} /></button>
  return (<>
    <title>Projects</title>
    <p className="font-mono text-xs tracking-widest uppercase text-muted">Umar’s AI/ML Archive</p>
    <h1 className="font-serif text-5xl font-medium mt-2">Projects</h1>
    <p className="text-muted mt-3 max-w-2xl text-balance">Academic studies and independent builds in machine learning and AI, from transfer learning and clustering to forecasting, graph neural networks and local LLM applications. Open any project to see how it was built and what it found.</p>
    <div className="mt-8 flex flex-wrap gap-3 items-center">
      <div className="relative"><label className="sr-only" htmlFor="q">Search Projects</label><Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input id="q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" className="bg-surface/70 border border-line rounded-full pl-9 pr-4 py-1.5 text-sm w-56" /></div>
      {chip('all', 'All')}{chip('academic', 'Academic')}{chip('independent', 'Independent')}
      <label className="sr-only" htmlFor="t">Technology</label>
      <select id="t" value={tech} onChange={(e) => setTech(e.target.value)} className="bg-surface/70 border border-line rounded-full px-4 py-1.5 text-sm">
        <option value="">All Technologies</option>{allTech.map((t) => <option key={t}>{t}</option>)}</select>
      <span className="ml-auto flex items-center gap-3"><span className="text-sm text-muted">{list.length} {list.length === 1 ? 'project' : 'projects'}</span>
        <span className="flex gap-1 border border-line rounded-md p-1 bg-surface/70">{toggle('grid', LayoutGrid, 'Grid view')}{toggle('list', List, 'List view')}</span></span>
    </div>
    <div className={`mt-8 ${view === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-5' : 'space-y-4'}`}>
      {list.length ? list.map((p) => <ProjectCard key={p.slug} p={p} view={view} />) : <p className="text-muted border-t border-line py-6 col-span-full">No projects match these filters. Clear the search or pick another category.</p>}
    </div>
  </>)
}