import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { navigation } from '../data/content'

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === 'Escape') setMenuOpen(false)
      }}
    >
      <div className="header-inner">
        <a
          aria-label="Beranda Budi Krestanto"
          className="wordmark"
          href="#beranda"
          onClick={() => setMenuOpen(false)}
        >
          <img
            alt=""
            aria-hidden="true"
            className="wordmark-mark"
            src="/media/budi-krestanto-logo.png"
          />
          <span className="wordmark-copy">
            <strong>Budi Krestanto</strong>
            <span>Desa Plesungan</span>
          </span>
        </a>

        <button
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Tutup navigasi' : 'Buka navigasi'}
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav
          aria-label="Navigasi utama"
          className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
        >
          {navigation.map((item) => (
            <a
              href={item.href}
              key={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
