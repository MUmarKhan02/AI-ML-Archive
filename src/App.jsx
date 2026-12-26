import { useEffect } from 'react'
import { Routes, Route, NavLink, Link, useLocation, useNavigationType } from 'react-router-dom'
import { Github, Linkedin, Globe } from 'lucide-react'
import { site } from './data/site'
import Home from './pages/Home'
import Projects from './pages/Projects'
import ProjectPage from './pages/ProjectPage'
import Research from './pages/Research'
import About from './pages/About'
import NotFound from './pages/NotFound'
import NeuralBackground from './components/NeuralBackground'
import Logo from './components/Logo'

// Opens each new page at the top. Back and forward keep the browser's own scroll position, and #anchors are left alone.
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const type = useNavigationType()
  useEffect(() => { if (type !== 'POP' && !hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' }) }, [pathname])
  return null
}

const nav = [['/', 'Home'], ['/projects', 'Projects'], ['/research', 'Research'], ['/about', 'About']]

export default function App() {
  const icon = 'text-muted hover:text-accent'
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <NeuralBackground />
      <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
      <header className="sticky top-3 z-20 mt-3">
        <div className="mx-auto max-w-6xl px-2 sm:px-5">
          <nav aria-label="Main" className="flex items-center gap-2 sm:gap-3 md:grid md:grid-cols-[1fr_auto_1fr] rounded-full border border-line/80 bg-bg/40 backdrop-blur-md pl-3 sm:pl-5 pr-2 sm:pr-2.5 py-2 shadow-[0_0_40px_-14px_rgba(124,92,255,.45)]">
            <Link to="/" className="flex items-center gap-3 no-underline shrink-0">
              <Logo />
              <span className="hidden sm:block leading-tight">
                <span className="block font-serif text-lg text-ink whitespace-nowrap">Umar’s AI/ML Archive</span>
                <span className="block font-mono text-[10px] tracking-wider uppercase text-muted whitespace-nowrap">{site.name}</span>
              </span>
            </Link>
            <div className="flex gap-1 rounded-full border border-line bg-surface/60 p-1 overflow-x-auto min-w-0">
              {nav.map(([to, label]) => (
                <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `rounded-full px-2 sm:px-4 py-1.5 text-[13px] sm:text-sm whitespace-nowrap no-underline transition-colors ${isActive ? 'grad-btn text-white' : 'text-muted hover:text-ink'}`}>{label}</NavLink>))}
            </div>
            <div className="hidden md:flex items-center gap-4 justify-self-end rounded-full border border-line bg-surface/60 px-4 py-2.5">
              <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={icon}><Github size={18} /></a>
              <a href={site.portfolio} target="_blank" rel="noopener noreferrer" aria-label="Portfolio website" className={icon}><Globe size={18} /></a>
              {site.linkedin && <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={icon}><Linkedin size={18} /></a>}
            </div>
          </nav>
        </div>
      </header>
      <main id="main" className="flex-1 mx-auto w-full max-w-6xl px-5 py-12"><Routes>
        <Route path="/" element={<Home />} /><Route path="/projects" element={<Projects />} />
        <Route path="/projects/:slug" element={<ProjectPage />} /><Route path="/research" element={<Research />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes></main>
      <footer className="border-t border-line"><div className="mx-auto max-w-6xl px-5 py-8 text-sm text-muted flex flex-wrap items-center gap-x-8 gap-y-3">
        <span className="flex items-center gap-3"><Logo size={30} />© {new Date().getFullYear()} {site.name}</span>
        <span className="flex gap-6 sm:ml-auto">{nav.slice(1).map(([to, l]) => <Link key={to} to={to} className="text-muted no-underline hover:text-ink">{l}</Link>)}</span>
        <span className="flex gap-4"><a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={icon}><Github size={18} /></a><a href={site.portfolio} target="_blank" rel="noopener noreferrer" aria-label="Portfolio website" className={icon}><Globe size={18} /></a>{site.linkedin && <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={icon}><Linkedin size={18} /></a>}</span>
      </div></footer>
    </div>
  )
}