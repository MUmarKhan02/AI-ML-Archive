import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Brain, Cpu, Network, Languages, Boxes, Database, Shapes, Layers, Eye } from 'lucide-react'
import { site, researchAreas } from '../data/site'
import { projects } from '../lib/projects'
import ProjectCard from '../components/ProjectCard'
import NeuralGraphic from '../components/NeuralGraphic'
import SpotlightLink from '../components/SpotlightLink'
const icons = { Brain, Cpu, Network, Languages, Boxes, Database, Shapes, Layers, Eye }
const Head = ({ title, sub, to, cta }) => (
  <div className="flex items-end justify-between gap-4 mb-6 flex-wrap">
    <div><h2 className="font-serif text-3xl">{title}</h2><p className="text-muted mt-1">{sub}</p></div>
    {to && <Link to={to} className="border border-line hover:border-accent/60 rounded-full px-4 py-2 text-sm text-ink no-underline inline-flex items-center gap-2">{cta}<ArrowRight size={14} /></Link>}
  </div>)
export default function Home() {
  const featured = projects.filter((p) => p.featured)
  return (<>
    <title>Umar’s AI/ML Archive</title>
    <section className="relative grid lg:grid-cols-[1.1fr_1fr] items-center gap-6 py-6">
      <div className="hero-grid absolute -inset-x-5 -inset-y-12 -z-10" aria-hidden />
      <div>
        <h1 className="font-serif text-3xl sm:text-5xl leading-tight font-medium grad-text whitespace-nowrap">Umar’s AI/ML Archive</h1>
        <ul className="mt-4 flex flex-wrap sm:flex-nowrap items-center gap-y-1 text-accent font-mono text-[12px] sm:text-[13px] lg:text-[11.5px] min-[1152px]:text-[13px]">{['Artificial Intelligence', 'Machine Learning', 'Deep Learning', 'Research'].map((t, i) => <li key={t} className="flex items-center whitespace-nowrap">{i > 0 && <span aria-hidden="true" className="mx-2 text-violet">•</span>}{t}</li>)}</ul>
        <p className="mt-6 text-lg text-muted max-w-xl">{site.intro}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <SpotlightLink to="/projects" className="glow-btn grad-btn text-white no-underline rounded-full px-6 py-3 inline-flex items-center gap-2 [--spot:rgba(255,255,255,0.28)]">Explore projects <ArrowRight size={16} /></SpotlightLink>
          <SpotlightLink to="/research" className="border border-accent/50 text-ink no-underline rounded-full px-6 py-3">Research interests</SpotlightLink>
        </div>
      </div>
      <NeuralGraphic className="w-full max-w-[660px] mx-auto" />
    </section>

    <section className="mt-20"><Head title="Notable work" sub="Selected academic and independent AI/ML projects, from research studies to working applications." to="/projects" cta="View all projects" />
      <div className="grid md:grid-cols-3 gap-5 md:gap-y-0">{featured.map((p) => <ProjectCard key={p.slug} p={p} view="feature" />)}</div></section>

    <section className="mt-20"><Head title="Research areas" sub="Filled markers show areas where I have built and evaluated work; hollow markers are areas I am still exploring." to="/research" cta="Explore research" />
      <ul className="flex flex-wrap gap-3">{researchAreas.map((a) => { const I = icons[a.icon] || Brain; return (
        <li key={a.title} className="relative border border-line bg-surface/60 rounded-md px-3 py-5 text-center grow basis-[calc(50%-0.375rem)] sm:basis-[calc(33.333%-0.5rem)] lg:basis-[calc(16.666%-0.625rem)]">
          <span className={`absolute top-2 right-2 w-2 h-2 rounded-full border border-accent ${a.status === 'experience' ? 'bg-accent' : ''}`} title={a.status === 'experience' ? 'Hands-on experience' : 'Exploring'} />
          <I className="mx-auto text-accent" size={26} strokeWidth={1.4} /><p className="mt-3 text-sm leading-snug">{a.title}</p></li>) })}</ul></section>

    <section className="mt-20 border border-line rounded-md p-8 sm:p-10 bg-gradient-to-br from-signal/20 via-surface to-violet/20 grid lg:grid-cols-[1.3fr_1fr] gap-10">
      <div>
        <h2 className="font-serif text-3xl">About me</h2>
        <p className="mt-4 text-muted max-w-xl whitespace-pre-line">{site.shortBio || site.bio}</p>
        <Link to="/about" className="inline-flex items-center gap-2 mt-6 border border-accent/50 rounded-full px-4 py-2 text-sm text-ink no-underline hover:border-accent">More about me <ArrowRight size={14} /></Link>
      </div>
      <div>
        <h3 className="font-mono text-xs tracking-widest uppercase text-muted">Education</h3>
        <ul className="mt-4">{site.education.map((e) => {
          const badge = (e.degree.match(/^(?:M\.S\.|B\.S\.|Ph\.D\.)/) || [])[0]
          return (
            <li key={e.degree} className="border-t border-line py-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="text-ink text-lg flex items-center gap-2">{e.degree}{badge && <span className="text-xs text-muted bg-ink/10 rounded-md px-2 py-0.5">{badge}</span>}</p>
                {e.dates && <p className="text-sm text-muted">{e.dates}</p>}
              </div>
              <p className="text-muted mt-1">{e.school}</p>
            </li>)
        })}</ul>
        <ul className="border-t border-line pt-5 flex flex-wrap gap-x-7 gap-y-3">{[['GitHub', site.github], ['Portfolio', site.portfolio], ['LinkedIn', site.linkedin]].filter(([, url]) => url).map(([label, url]) => (
          <li key={label}>
            <a href={url} target="_blank" rel="noopener noreferrer" className="group relative inline-flex items-center gap-1.5 pb-1.5 text-accent hover:text-ink no-underline transition-colors">{label}<ArrowUpRight size={14} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /><span aria-hidden="true" className="absolute left-0 bottom-0 h-0.5 w-0 group-hover:w-full transition-[width] duration-300 bg-gradient-to-r from-accent to-violet" /></a>
          </li>))}</ul>
      </div>
    </section>
  </>)
}