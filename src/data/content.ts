import type { LucideIcon } from 'lucide-react'
import {
  Handshake,
  HeartPulse,
  Landmark,
  Sprout,
  UsersRound,
  WalletCards,
  Wrench,
} from 'lucide-react'

export const navigation = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Profil', href: '#profil' },
  { label: 'Visi & Misi', href: '#visi-misi' },
  { label: 'Program', href: '#program' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Wilayah', href: '#wilayah' },
  { label: 'Transparansi', href: '#transparansi' },
]

export const vision =
  'Mewujudkan Desa Plesungan yang maju, merata, sejahtera, dan mandiri.'

export const missions = [
  {
    title: 'Pemerintahan amanah',
    description:
      'Menghadirkan pelayanan yang jelas dan cepat, transparansi informasi, serta aspirasi warga yang dicatat dan ditindaklanjuti.',
    image: '/media/missions/pemerintahan.svg',
  },
  {
    title: 'Pembangunan merata',
    description:
      'Memetakan kebutuhan infrastruktur di enam dusun dan menyusun prioritas berdasarkan kebutuhan, urgensi, manfaat, serta kemampuan anggaran.',
    image: '/media/missions/pembangunan.svg',
  },
  {
    title: 'Ekonomi dan UMKM',
    description:
      'Mendata usaha, memperkuat pemasaran produk lokal, dan membuka peluang promosi, pelatihan, serta kemitraan usaha.',
    image: '/media/missions/ekonomi.svg',
  },
  {
    title: 'Pemuda produktif',
    description:
      'Mendorong pelatihan keterampilan, kreativitas, olahraga, kewirausahaan, dan kegiatan karang taruna.',
    image: '/media/missions/pemuda.svg',
  },
  {
    title: 'Lingkungan sehat',
    description:
      'Memetakan kebutuhan air bersih, menjaga drainase dan sanitasi, serta mengedukasi pemilahan sampah dan perawatan fasilitas.',
    image: '/media/missions/lingkungan.svg',
  },
  {
    title: 'Kesehatan dan sosial',
    description:
      'Mendukung Posyandu dan lansia, berkoordinasi dengan Puskesmas, serta memberi perhatian kepada kelompok rentan.',
    image: '/media/missions/kesehatan.svg',
  },
  {
    title: 'Gotong royong',
    description:
      'Menguatkan koordinasi RT/RW, BPD, LPMD, dan kelompok masyarakat melalui musyawarah serta partisipasi tanpa paksaan.',
    image: '/media/missions/gotong-royong.svg',
  },
] satisfies Array<{
  title: string
  description: string
  image: string
}>

export const programCategories = [
  {
    title: 'Pemerintahan & pelayanan',
    intro:
      'Pelayanan yang mudah dipahami, terbuka, dan memiliki tindak lanjut.',
    icon: Landmark,
    items: [
      'Menjelaskan alur dan persyaratan layanan.',
      'Menyediakan informasi melalui kanal resmi desa.',
      'Mencatat pengaduan dan mengevaluasi tindak lanjutnya.',
      'Mempublikasikan ringkasan APBDes, kegiatan, dan realisasi sesuai aturan.',
    ],
  },
  {
    title: 'Pembangunan wilayah',
    intro: 'Prioritas infrastruktur disusun dari kondisi dan usulan warga.',
    icon: Wrench,
    items: [
      'Memetakan kondisi jalan, drainase, penerangan, air, dan fasilitas umum.',
      'Mengumpulkan usulan melalui RT/RW dan musyawarah desa.',
      'Mengintegrasikan perbaikan jalan dengan drainase bila sesuai kebutuhan.',
      'Mengusulkan kebutuhan di luar kewenangan desa kepada instansi terkait.',
    ],
  },
  {
    title: 'Ekonomi & UMKM',
    intro:
      'Membuka ruang bagi produk lokal dan usaha rumahan untuk berkembang.',
    icon: WalletCards,
    items: [
      'Mendata UMKM dan menyusun katalog produk lokal.',
      'Mengadakan pelatihan pemasaran digital sesuai kebutuhan.',
      'Mendorong promosi dan bazar bila diperlukan.',
      'Menyediakan informasi kemitraan, kerja, dan pembiayaan resmi.',
    ],
  },
  {
    title: 'Pemuda produktif',
    intro:
      'Keterampilan, kreativitas, dan inisiatif pemuda menjadi bagian rencana.',
    icon: UsersRound,
    items: [
      'Menyelenggarakan pelatihan keterampilan dan kewirausahaan.',
      'Mendukung kegiatan kreativitas, olahraga, dan karang taruna.',
      'Menghubungkan pemuda dengan informasi kerja dan pelatihan.',
    ],
  },
  {
    title: 'Lingkungan',
    intro:
      'Lingkungan yang terawat dimulai dari data kebutuhan dan kebiasaan bersama.',
    icon: Sprout,
    items: [
      'Memetakan kebutuhan air bersih dan sanitasi.',
      'Memelihara drainase dan fasilitas lingkungan.',
      'Mendorong edukasi pemilahan sampah dan kerja bakti.',
    ],
  },
  {
    title: 'Kesehatan & sosial',
    intro:
      'Dukungan layanan dasar dilaksanakan sesuai kewenangan dan data kebutuhan.',
    icon: HeartPulse,
    items: [
      'Mendukung Posyandu dan kegiatan untuk lansia.',
      'Berkoordinasi dengan Puskesmas dan layanan terkait.',
      'Menyampaikan informasi bantuan sosial serta perhatian bagi kelompok rentan.',
    ],
  },
  {
    title: 'Gotong royong',
    intro: 'Perencanaan dan pelaksanaan melibatkan warga tanpa paksaan.',
    icon: Handshake,
    items: [
      'Berkoordinasi berkala dengan RT/RW, BPD, LPMD, dan kelompok masyarakat.',
      'Menggali kebutuhan serta menyepakati prioritas melalui musyawarah.',
      'Mendokumentasikan aspirasi dan tindak lanjut.',
      'Mendukung kegiatan sosial, budaya, olahraga, dan kepemudaan.',
    ],
  },
] satisfies Array<{
  title: string
  intro: string
  icon: LucideIcon
  items: string[]
}>

