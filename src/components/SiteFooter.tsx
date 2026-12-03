import { ArrowUpRight } from 'lucide-react'
import { navigation } from '../data/content'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-identity">
          <a className="wordmark wordmark-light" href="#beranda">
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
          <p>
            Visi, misi, dan rancangan program untuk Desa Plesungan. Seluruh
            program dalam laman ini merupakan rencana, bukan laporan realisasi.
          </p>
        </div>
        <div className="footer-links">
          <h2>Jelajahi</h2>
          <nav aria-label="Navigasi footer">
            {navigation.map((item) => (
              <a href={item.href} key={item.href}>
                {item.label}
                <ArrowUpRight aria-hidden="true" size={13} />
              </a>
            ))}
          </nav>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Budi Krestanto</span>
        <span>Disusun berdasarkan visi, misi, dan program kerja.</span>
      </div>
    </footer>
  )
}
