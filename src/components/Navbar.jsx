import { useState } from 'react'
import { Menu, X, Sparkles } from 'lucide-react'

const links = [['About', '#about'], ['Services', '#skills'], ['Projects', '#projects'], ['Contact', '#contact']]
export default function Navbar() {
  const [open, setOpen] = useState(false)
  return <header className="site-header">
    <nav className="nav shell">
      <a className="brand" href="#home" aria-label="Roselyn home"><span className="brand-mark"><Sparkles size={17}/></span> rosel<span>yn.</span></a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
      <div className={`nav-links ${open ? 'is-open' : ''}`}>
        {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Let's talk <span>↗</span></a>
      </div>
    </nav>
  </header>
}
