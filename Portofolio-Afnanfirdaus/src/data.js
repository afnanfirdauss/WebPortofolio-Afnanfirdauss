import sertifikatImage from './assets/sertifikat/sertifikat.jpeg'

const shot = (name) => `${import.meta.env.BASE_URL}screenshots/${name}`

export const CV_URL = `${import.meta.env.BASE_URL}cv/CV-Muhamad-Afnan-Firdaus.pdf`

export const projects = [
  {
    number: '01',
    name: 'GoWisata',
    category: 'web',
    type: 'TRAVEL / WEB APP',
    description: {
      id: 'Sistem pemesanan tiket wisata online dengan katalog destinasi, alur pemesanan, dan e-ticket.',
      en: 'An online travel ticket system with a destination catalog, booking flow, and e-tickets.',
    },
    tech: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS'],
    visual: 'travel',
    image: shot('gowisata-catalog.png'),
    year: '2026',
    role: { id: 'Frontend Developer', en: 'Frontend Developer' },
    github: 'https://github.com/afnanfirdauss/GoWisata',
    highlights: {
      id: [
        'Katalog destinasi dengan pencarian dan filter kategori',
        'Kalkulator jumlah tiket dan total pembayaran',
        'E-ticket dengan kode booking unik',
      ],
      en: [
        'Destination catalog with search and category filters',
        'Ticket quantity calculator and total payment',
        'E-ticket with a unique booking code',
      ],
    },
    gallery: [
      { id: 'Katalog destinasi', en: 'Destination catalog', image: shot('gowisata-catalog.png') },
      { id: 'Form pemesanan', en: 'Booking form', image: shot('gowisata-booking.png') },
      { id: 'Tiket saya', en: 'My tickets', image: shot('gowisata-tickets.png') },
    ],
    detail: {
      id: {
        challenge:
          'Pemesanan tiket wisata yang masih manual membuat wisatawan sulit membandingkan destinasi dan total biaya.',
        solution:
          'Katalog interaktif dengan filter, form pemesanan dengan kalkulator harga, serta e-ticket otomatis.',
        result:
          'Pengguna bisa mencari destinasi, menghitung biaya, dan menyimpan tiket dalam satu alur yang jelas.',
      },
      en: {
        challenge:
          'Manual ticket booking made it hard for travelers to compare destinations and total costs.',
        solution:
          'An interactive catalog with filters, a booking form with a price calculator, and automatic e-tickets.',
        result:
          'Users can find a destination, calculate the cost, and keep their tickets in one clear flow.',
      },
    },
  },
  {
    number: '02',
    name: 'Jelajah Nusantara',
    category: 'landing',
    type: 'TRAVEL / LANDING PAGE',
    description: {
      id: 'Pengalaman penemuan destinasi untuk menjelajahi berbagai tempat wisata di Indonesia.',
      en: 'A travel discovery experience to explore destinations across Indonesia.',
    },
    tech: ['HTML', 'CSS', 'JavaScript'],
    visual: 'travel',
    image: shot('jelajah-home.png'),
    year: '2024',
    role: { id: 'Frontend Developer', en: 'Frontend Developer' },
    github: 'https://github.com/afnanfirdauss/Website-Jelajah-Nusantara',
    highlights: {
      id: [
        'Hierarki cerita destinasi yang jelas',
        'Pencarian ringan dan cepat',
        'Navigasi nyaman di perangkat mobile',
      ],
      en: [
        'A clear destination story hierarchy',
        'Lightweight, fast search',
        'Comfortable navigation on mobile',
      ],
    },
    gallery: [
      { id: 'Halaman utama', en: 'Home page', image: shot('jelajah-home.png') },
      { id: 'Daftar destinasi', en: 'Destination list', image: shot('jelajah-destinasi.png') },
      { id: 'Detail destinasi', en: 'Destination detail', image: shot('jelajah-detail.png') },
    ],
    detail: {
      id: {
        challenge:
          'Informasi destinasi yang berat dan berantai membuat calon wisatawan cepat bosan.',
        solution:
          'Landing page visual dengan hierarki cerita, pencarian ringan, dan navigasi yang nyaman di ponsel.',
        result:
          'Pengunjung lebih mudah menemukan inspirasi destinasi dan melanjutkan ke halaman detail.',
      },
      en: {
        challenge:
          'Heavy, cluttered destination information made casual visitors lose interest quickly.',
        solution:
          'A visual landing page with clear story hierarchy, lightweight search, and comfortable mobile navigation.',
        result:
          'Visitors find destination inspiration faster and continue into the detail pages.',
      },
    },
  },
  {
    number: '03',
    name: 'MediQueue',
    category: 'system',
    type: 'HEALTHCARE / WEB APP',
    description: {
      id: 'Antarmuka pendaftaran pasien yang membantu klinik mengelola antrean dengan lebih rapi.',
      en: 'A patient registration interface designed to make clinic queues easier to manage.',
    },
    tech: ['Laravel', 'React', 'Tailwind CSS'],
    visual: 'health',
    image: shot('mediqueue-dashboard.png'),
    year: '2024',
    role: { id: 'Full Stack Developer', en: 'Full Stack Developer' },
    github: 'https://github.com/afnanfirdauss/Pendaftaran-Anggota-Dokter-Rumah-Sakit',
    highlights: {
      id: [
        'Pendaftaran pasien tanpa input berulang',
        'Nomor antrean otomatis',
        'Ringkasan pasien harian',
      ],
      en: [
        'Patient registration without repeated input',
        'Automatic queue numbers',
        'Daily patient summary',
      ],
    },
    gallery: [
      { id: 'Dasbor utama', en: 'Main dashboard', image: shot('mediqueue-dashboard.png') },
      { id: 'Panel antrean', en: 'Queue panel', image: shot('mediqueue-antrean.png') },
      { id: 'Laporan harian', en: 'Daily report', image: shot('mediqueue-laporan.png') },
    ],
    detail: {
      id: {
        challenge:
          'Pendaftaran manual menyebabkan antrean tidak jelas dan petugas mengulang input yang sama.',
        solution:
          'Form pendaftaran, nomor antrean otomatis, dan panel ringkasan pasien harian dalam satu sistem.',
        result:
          'Petugas lebih cepat melayani pasien dan pasien mendapat informasi antrean yang transparan.',
      },
      en: {
        challenge:
          'Manual registration left queues unclear and forced staff to repeat the same input.',
        solution:
          'A registration form, automatic queue numbers, and a daily patient summary panel in one system.',
        result:
          'Staff serve patients faster and patients get transparent queue information.',
      },
    },
  },
]

export const skillGroups = [
  {
    key: 'frontend',
    items: [
      { name: 'React', level: 90 },
      { name: 'JavaScript', level: 85 },
      { name: 'Tailwind CSS', level: 88 },
    ],
  },
  {
    key: 'backend',
    items: [
      { name: 'PHP / Laravel', level: 78 },
      { name: 'MySQL', level: 75 },
      { name: 'REST API', level: 72 },
    ],
  },
  {
    key: 'craft',
    items: [
      { name: 'UI Design', level: 80 },
      { name: 'Responsive Layout', level: 92 },
      { name: 'Motion Detail', level: 70 },
    ],
  },
]

// Hanya sertifikat asli yang ditampilkan.
export const certificates = [
  {
    number: '01',
    title: 'Frontend Development',
    issuer: 'SERTIFIKAT',
    year: '2025',
    tag: 'SERTIFIKAT',
    image: sertifikatImage,
  },
]

// TODO: ganti dengan nomor WhatsApp asli Anda (format internasional, tanpa tanda +).
export const WHATSAPP_NUMBER = '6281234567890'
export const EMAIL = 'afnanfirdaus@gmail.com'
