import { FileText, AppWindow } from 'lucide-react'

// Shared labels so reports and applications are told apart the same way everywhere.
// Add `type: application` to a project's frontmatter for software; anything else is treated as a report.
export const isApp = (p) => p.type === 'application'
export const ctaLabel = (p) => (isApp(p) ? 'Explore build' : 'Read report')

export const CategoryBadge = ({ p }) => <span className={`text-xs px-2.5 py-0.5 rounded-full border ${p.category === 'academic' ? 'border-accent/40 text-accent bg-accent/10' : 'border-violet/50 text-[#B9A4FF] bg-violet/10'}`}>{p.category === 'academic' ? 'Academic' : 'Independent'}</span>

export const TypeChip = ({ p }) => isApp(p)
  ? <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-0.5 rounded-full border border-[#7FD1FF]/40 text-[#7FD1FF] bg-[#7FD1FF]/10"><AppWindow size={12} />Application</span>
  : <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-0.5 rounded-full border border-line text-muted bg-bg/40"><FileText size={12} />Research report</span>