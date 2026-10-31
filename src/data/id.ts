import type {
  PortfolioData,
  Profile,
  TechStack,
  JourneyItem,
  Project,
  OrganizationItem,
} from '../types/portfolio';

export const idProfile: Profile = {
  name: 'MUHAMAD PRINALDI',
  role: 'Full Stack Developer',
  title: 'Junior Web & Software Engineer',
  tagline: 'Mahasiswa Teknik Informatika Semester 5 dan solo web developer yang membangun aplikasi web dengan Next.js, Node.js, dan Supabase.',
  greeting: 'HAI, SAYA MUHAMAD PRINALDI.',
  handle: '@prnldiiii',
  onlineStatus: 'TERSEDIA UNTUK BEKERJA',
  codeSnippet: `// Fokus: Aplikasi web fungsional dan modular
const developer = {
  nama: "Muhamad Prinaldi",
  kampus: "Universitas Kuningan",
  status: "Mahasiswa Semester 5",
  organisasi: "HIMA TI (sejak 2024)",
  stackUtama: ["Next.js", "Node.js", "Supabase", "TypeScript", "Tailwind CSS"]
};`,
  floatingBadges: [
    'REKAYASA WEB',
    'NEXT.JS',
    'NODE.JS',
    'SUPABASE',
    'TYPESCRIPT',
    'HIMA TI',
  ],
  aboutHeadline: 'Junior Web & Software Engineer yang berfokus pada rekayasa sistem web fungsional, arsitektur modular, dan integritas data.',
  about: [
    'Saya Muhamad Prinaldi, mahasiswa semester 5 Teknik Informatika di Universitas Kuningan yang mendalami rekayasa web secara mandiri (solo developer). Saya terbiasa merancang antarmuka web yang bersih sekaligus membangun arsitektur sistem yang terstruktur menggunakan ekosistem Next.js, Node.js murni, TypeScript, dan Supabase untuk menghasilkan aplikasi web yang fungsional, presisi, dan siap produksi.',
    'Selain perkuliahan, saya aktif mentransformasikan kebutuhan riil menjadi solusi digital, mulai dari membangun sistem informasi dan rekapitulasi penilaian lomba berskala besar (AGP) dengan live scoreboard, aplikasi web photobooth komersial interaktif via iPad, hingga portal informasi instansi. Di lingkungan kampus, saya aktif di Himpunan Mahasiswa Teknik Informatika (HIMA TI) sejak 2024, memimpin pelaksanaan program kerja serta membimbing kaderisasi mahasiswa baru.',
    'Bagi saya, rekayasa perangkat lunak adalah tentang kejelasan logika dan keandalan sistem. Setiap perancangan struktur basis data, modularitas komponen kode, dan alur pengalaman pengguna dirancang secara terencana untuk menyederhanakan proses yang rumit menjadi solusi digital yang tenang, efisien, dan bernilai guna nyata.'
  ],
  location: 'Indonesia',
  locationCity: 'BANDUNG, ID',
  email: 'muhamadprinaldi123@gmail.com',
  resumeUrl: '/resume.pdf',
  photoUrl: '/assets/photo-pribadi-print.jpg',
  statusText: 'TERSEDIA UNTUK BEKERJA',
  currentDateText: '15 OKT 2026',
  academic: {
    university: 'UNIVERSITAS KUNINGAN',
    major: 'TEKNIK INFORMATIKA (SEMESTER 5)',
    graduationBadge: 'SEMESTER 5 MAHASISWA',
    coursesTitle: 'MATA KULIAH RELEVAN:',
    courses: ['Web Design', 'Pemrograman Web', 'Sistem Basis Data', 'Rekayasa Perangkat Lunak', 'Analisis & Perancangan Sistem'],
    gpaScore: '3.84',
    gpaMax: '4.00 IPK',
    gpaLabel: 'IPK',
    gpaStatus: 'SANGAT MEMUASKAN',
  },
  socials: {
    github: 'https://github.com/Prinaldi77',
    instagram: 'https://www.instagram.com/prnldiiii/',
  },
};

