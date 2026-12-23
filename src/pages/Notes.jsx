const notes = import.meta.glob('/src/content/notes/*.mdx', { eager: true, import: 'frontmatter' })
export default function Notes() {
  const list = Object.values(notes)
  return (<><title>Technical Notes</title><h1 className="font-serif text-5xl font-medium">Technical notes</h1>
    {list.length ? <ul className="mt-8">{list.map((n) => <li key={n.title} className="border-t border-line py-4 font-serif text-xl">{n.title}</li>)}</ul>
      : <p className="mt-8 text-muted">No notes published yet. Add an .mdx file to src/content/notes to publish the first one.</p>}</>)
}
