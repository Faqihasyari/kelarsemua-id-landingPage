export const site = {
  name: 'kelarsemua.id',
  tagline: 'Biar kamu fokus istirahat, urusan lain kelar semua.',
  area: 'Cirebon dan sekitarnya',
  hours: '08.00-20.00 WIB',
  // TODO: ganti dengan nomor WhatsApp asli sebelum deploy.
  whatsapp: '6281234567890',
  whatsappDisplay: '0812-3456-7890',
  // TODO: ganti dengan email asli sebelum deploy.
  email: 'halo@kelarsemua.id',
  // Isi kalau akunnya sudah ada, lalu tampilkan di footer.
  instagram: '',
  tiktok: '',
} as const;

export function waLink(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { label: 'Layanan', href: '/#layanan' },
  { label: 'Kenapa Kami', href: '/#kenapa-kami' },
  { label: 'Cara Kerja', href: '/#cara-kerja' },
  { label: 'Khusus Cirebon', href: '/#cirebon' },
  { label: 'FAQ', href: '/#faq' },
];

export const heroFacts = [
  { icon: 'tag', label: 'Mulai Rp 3.000' },
  { icon: 'stopwatch', label: 'Fast track tersedia' },
  { icon: 'clock', label: 'Buka 08.00-20.00 WIB' },
  { icon: 'check', label: 'Konsultasi gratis' },
];

export const benefits = [
  {
    icon: 'moon',
    tone: 'blush',
    iconColor: '#B24A36',
    title: 'Deadline numpuk & kurang tidur',
    body: 'Tugas kuliah, laporan, review jurnal, sampai slide presentasi menumpuk jadi satu. Kamu butuh bantuan merapikan prioritas, bukan begadang lagi.',
    note: 'Biar kamu bisa istirahat.',
    noteIcon: 'moon',
    tint: false,
  },
  {
    icon: 'browser',
    tone: 'peach',
    iconColor: '#B9761F',
    title: 'Ingin bikin web tapi gaptek atau gak sempat',
    body: 'Butuh landing page untuk jualan, portofolio, atau tugas web development, tapi bingung mulai dari mana dan tidak punya waktu.',
    note: 'Brief dulu, sisanya kami urus.',
    noteIcon: 'check',
    tint: false,
  },
  {
    icon: 'pin',
    tone: 'mist',
    iconColor: '#12463C',
    title: 'Urusan offline Cirebon menumpuk',
    body: 'Sedang di luar kota, sibuk kerja, atau tidak ada yang bisa dimintai tolong untuk antar berkas, beli barang, dan antre?',
    note: 'Khusus Cirebon & sekitarnya.',
    noteIcon: 'pin',
    tint: true,
  },
];

export type ServiceItem = { label: string; meta: string };

export const services = [
  {
    title: 'Joki ketik & tugas',
    description: 'Pengerjaan rapi, rata kanan-kiri, sesuai format buku pedoman kampus atau sekolah.',
    icon: 'doc',
    tone: 'mist',
    iconColor: '#12463C',
    badge: 'Mulai Rp 3.000',
    featured: false,
    items: [
      { label: 'Makalah ilmiah / tugas', meta: 'Rp 4.000 / halaman' },
      { label: 'Laporan PKL / magang', meta: 'Rp 4.000 / halaman' },
      { label: 'PPT presentasi modern', meta: 'Rp 3.000 / slide' },
      { label: 'Skripsi / format dokumen', meta: 'Konsultasi dulu' },
    ] as ServiceItem[],
    cta: 'Pesan joki ketik',
    wa: 'Halo kelarsemua.id, saya mau pesan jasa joki ketik & tugas. Ini brief singkatnya:',
  },
  {
    title: 'Jasa desain',
    description: 'Visual yang rapi dan komunikatif untuk kebutuhan event, kantor, bisnis, dan akademik.',
    icon: 'pen',
    tone: 'peach',
    iconColor: '#B9761F',
    badge: 'Desain kreatif',
    featured: false,
    items: [
      { label: 'ID card panitia / kantor', meta: 'Bisa cetak' },
      { label: 'Pamflet / flyer / brosur', meta: 'High res' },
      { label: 'Sertifikat & piagam', meta: 'Template rapi' },
      { label: 'Banner / spanduk / backdrop', meta: 'Custom ukuran' },
    ] as ServiceItem[],
    cta: 'Pesan jasa desain',
    wa: 'Halo kelarsemua.id, saya mau pesan jasa desain. Ini brief singkatnya:',
  },
  {
    title: 'Joki tugas coding & web',
    description: 'Pengerjaan tugas coding, source code rapi, penjelasan alur program, dan website siap pakai.',
    icon: 'code',
    tone: 'mist',
    iconColor: '#12463C',
    badge: 'Sesuai brief',
    featured: true,
    items: [
      { label: 'Website landing page', meta: 'Brief dulu' },
      { label: 'Website portofolio pribadi', meta: 'Portofolio' },
      { label: 'Website POS (point of sale / kasir)', meta: 'Plus aplikasi' },
      { label: 'Lainnya, sesuai request tugas', meta: 'Fleksibel' },
    ] as ServiceItem[],
    cta: 'Konsultasi coding & web',
    wa: 'Halo kelarsemua.id, saya mau konsultasi coding & web. Ini kebutuhan saya:',
  },
];