export const idTechStack: TechStack[] = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React', level: 'Mahir' },
      { name: 'TypeScript', level: 'Menengah' },
      { name: 'Tailwind CSS', level: 'Mahir' },
      { name: 'Bootstrap', level: 'Mahir' },
    ],
  },
  {
    category: 'Mobile',
    skills: [
      { name: 'Kotlin', level: 'Menengah' },
      { name: 'Dart', level: 'Menengah' },
    ],
  },
  {
    category: 'Backend & Database',
    skills: [
      { name: 'Node.js', level: 'Mahir' },
      { name: 'Next.js', level: 'Mahir' },
      { name: 'PHP', level: 'Menengah' },
      { name: 'MySQL', level: 'Mahir' },
      { name: 'Supabase', level: 'Menengah' },
    ],
  },
  {
    category: 'IoT & Embedded',
    skills: [
      { name: 'ESP32', level: 'Menengah' },
      { name: 'PlatformIO', level: 'Menengah' },
      { name: 'C++', level: 'Menengah' },
    ],
  },
  {
    category: 'Tools & Dev',
    skills: [
      { name: 'Git', level: 'Mahir' },
      { name: 'Postman', level: 'Menengah' },
      { name: 'Android Studio', level: 'Menengah' },
      { name: '9Router', level: 'Mahir' },
      { name: 'Antigravity', level: 'Mahir' },
      { name: 'VS Code', level: 'Mahir' },
    ],
  },
];

export const idJourney: JourneyItem[] = [
  {
    id: 'journey-1',
    year: '2026',
    roleBadge: 'AKTIF',
    role: 'MAHASISWA SEMESTER 5 & SOLO DEVELOPER',
    company: 'Universitas Kuningan & Proyek Mandiri',
    location: 'Bandung, ID',
    period: '2025 - Sekarang',
    hasArchive: true,
    archiveLabel: 'FOKUS SAAT INI',
    description: [
      'Menempuh perkuliahan semester 5 Teknik Informatika di Universitas Kuningan dengan fokus mendalami full-stack web development secara mandiri (solo developer).',
      'Membangun aplikasi web modular siap pakai menggunakan Next.js, Node.js murni, dan Supabase untuk kebutuhan nyata maupun ajang kegiatan.',
      'Mengeksplorasi optimasi performa antarmuka, arsitektur database relasional, dan integrasi continuous deployment di Vercel.'
    ],
    technologies: ['NEXT.JS', 'NODE.JS', 'SUPABASE', 'TYPESCRIPT', 'TAILWIND CSS'],
  },
  {
    id: 'journey-2',
    year: '2025',
    roleBadge: 'ORGANISASI & PROYEK',
    role: 'PENGURUS HIMA TI & INISIATIF PROYEK',
    company: 'Himpunan Mahasiswa TI & Inisiatif Mandiri',
    location: 'Universitas Kuningan',
    period: '2024 - 2025',
    hasArchive: true,
    archiveLabel: 'REPO PROYEK',
    description: [
      'Melanjutkan kepengurusan aktif di Himpunan Mahasiswa Teknik Informatika (HIMA TI) dalam berbagai kegiatan teknologi dan kolaborasi kemahasiswaan.',
      'Membangun sistem informasi dan rekapitulasi nilai perlombaan Aktivitas Gerakan Pramuka (AGP) dengan fitur live scoreboard dan rekapitulasi penilaian juri.',
      'Menciptakan dan memonetisasi Photobooth Karta berbasis web di iPad dengan fitur bingkai estetis dan pengunduhan instan via scan QR Code untuk perayaan puncak HUT RI.'
    ],
    technologies: ['NEXT.JS', 'NODE.JS', 'SUPABASE', 'CANVAS API', 'QR CODE SCAN'],
  },
  {
    id: 'journey-3',
    year: '2024',
    roleBadge: 'PONDASI',
    role: 'MASUK HIMA TI & PROYEK WEB PERTAMA',
    company: 'Mata Kuliah Web Design & HIMA TI',
    location: 'Kuningan, ID',
    period: '2023 - 2024',
    hasArchive: true,
    archiveLabel: 'ARSIP LAB',
    description: [
      'Resmi bergabung menjadi anggota Himpunan Mahasiswa Teknik Informatika (HIMA TI) pada tahun 2024 dan mulai aktif di lingkungan teknologi kampus.',
      'Membangun proyek web pertama secara mandiri: Sistem Informasi Pramuka SMPN 2 Katapang untuk memenuhi tugas mata kuliah Web Design menggunakan Node.js murni.',
      'Menguasai fondasi utama pemrograman web: manipulasi DOM JavaScript, routing Express, CSS responsif, serta pengarsipan dokumentasi digital.'
    ],
    technologies: ['MURNI NODE.JS', 'EXPRESS', 'JAVASCRIPT', 'WEB DESIGN', 'MYSQL'],
  },
];

