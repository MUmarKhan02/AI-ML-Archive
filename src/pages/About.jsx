import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { site } from '../data/site'
export default function About() {
  return (<><title>About</title><div className="max-w-3xl"><p className="font-mono text-xs tracking-widest uppercase text-muted">Umar’s AI/ML Archive</p><h1 className="font-serif text-5xl font-medium mt-2">About</h1>
    <p className="font-serif text-xl leading-relaxed mt-8 whitespace-pre-line">{site.bio}</p>
    <h2 className="font-serif text-3xl mt-12">Education</h2>
    <ul className="mt-4">{site.education.map((e) => (
      <li key={e.degree} className="border-t border-line py-3 flex flex-wrap items-baseline justify-between gap-x-6">
        <span><span className="text-ink">{e.degree}</span><span className="text-muted">, {e.school}</span>{e.detail && <span className="block text-sm text-muted mt-0.5">{e.detail}</span>}</span>
        {e.dates && <span className="text-sm text-muted">{e.dates}</span>}
      </li>))}</ul>
    <h2 className="font-serif text-3xl mt-12">Research Experience</h2>
    <ul className="mt-4">{site.experience.map((x) => (
      <li key={x.role + x.dates} className="border-t border-line py-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6">
          <span><span className="text-ink">{x.role}</span><span className="text-muted">, {x.org}</span></span>
          <span className="text-sm text-muted">{x.dates}</span>
        </div>
        {x.summary && <p className="mt-2 text-muted">{x.summary}</p>}
        <ul className="mt-3 list-disc pl-5 text-muted space-y-1">{x.points.map((t) => <li key={t}>{t}</li>)}</ul>
        {x.project && <Link to={`/projects/${x.project}`} className="mt-4 inline-flex items-center gap-1.5 text-sm text-accent no-underline hover:text-ink">See the project<ArrowRight size={14} aria-hidden="true" /></Link>}
      </li>))}</ul>
    <h2 className="font-serif text-3xl mt-12">Skills</h2>
    <ul className="mt-4">{site.skills.map((g) => (
      <li key={g.group} className="border-t border-line py-3 sm:grid sm:grid-cols-[200px_1fr] sm:gap-x-6">
        <span className="text-ink">{g.group}</span>
        <span className="block mt-1 sm:mt-0 overflow-hidden text-muted">
          {/* Each dot sits left of its item; the row's negative margin clips the dot that starts a line. */}
          <span className="flex flex-wrap -ml-5">{g.items.map((s) => (
            <span key={s} className="relative pl-5"><span aria-hidden="true" className="absolute left-0 w-5 text-center text-violet">·</span>{s}</span>))}</span>
        </span>
      </li>))}</ul>
    <h2 className="font-serif text-3xl mt-12">Links</h2>
    <ul className="mt-6 flex flex-col gap-6 sm:flex-row sm:gap-0">{[['GitHub', site.github], ['Portfolio', site.portfolio], ['LinkedIn', site.linkedin]].filter(([, url]) => url).map(([label, url], i) => (
      <li key={label} className={`sm:px-7 ${i === 0 ? 'sm:pl-0' : 'sm:border-l sm:border-line'}`}>
        <a href={url} target="_blank" rel="noopener noreferrer" className="group inline-block pb-2 no-underline">
          <span className="flex items-center gap-2 text-lg text-ink">{label}<ArrowUpRight size={16} aria-hidden="true" className="text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
          <span className="mt-1 block break-all font-mono text-sm text-muted">{url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</span>
        </a>
      </li>))}</ul>
  </div></>)
}