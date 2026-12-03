# Budi Krestanto — Desa Plesungan

Landing page portofolio yang merangkum visi, tujuh misi, program unggulan,
jadwal rancangan 15 RW, roadmap, wilayah, dan prinsip transparansi. Konten
bersumber dari dokumen di `references/`; seluruh tahapan program ditampilkan
sebagai rencana, bukan klaim realisasi.

## Menjalankan aplikasi

```bash
npm install
npm run dev
```

Buka URL yang ditampilkan Vite (default `http://localhost:3000`).

## Pemeriksaan dan build

```bash
npm run typecheck
npm run lint
npm run build
npm run preview
```

## Deploy ke Vercel tanpa GitHub

TanStack Start menggunakan plugin Nitro untuk deploy ke Vercel. Deploy langsung
dari komputer ini; repositori GitHub tidak diperlukan:

```bash
npx vercel login
npx vercel
```

Ikuti prompt untuk menghubungkan direktori lokal dengan akun dan proyek Vercel.
Saat siap menerbitkan ke production:

```bash
npx vercel --prod
```

Vercel CLI mengunggah sumber proyek secara langsung. Pastikan isi yang akan
diunggah sudah sesuai sebelum menjalankan perintah deploy. File sumber di
`references/` dikecualikan dari upload dan bukan bagian dari aset publik situs.
Deployment pertama pada proyek Vercel baru dapat langsung menjadi production.

TanStack Start merender route halaman di server. File portrait web yang lebih
ringan tersedia di `public/media/budi-krestanto.jpg`; file PNG sumber tetap
disimpan di `references/`.

## Struktur utama

```text
src/
  components/
    HeroSection.tsx
    SiteFooter.tsx
    SiteHeader.tsx
    sections.tsx
  data/
    content.ts
  hooks/
    useMotionReveals.ts
  routes/
    __root.tsx
    index.tsx
  styles.css
public/
  media/
  robots.txt
references/
```

Data sumber yang belum terverifikasi—termasuk angka dasar, rincian pengalaman,
anggaran, capaian, dan informasi kontak—tidak direka dan ditandai untuk
dilengkapi. Rancangan alokasi gaji pokok Kepala Desa untuk 15 RW memerlukan
telaah kepatuhan sebelum pelaksanaan.

# website-budikrestanto