export const steps = [
  {
    number: '01',
    title: 'Ceritain kebutuhanmu',
    body: 'Kirim detail tugas, konsep website, atau barang yang ingin kamu titipkan lewat WhatsApp. Sertakan referensi atau materi yang sudah kamu punya.',
  },
  {
    number: '02',
    title: 'Estimasi & kesepakatan',
    body: 'Kami pelajari kebutuhanmu, lalu beri estimasi biaya dan waktu yang jelas. Kalau cocok, kita sepakati sebelum pekerjaan mulai.',
  },
  {
    number: '03',
    title: 'Duduk manis, beres',
    body: 'Kamu tinggal santai atau lanjut beraktivitas. Kami kerjakan sesuai brief dan kabari begitu hasilnya siap.',
  },
];

export const fastTrackNotes = [
  {
    icon: 'clock',
    title: 'Jam operasional',
    body: '08.00-20.00 WIB, setiap hari.',
  },
  {
    icon: 'stopwatch',
    title: 'Fast track',
    body: 'Tersedia untuk pesanan mendesak. Konfirmasi slot dulu.',
  },
  {
    icon: 'check',
    title: 'Konsultasi',
    body: 'Gratis, tanpa kewajiban langsung memesan.',
  },
  {
    icon: 'doc',
    title: 'Brief & materi',
    body: 'Kirim referensi, format, dan deadline di awal.',
  },
];

export const cirebonTags = [
  'Antar berkas',
  'Titip beli',
  'Antre',
  'Cetak dokumen',
  'Bantuan ringan',
];

export const faqs = [
  {
    q: 'Apa yang perlu disiapkan sebelum pesan?',
    a: 'Brief singkat, deadline, format atau referensi, dan materi yang sudah kamu punya. Kalau belum lengkap, kirim dulu apa adanya, nanti kami bantu rapikan.',
  },
  {
    q: 'Berapa lama pengerjaan biasanya?',
    a: 'Tergantung jenis layanan dan tingkat kesulitannya. Setelah brief masuk, kami beri estimasi waktu sebelum kamu memutuskan.',
  },
  {
    q: 'Apakah bisa minta fast track?',
    a: 'Bisa, selama slot fast track masih tersedia. Sampaikan deadline kamu saat konsultasi, kami konfirmasi apakah pesanan bisa dikejar.',
  },
  {
    q: 'Konsultasinya benar-benar gratis?',
    a: 'Iya. Kamu bisa tanya, kirim brief, dan minta estimasi tanpa harus langsung memesan.',
  },
  {
    q: 'Area mana saja untuk jasa offline Cirebon?',
    a: 'Kami melayani Cirebon dan sekitarnya. Untuk lokasi yang lebih jauh, tanyakan dulu supaya bisa dicek jangkauannya.',
  },
  {
    q: 'Bagaimana cara memesan?',
    a: 'Chat WhatsApp, ceritakan kebutuhan dan deadline, lalu kirim materi atau referensi. Kami balas dengan estimasi harga dan waktu. Kalau setuju, pekerjaan mulai.',
  },
];
