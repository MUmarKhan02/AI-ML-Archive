// Each folder in src/content/projects with an index.mdx becomes a project. No registration needed.
const meta = import.meta.glob('/src/content/projects/*/index.mdx', { eager: true, import: 'frontmatter' })
const loaders = import.meta.glob('/src/content/projects/*/index.mdx')
const images = import.meta.glob('/src/content/projects/*/images/*.{png,jpg,jpeg,webp,svg}', { eager: true, import: 'default' })

export const projects = Object.entries(meta).map(([path, fm]) => {
  const slug = path.split('/').at(-2)
  const thumbnail = fm.thumbnail ? images[`/src/content/projects/${slug}/${fm.thumbnail.replace(/^\.\//, '')}`] : null
  return { ...fm, slug, thumbnail, technologies: fm.technologies || [], load: loaders[path] }
}).sort((a, b) => (b.featured === true) - (a.featured === true) || String(b.date || '').localeCompare(String(a.date || '')))

export const getProject = (slug) => projects.find((p) => p.slug === slug)
export const allTech = [...new Set(projects.flatMap((p) => p.technologies))].sort()
