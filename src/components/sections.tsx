import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleHelp,
  FileCheck2,
  FileText,
  Info,
  MapPin,
  ShieldCheck,
} from 'lucide-react'
import {
  accountabilityIndicators,
  firstHundredDays,
  fiveYearRoadmap,
  fundingSources,
  hamlets,
  missions,
  programCategories,
  rwSchedule,
  vision,
} from '../data/content'

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string
  title: string
  description?: string
  light?: boolean
}) {
  return (
    <div
      className={`section-heading${light ? ' section-heading-light' : ''}`}
      data-reveal
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

export function ProfileSection() {
  const principles = ['Amanah', 'Pemerataan', 'Transparansi', 'Evaluasi']

  return (
    <section
      aria-labelledby="profile-title"
      className="profile-section section-pad"
      id="profil"
    >
      <div className="page-shell profile-grid">
        <div className="profile-intro" data-reveal>
          <span className="eyebrow">Mengenal lebih dekat</span>
          <h2 id="profile-title">
            Budi Krestanto
            <span>Desa Plesungan</span>
          </h2>
          <p className="profile-lead">
            Pengalaman sebagai Ketua RW dan anggota LPMD menjadi bekal untuk
            memahami aspirasi warga, kebutuhan lingkungan, serta proses
            perencanaan pembangunan.
          </p>
        </div>
        <div className="profile-detail" data-reveal>
          <div className="profile-quote-mark" aria-hidden="true">
            “
          </div>
          <blockquote>
            “Jabatan adalah amanah. Pembangunan harus merata. Anggaran harus
            dipertanggungjawabkan. Masyarakat harus dilibatkan.”
          </blockquote>
          <div
            aria-label="Prinsip dalam dokumen"
            className="principle-list"
            role="list"
          >
            {principles.map((principle) => (
              <span key={principle} role="listitem">
                <Check aria-hidden="true" size={14} />
                {principle}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function VisionMissionSection() {
  return (
    <section
      aria-labelledby="vision-title"
      className="vision-section section-pad"
      id="visi-misi"
    >
      <div className="page-shell">
        <SectionHeading
          description="Tujuh misi yang saling mendukung: kebutuhan warga, pemerataan, transparansi, dan evaluasi sebagai prinsip kerja."
          eyebrow="Arah bersama"
          title="Visi & misi"
        />
        <div className="vision-panel" data-reveal>
          <span className="vision-label">Visi</span>
          <h3 id="vision-title">{vision}</h3>
          <p>
            Melalui pemerintahan yang amanah, pembangunan berkeadilan,
            pemberdayaan ekonomi, dan pelayanan masyarakat yang profesional.
          </p>
          <div
            aria-label="Kata kunci visi"
            className="vision-keywords"
            role="list"
          >
            <span role="listitem">Maju</span>
            <span role="listitem">Merata</span>
            <span role="listitem">Sejahtera</span>
            <span role="listitem">Mandiri</span>
            <span role="listitem">Amanah</span>
          </div>
          <div className="vision-number" aria-hidden="true">
            01
          </div>
        </div>
        <div className="mission-heading">
          <div>
            <span className="eyebrow">Diterjemahkan menjadi langkah</span>
            <h3>Tujuh misi utama</h3>
          </div>
          <span className="mission-count">01 / 07</span>
        </div>
        <div className="mission-grid" data-stagger>
          {missions.map((mission, index) => {
            return (
              <article
                className="mission-card"
                data-stagger-item
                key={mission.title}
              >
                <div className="mission-illustration-wrap">
                  <img
                    alt=""
                    aria-hidden="true"
                    className="mission-illustration"
                    decoding="async"
                    loading="lazy"
                    src={mission.image}
                  />
                  <span className="mission-index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h4>{mission.title}</h4>
                <p>{mission.description}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function ProgramsSection() {
  return (
    <section
      aria-labelledby="program-title"
      className="program-section section-pad"
      id="program"
    >
      <div className="page-shell">
        <SectionHeading
          description="Rencana program dikelompokkan sesuai tujuh misi. Buka tiap topik untuk melihat langkah yang diusulkan."
          eyebrow="Dari misi menjadi aksi"
          title="Program unggulan"
        />
        <div className="program-grid" data-stagger>
          {programCategories.map((program, index) => {
            const Icon = program.icon
            return (
              <details
                className="program-card"
                data-stagger-item
                key={program.title}
              >
                <summary>
                  <span className="program-card-top">
                    <span className="program-icon">
                      <Icon aria-hidden="true" size={21} strokeWidth={1.6} />
                    </span>
                    <span className="program-index">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </span>
                  <h3 className="program-card-title">{program.title}</h3>
                  <span className="program-card-intro">{program.intro}</span>
                  <span aria-hidden="true" className="program-expand">
                    <ArrowDown size={16} />
                  </span>
                </summary>
                <ul className="program-details">
                  {program.items.map((item) => (
                    <li key={item}>
                      <Check aria-hidden="true" size={15} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </details>
            )
          })}
        </div>
        <p className="program-footnote" data-reveal>
          Pelaksanaan setiap program disesuaikan dengan kewenangan desa, data
          kebutuhan, musyawarah, dan kemampuan pendanaan.
        </p>
      </div>
    </section>
  )
}

export function RwProgramSection() {
  return (
    <section
      aria-labelledby="rw-title"
      className="rw-section section-pad"
      id="program-rw"
    >
      <div className="page-shell">
        <div className="rw-intro-grid">
          <div data-reveal>
            <span className="eyebrow eyebrow-light">Program unggulan</span>
            <h2 id="rw-title">15 RW, semua mendapat giliran</h2>
            <p className="rw-lead">
              Rancangan alokasi gaji pokok Kepala Desa pada tahun pertama,
              dengan satu RW menerima giliran setiap bulan.
            </p>
            <a className="button button-light" href="#transparansi">
              Baca catatan akuntabilitas
              <ArrowRight aria-hidden="true" size={16} />
            </a>
          </div>
          <div className="rw-commitment" data-reveal>
            <strong>100%</strong>
            <span>gaji pokok Kepala Desa tahun pertama untuk 15 RW</span>
            <span className="rw-commitment-note">
              Bukan dana APBDes. Nominal tidak dicantumkan.
            </span>
          </div>
        </div>

        <div className="rw-schedule-head" data-reveal>
          <div>
            <span className="eyebrow eyebrow-light">Urutan giliran</span>
            <h3 id="rw-schedule-title">Satu RW setiap bulan</h3>
          </div>
          <span className="schedule-duration">
            <span>01</span>–<span>15</span> bulan
          </span>
        </div>
        <div
          aria-labelledby="rw-schedule-title"
          className="rw-grid"
          data-stagger
          role="list"
        >
          {rwSchedule.map(({ month, rw }) => (
            <article
              aria-label={`Bulan ${month}, RW ${String(rw).padStart(2, '0')}`}
              className="rw-card"
              data-stagger-item
              key={rw}
              role="listitem"
            >
              <span className="rw-month">
                Bulan {String(month).padStart(2, '0')}
              </span>
              <span className="rw-number">
                RW {String(rw).padStart(2, '0')}
              </span>
              <span aria-hidden="true" className="rw-card-arrow">
                <ArrowUpRight size={14} />
              </span>
            </article>
          ))}
        </div>
        <div className="rw-notes">
          <p>
            <Info aria-hidden="true" size={17} />
            <span>
              Putaran lengkap memerlukan 15 bulan; urutan final dapat disepakati
              dengan perwakilan RW dan diumumkan terbuka.
            </span>
          </p>
          <p>
            <ShieldCheck aria-hidden="true" size={17} />
            <span>
              Rancangan menggunakan gaji pokok Kepala Desa yang diterima secara
              sah pada tahun pertama. Penyaluran memerlukan bukti penerimaan,
              pelaporan transparan, dan telaah kepatuhan aturan.
            </span>
          </p>
        </div>
      </div>
    </section>
  )
}

export function Roadmap100Section() {
  return (
    <section
      aria-labelledby="roadmap-title"
      className="roadmap-section section-pad"
      id="roadmap"
    >
      <div className="page-shell">
        <SectionHeading
          description="Mulai dari mendengar, menyusun prioritas, lalu menyampaikan rencana yang dapat diperiksa."
          eyebrow="Langkah awal"
          title="Roadmap 100 hari"
        />
        <div className="hundred-day-grid" data-stagger>
          {firstHundredDays.map((phase, index) => (
            <article className="day-phase" data-stagger-item key={phase.period}>
              <div className="day-phase-top">
                <span className="day-phase-number">0{index + 1}</span>
                <span className="day-phase-period">{phase.period}</span>
              </div>
              <h3>{phase.title}</h3>
              <p>{phase.summary}</p>
              <ul>
                {phase.items.map((item) => (
                  <li key={item}>
                    <span className="list-dot" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="roadmap-caveat" data-reveal>
          <CircleHelp aria-hidden="true" size={18} />
          <p>
            Seratus hari pertama adalah tahap pembenahan dan perencanaan, bukan
            janji menyelesaikan seluruh pembangunan fisik.
          </p>
        </div>
      </div>
    </section>
  )
}

export function RoadmapFiveYearSection() {
  return (
    <section
      aria-labelledby="five-year-title"
      className="five-year-section section-pad"
    >
      <div className="page-shell">
        <div className="five-year-heading" data-reveal>
          <div>
            <span className="eyebrow eyebrow-light">Arah jangka menengah</span>
            <h2 id="five-year-title">Roadmap lima tahun</h2>
          </div>
        </div>
        <div className="five-year-list" data-stagger>
          {fiveYearRoadmap.map((phase, index) => (
            <article
              className="five-year-item"
              data-stagger-item
              key={phase.year}
            >
              <span className="five-year-index">0{index + 1}</span>
              <div className="five-year-year">{phase.year}</div>
              <div className="five-year-copy">
                <h3>{phase.title}</h3>
                <p>{phase.description}</p>
              </div>
              <ArrowUpRight
                aria-hidden="true"
                className="five-year-arrow"
                size={17}
              />
            </article>
          ))}
        </div>
        <p className="planning-label" data-reveal>
          <FileText aria-hidden="true" size={16} />
          Tahapan ini adalah rencana, bukan klaim capaian.
        </p>
      </div>
    </section>
  )
}

export function RegionSection() {
  return (
    <section
      aria-labelledby="region-title"
      className="region-section section-pad"
      id="wilayah"
    >
      <div className="page-shell region-layout">
        <div className="region-copy" data-reveal>
          <span className="eyebrow">Satu desa, enam dusun</span>
          <h2 id="region-title">
            Pembangunan merata dimulai dari mengenali wilayah.
          </h2>
          <p>
            Pemetaan kebutuhan dan kondisi tiap wilayah menjadi bagian dari
            rencana kerja.
          </p>
          <span className="region-source">
            <MapPin aria-hidden="true" size={15} />
            Desa Plesungan · Kecamatan Gondangrejo
          </span>
        </div>
        <div className="hamlet-grid" data-stagger>
          {hamlets.map((hamlet, index) => (
            <article className="hamlet-card" data-stagger-item key={hamlet}>
              <span className="hamlet-number">0{index + 1}</span>
              <h3 className="hamlet-name">{hamlet}</h3>
              <span aria-hidden="true" className="hamlet-icon">
                <MapPin size={16} />
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function TransparencySection() {
  return (
    <section
      aria-labelledby="transparency-title"
      className="transparency-section section-pad"
      id="transparansi"
    >
      <div className="page-shell">
        <SectionHeading
          description="Setiap program perlu memiliki indikator, sumber pendanaan, dan informasi perkembangan yang dapat diperiksa."
          eyebrow="Terbuka & bertanggung jawab"
          title="Transparansi dimulai dari informasi yang jelas."
        />
        <div className="transparency-grid">
          <article className="transparency-card" data-reveal>
            <div className="transparency-card-title">
              <span className="transparency-icon">
                <FileCheck2 aria-hidden="true" size={20} />
              </span>
              <div>
                <h3>Indikator program</h3>
              </div>
            </div>
            <ul className="transparency-list">
              {accountabilityIndicators.map((indicator) => (
                <li key={indicator}>
                  <Check aria-hidden="true" size={15} />
                  {indicator}
                </li>
              ))}
            </ul>
          </article>
          <article className="transparency-card" data-reveal>
            <div className="transparency-card-title">
              <span className="transparency-icon">
                <ShieldCheck aria-hidden="true" size={20} />
              </span>
              <div>
                <h3>Sumber pendanaan</h3>
              </div>
            </div>
            <ul className="transparency-list">
              {fundingSources.map((source) => (
                <li key={source}>
                  <Check aria-hidden="true" size={15} />
                  {source}
                </li>
              ))}
            </ul>
          </article>
        </div>
        <a className="transparency-link" href="#program-rw" data-reveal>
          Kembali ke mekanisme program 15 RW
          <ArrowRight aria-hidden="true" size={16} />
        </a>
      </div>
    </section>
  )
}
