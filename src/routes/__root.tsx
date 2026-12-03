import {
  HeadContent,
  Link,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'

import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Budi Krestanto | Rencana Kerja Desa Plesungan',
      },
      {
        name: 'description',
        content:
          'Visi, misi, program unggulan, dan rancangan tahapan kerja Budi Krestanto untuk Desa Plesungan.',
      },
      {
        property: 'og:type',
        content: 'website',
      },
      {
        property: 'og:title',
        content: 'Budi Krestanto | Desa Plesungan',
      },
      {
        property: 'og:description',
        content:
          'Kenali visi, misi, program unggulan, dan rencana pembangunan Desa Plesungan.',
      },
      {
        property: 'og:image',
        content: '/media/budi-krestanto.jpg',
      },
      {
        name: 'theme-color',
        content: '#173d31',
      },
    ],
    links: [
      {
        rel: 'icon',
        type: 'image/png',
        href: '/media/budi-krestanto-logo.png',
      },
      {
        rel: 'stylesheet',
        href: appCss,
      },
      {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com',
      },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap',
      },
    ],
  }),
  notFoundComponent: NotFoundPage,
  shellComponent: RootDocument,
})

function NotFoundPage() {
  return (
    <main aria-labelledby="not-found-title" className="not-found-page">
      <div className="page-shell">
        <span className="eyebrow">Halaman tidak ditemukan</span>
        <h1 id="not-found-title">Sepertinya Anda tersesat.</h1>
        <p>
          Alamat yang dibuka tidak tersedia. Kembali ke beranda untuk melihat
          rencana kerja Desa Plesungan.
        </p>
        <Link className="button button-primary" to="/">
          Kembali ke beranda
        </Link>
      </div>
    </main>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
