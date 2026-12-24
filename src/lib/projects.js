// Each folder in src/content/projects with an index.mdx becomes a project. No registration needed.
const meta = import.meta.glob('/src/content/projects/*/index.mdx', { eager: true, import: 'frontmatter' })
const loaders = import.meta.glob('/src/content/projects/*/index.mdx')
const images = import.meta.glob('/src/content/projects/*/images/*.{png,jpg,jpeg,webp,svg}', { eager: true, import: 'default' })

const months = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december']
// Turns "April 2026", "2026-04" or "2026" into a number so projects sort by real date, newest first. Missing or unreadable dates sort last.
const dateValue = (d) => {
  const t = String(d || '').trim().toLowerCase()
  const year = Number((t.match(/\b(19|20)\d{2}\b/) || [])[0])
  if (!year) return 0
  const named = months.findIndex((m) => t.includes(m))
  const numeric = (t.match(/\b(19|20)\d{2}[-/](\d{1,2})\b/) || [])[2]
  const month = named >= 0 ? named : numeric ? Number(numeric) - 1 : 0
  return year * 12 + month
}

export const projects = Object.entries(meta).map(([path, fm]) => {
  const slug = path.split('/').at(-2)
  const thumbnail = fm.thumbnail ? images[`/src/content/projects/${slug}/${fm.thumbnail.replace(/^\.\//, '')}`] : null
  return { ...fm, slug, thumbnail, technologies: fm.technologies || [], load: loaders[path] }
}).sort((a, b) => dateValue(b.date) - dateValue(a.date) || (b.featured === true) - (a.featured === true) || String(a.title).localeCompare(String(b.title)))

export const getProject = (slug) => projects.find((p) => p.slug === slug)
export const allTech = [...new Set(projects.flatMap((p) => p.technologies))].sort()