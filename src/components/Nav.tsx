import { useState } from 'react'

const links = [
  { href: '#about', label: 'About' },
  { href: '#journey', label: 'Journey' },
  { href: '#work', label: 'Work' },
  { href: '#skills', label: 'Skills' },
  { href: '#elsewhere', label: 'Elsewhere' },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="nav">
      <div className="container nav-inner">
        <a className="brand" href="#top" onClick={close}>
          Rendra Adinata
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav
          id="site-nav"
          className={`nav-links${open ? ' is-open' : ''}`}
          aria-label="Main"
        >
          {links.map((link) => (
            <a key={link.href} className="nav-link" href={link.href} onClick={close}>
              {link.label}
            </a>
          ))}
          <a className="nav-link" href="#contact" onClick={close}>
            Contact ↗
          </a>
        </nav>
      </div>
    </header>
  )
}
