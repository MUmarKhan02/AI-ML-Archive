import { Link } from 'react-router-dom'
export default function NotFound() {
  return <div className="max-w-xl"><title>Page not found</title><h1 className="font-serif text-5xl font-medium">Page not found</h1><p className="mt-4 text-muted">This address doesn’t match any page. Check the URL or go back to the <Link to="/projects">project list</Link>.</p></div>
}