export const rwSchedule = Array.from({ length: 15 }, (_, index) => ({
  month: index + 1,
  rw: index + 1,
}))

export const firstHundredDays = [
  {
    period: 'Hari 1–30',
    title: 'Dengar & data',
    summary: 'Menghimpun aspirasi serta menyusun data awal kebutuhan.',
    items: [
      'Aspirasi warga',
      'Kondisi jalan dan drainase',
      'Kebutuhan air dan fasilitas',
      'Data UMKM dan pemuda',
    ],
  },
  {
    period: 'Hari 31–60',
    title: 'Susun prioritas',
    summary: 'Mengolah data menjadi peta kebutuhan dan prioritas kerja.',
    items: [
      'Peta kebutuhan enam dusun',
      'Skala prioritas',
      'Pembagian kewenangan',
      'Perkiraan sumber pendanaan',
    ],
  },
  {
    period: 'Hari 61–100',
    title: 'Umumkan rencana',
    summary: 'Menyampaikan hasil pendataan dan jadwal tindak lanjut.',
    items: [
      'Sampaikan hasil pendataan',
      'Mulai pembenahan layanan',
      'Tetapkan jadwal tindak lanjut',
      'Laporkan perkembangan',
    ],
  },
]

export const fiveYearRoadmap = [
  {
    year: 'Tahun 1',
    title: 'Pembenahan & pemetaan',
    description: 'Layanan, data enam dusun, kondisi infrastruktur, dan UMKM.',
  },
  {
    year: 'Tahun 2',
    title: 'Pembangunan prioritas',
    description: 'Perbaikan sesuai perencanaan dan kemampuan anggaran.',
  },
  {
    year: 'Tahun 3',
    title: 'Pengembangan ekonomi',
    description: 'Promosi produk lokal, keterampilan, dan kemitraan.',
  },
  {
    year: 'Tahun 4',
    title: 'Penguatan layanan',
    description: 'Pemeliharaan aset dan evaluasi program.',
  },
  {
    year: 'Tahun 5',
    title: 'Evaluasi & keberlanjutan',
    description: 'Laporan capaian dan rencana tindak lanjut.',
  },
]

export const hamlets = [
  'Blembem',
  'Grumbulpring',
  'Tunggulrejo',
  'Ngrancang',
  'Ingasrejo',
  'Dalon',
]

export const accountabilityIndicators = [
  'Waktu pelayanan dan tindak lanjut aduan',
  'Pekerjaan infrastruktur yang selesai',
  'UMKM terdata dan ikut pembinaan',
  'Kegiatan kesehatan dan sosial',
  'Kondisi fasilitas lingkungan',
]

export const fundingSources = [
  'APBDes sesuai aturan dan kewenangan',
  'Bantuan pemerintah sesuai persyaratan',
  'Program instansi terkait',
  'Kemitraan yang sah dan transparan',
  'Swadaya sukarela tanpa paksaan',
]
