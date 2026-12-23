import { Link } from 'react-router-dom'

// A router Link with a soft highlight that follows the cursor. The highlight styles live in index.css (.spot).
const move = (e) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export default function SpotlightLink({ className = '', ...props }) {
  return <Link {...props} onPointerMove={move} className={`spot ${className}`} />
}