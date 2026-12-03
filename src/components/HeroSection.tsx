import { ArrowDownRight, ArrowRight } from 'lucide-react'

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="hero" id="beranda">
      <div className="hero-ornament" aria-hidden="true">
        <svg
          className="hero-landscape"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          viewBox="0 0 760 520"
        >
          <path
            d="M0 370C104 327 169 339 255 364c93 28 168 14 255-48 83-59 156-59 250-4v208H0V370Z"
            fill="currentColor"
          />
          <path
            d="M0 430c102-39 202-12 293 14 104 30 180 16 269-22 72-31 133-30 198-6v104H0V430Z"
            fill="#254f40"
          />
          <path
            d="M73 331v55m-10-25 10-17 10 17m-10 4-13 13m13-16 12 13"
            stroke="#d7c38a"
            strokeWidth="3"
          />
          <path
            d="M680 316v66m-12-34 12-19 12 19m-12 5-15 15m15-19 15 16"
            stroke="#d7c38a"
            strokeWidth="3"
          />
          <path
            d="M130 430c79-14 145-10 218 9m155-6c58-19 110-23 169-10"
            stroke="#d7c38a"
            strokeOpacity=".4"
            strokeWidth="2"
          />
        </svg>
        <span className="hero-orbit hero-orbit-one" />
        <span className="hero-orbit hero-orbit-two" />
      </div>
      <div className="hero-inner page-shell">
        <div className="hero-copy">
          <span className="hero-kicker" data-hero-reveal>
            <span className="kicker-line" />
            Rencana kerja untuk Plesungan
          </span>
          <h1 data-hero-reveal id="hero-title">
            Mewujudkan Desa Plesungan yang
            <span> maju, merata, sejahtera, dan mandiri.</span>
          </h1>
          <p className="hero-description" data-hero-reveal>
            Arah pembangunan yang berpijak pada kebutuhan warga, pemerataan enam
            dusun, pemberdayaan ekonomi, dan pelayanan yang amanah.
          </p>
          <div className="hero-actions" data-hero-reveal>
            <a className="button button-primary" href="#visi-misi">
              Kenali visi & misi <ArrowRight aria-hidden="true" size={17} />
            </a>
            <a className="text-link" href="#program">
              Lihat program unggulan
            </a>
          </div>
          <div className="hero-footnote" data-hero-reveal>
            <ArrowDownRight aria-hidden="true" size={18} />
            <span>Rancangan program, bukan laporan realisasi</span>
          </div>
        </div>
        <div className="hero-portrait" data-hero-reveal>
          <div className="portrait-frame">
            <img
              alt="Budi Krestanto mengenakan kemeja putih dan peci hitam"
              className="portrait-image"
              fetchPriority="high"
              height="1200"
              src="/media/budi-krestanto.jpg"
              width="960"
            />
            <div className="portrait-caption">
              <span className="caption-rule" />
              <div>
                <strong>Budi Krestanto</strong>
                <span>Desa Plesungan</span>
              </div>
            </div>
          </div>
          <div className="portrait-index" aria-hidden="true">
            <span>01</span>
            <span className="portrait-index-line" />
            <span>Rencana kerja</span>
          </div>
        </div>
      </div>
      <div className="hero-bottom-line" aria-hidden="true">
        <span>Plesungan</span>
        <span>Gondangrejo</span>
        <span>Kabupaten Karanganyar</span>
      </div>
    </section>
  )
}