export const idProjects: Project[] = [
  {
    id: 'project-1',
    category: 'APLIKASI WEB FULL-STACK',
    title: 'SISTEM INFORMASI & REKAPITULASI NILAI AGP',
    description: 'Pusat sistem informasi dan rekapitulasi nilai terintegrasi untuk perlombaan Aktivitas Gerakan Pramuka (AGP). Dilengkapi landing page informasi jadwal dan lokasi lomba untuk peserta, papan skor real-time (live score), serta panel panitia di balik layar untuk merekapitulasi penilaian dari berbagai mata lomba secara terstruktur.',
    tags: ['Next.js', 'Node.js', 'Supabase', 'TypeScript', 'Tailwind CSS'],
    imageUrl: '/projects/mockup-agp.jpg',
    caseStudyUrl: 'https://github.com/Prinaldi77/Rekapitulasi_Agp',
    githubUrl: 'https://github.com/Prinaldi77/Rekapitulasi_Agp',
    featured: true,
    metrics: [
      { label: 'FRONTEND', value: 'NEXT.JS APPS' },
      { label: 'BACKEND', value: 'NODE.JS API' },
      { label: 'DATABASE', value: 'SUPABASE' },
    ],
  },
  {
    id: 'project-2',
    category: 'TUGAS MATA KULIAH WEB DESIGN',
    title: 'SISTEM INFORMASI PRAMUKA SMPN 2 KATAPANG',
    description: 'Proyek web pertama yang dibangun secara mandiri untuk pemenuhan tugas mata kuliah Web Design. Berfungsi sebagai sarana informasi profil pangkalan gugus depan SMPN 2 Katapang, publikasi jadwal kegiatan rutin, dan arsip galeri dokumentasi kepramukaan menggunakan murni Node.js.',
    tags: ['Murni Node.js', 'Express.js', 'JavaScript', 'Web Design', 'MySQL'],
    imageUrl: '/projects/mockup-katapang.jpg',
    caseStudyUrl: 'https://github.com/Prinaldi77',
    githubUrl: 'https://github.com/Prinaldi77',
    featured: true,
    metrics: [
      { label: 'KONTEKS', value: 'TUGAS KULIAH' },
      { label: 'RUNTIME', value: 'MURNI NODE.JS' },
      { label: 'PERAN', value: 'SOLO DEVELOPER' },
    ],
  },
  {
    id: 'project-3',
    category: 'PROYEK WEB KOMERSIAL MANDIRI',
    title: 'APLIKASI WEB PHOTOBOOTH KARTA',
    description: 'Aplikasi web photobooth komersial hasil inisiatif mandiri untuk memonetisasi kebutuhan acara perayaan puncak HUT RI Agustus di daerah (Karang Taruna). Dijalankan langsung melalui web di perangkat iPad, menyediakan pemilihan bingkai/frame tematik estetis, dan pengunduhan hasil foto instan ke galeri HP pengunjung via scan QR Code.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel', 'QR Code Scan'],
    imageUrl: '/projects/mockup-photobooth.jpg',
    caseStudyUrl: 'https://github.com/Prinaldi77',
    githubUrl: 'https://github.com/Prinaldi77',
    featured: false,
    metrics: [
      { label: 'PERANGKAT', value: 'IPAD BROWSER' },
      { label: 'PENGIRIMAN', value: 'SCAN QR CODE' },
      { label: 'DEPLOYMENT', value: 'VERCEL' },
    ],
  },
  {
    id: 'project-4',
    category: 'APLIKASI KEUANGAN MOBILE',
    title: 'DOMPETKU: APLIKASI KEUANGAN OFFLINE-FIRST',
    description: 'Aplikasi pencatat uang Android yang dibangun supaya angkanya tidak bisa menyimpang: setiap nominal ditulis lewat satu ledger service di dalam satu transaksi SQLite, jadi saldo selalu diturunkan dari catatan, bukan disimpan terpisah. Sudah termasuk kunci aplikasi PIN + sidik jari, backup & restore berbasis file dengan pemeriksaan integritas, dan rincian pengeluaran per kategori. Berjalan penuh offline: tanpa backend, tanpa akun, tanpa izin jaringan.',
    tags: ['Flutter', 'Dart', 'Drift', 'Riverpod', 'go_router', 'local_auth', 'Material 3'],
    imageUrl: '/projects/dompetku-portfolio-hero-mobile.png',
    imageAlt: 'DompetKu di dua ponsel Android: layar kunci PIN dan sidik jari di samping layar beranda yang menampilkan saldo utama dan transaksi terbaru.',
    caseStudyUrl: 'https://github.com/Prinaldi77/Dompet-Ku/blob/main/prd_aplikasi_keuangan_flutter_v1.3.md',
    githubUrl: 'https://github.com/Prinaldi77/Dompet-Ku',
    featured: false,
    metrics: [
      { label: 'FRONTEND', value: 'FLUTTER / MATERIAL 3' },
      { label: 'PENYIMPANAN', value: 'SQLITE (DRIFT)' },
      { label: 'KEAMANAN', value: 'PIN + BIOMETRIK' },
    ],
  },
];

export const idOrganizations: OrganizationItem[] = [
  {
    id: 'org-1',
    name: 'HIMPUNAN MAHASISWA TEKNIK INFORMATIKA (HIMA TI)',
    institution: 'Universitas Kuningan',
    period: '2024 - Sekarang',
    logoText: 'HIMA TI',
    roles: [
      {
        role: 'Kepala Divisi Organisasi',
        period: '2026 - 2027',
      },
      {
        role: 'Pengurus Aktif HIMA TI',
        period: '2024 - 2026',
      },
    ],
    programs: [
      {
        number: '01',
        title: 'TECNOVERSARY VOL II',
        role: 'Koordinator Seksi Acara',
        location: 'Kuningan, ID',
        date: '',
      },
      {
        number: '02',
        title: 'CONNECT & CODE',
        role: 'Anggota Seksi Acara',
        location: 'Kuningan, ID',
        date: '',
      },
    ],
  },
];

export const idData: PortfolioData = {
  profile: idProfile,
  personalInfo: idProfile,
  techStack: idTechStack,
  skillCategories: idTechStack,
  journey: idJourney,
  experiences: idJourney,
  organizations: idOrganizations,
  navItems: [
    { label: 'BERANDA', href: '#home' },
    { label: 'TENTANG', href: '#about' },
    { label: 'PROYEK', href: '#projects' },
    { label: 'PERJALANAN', href: '#journey' },
    { label: 'BUKU TAMU', href: '#guestbook' },
    { label: 'KONTAK', href: '#contact' },
  ],
  sectionHeaders: {
    about: {
      eyebrow: 'PROFIL',
      title: 'TENTANG SAYA',
      description: 'Latar belakang akademik, fokus rekayasa sistem, dan kompetensi teknis.',
    },
    skills: {
      eyebrow: 'KEMAMPUAN',
      title: 'TECH STACK',
      description: 'Teknologi dan perkakas yang digunakan dalam alur rekayasa frontend dan backend.',
    },
    projects: {
      eyebrow: 'PORTOFOLIO',
      title: 'KARYA TERPILIH',
      description: 'Sistem web fungsional yang berorientasi pada ketepatan data, arsitektur bersih, dan kemudahan pemeliharaan.',
    },
    experience: {
      eyebrow: 'TONGGAK PERTUMBUHAN',
      title: 'PERJALANAN SAYA',
      description: 'Langkah kunci: dari laboratorium perkuliahan hingga pengembangan perangkat lunak siap produksi.',
    },
    contact: {
      eyebrow: 'HUBUNGI SAYA',
      title: 'KONTAK SAYA',
      description: 'Punya ide proyek atau pertanyaan rekayasa perangkat lunak? Kirim pesan langsung kapan saja.',
    },
  },
  labels: {
    resumeButton: 'RESUME',
    downloadCvButton: 'UNDUH RESUME',
    hireMeButton: 'HUBUNGI SAYA',
    exploreProjectsButton: 'JELAJAHI PROYEK',
    contactMeButton: 'HUBUNGI SAYA',
    liveDemoButton: 'LIHAT DEMO',
    caseStudyButton: 'LIHAT DETAIL',
    sourceCodeButton: 'KODE SUMBER',
    featuredBadge: 'FEATURED',
    statusLabel: 'Status',
    locationLabel: 'Lokasi',
    emailLabel: 'Email',
    formNameLabel: 'Nama Lengkap',
    formEmailLabel: 'Alamat Email',
    formMessageLabel: 'Pesan Anda',
    formSubmitButton: 'Kirim Pesan',
    formSuccessTitle: 'Pesan Terkirim',
    formSuccessDesc: 'Terima kasih telah menghubungi. Saya akan membalas ke email Anda secepatnya.',
    formResetButton: 'Kirim Pesan Lain',
    copyrightText: 'Seluruh hak cipta dilindungi.',
    backToTopLabel: 'Kembali ke atas',
    guestbookButton: 'Buku Tamu',
    scrollDownLabel: 'GULIR KE BAWAH',
    todayPrefix: 'HARI INI:',
  },
  guestbook: {
    title: '~/guestbook.log',
    subtitle: 'Tanda tangan dan catatan dari pengunjung',
    statusLive: 'LIVE',
    signatureCountLabel: 'total catatan',
    loginPrompt: 'Masuk untuk Menulis Pesan',
    githubButton: 'GitHub',
    googleButton: 'Google',
    emptyText: 'Belum ada catatan pengunjung. Masuk menggunakan GitHub atau Google untuk meninggalkan pesan pertama.',
    footerNotice: 'Silakan masuk dengan GitHub atau Google untuk menulis pesan.',
    inputPlaceholder: 'Tuliskan pesan atau masukan konstruktif Anda...',
    sendButton: 'Kirim Pesan',
    entries: [],
  },
  projects: idProjects,
};

export default idData;
