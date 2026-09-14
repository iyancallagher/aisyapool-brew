// ─── Venue Data ─────────────────────────────────────────────────────────────

export const venue = {
  name: 'Aisya Poolside & brew',
  tagline: 'Café & Poolside',
  address: 'Perum Pinang Bahari, Jl. Nirmala Blk. A5-A6',
  coordinates: { lat: -0.5265729984459595, lng: 117.12729364935791 },
  googleMapsUrl: 'https://maps.app.goo.gl/eT4zzpszvEThH1P57',
  whatsapp: {
    cs:        { number: '6281234567890', label: 'Customer Service',       message: 'Halo! Saya ingin bertanya tentang menu dan fasilitas Aisya Pool 😊' },
    catering:  { number: '6281234567891', label: 'Reservasi Katering',     message: 'Halo! Saya tertarik dengan paket katering Aisya Pool. Bisa info lebih lanjut? 🍽️' },
    event:     { number: '6281234567892', label: 'Sewa Lokasi Acara',      message: 'Halo! Saya ingin menanyakan ketersediaan venue untuk acara di Aisya Pool 🎉' },
  },
  socialMedia: {
    instagram: 'https://instagram.com/aisyapool',
    tiktok:    'https://tiktok.com/@aisyapool',
    facebook:  'https://facebook.com/aisyapool',
  },
};

// Jam operasional — gunakan 24h format untuk kalkulasi real-time
export const operationalHours = {
  cafe: {
    label: 'Café',
    weekday: { open: 8, close: 22 },
    weekend: { open: 7, close: 23 },
    displayWeekday: '08.00 – 22.00',
    displayWeekend: '07.00 – 23.00',
  },
  pool: {
    label: 'Kolam Renang',
    weekday: { open: 8, close: 18 },
    weekend: { open: 7, close: 19 },
    displayWeekday: '08.00 – 18.00',
    displayWeekend: '07.00 – 19.00',
  },
};

// Determines open/closed status based on current device time
export function getOpenStatus(hoursConfig) {
  const now = new Date();
  const hour = now.getHours() + now.getMinutes() / 60;
  const isWeekend = now.getDay() === 0 || now.getDay() === 6;
  const { open, close } = isWeekend ? hoursConfig.weekend : hoursConfig.weekday;
  return hour >= open && hour < close;
}

// ─── Pool Info ───────────────────────────────────────────────────────────────
export const poolInfo = {
  tickets: [
    { type: 'Dewasa', weekday: 35000, weekend: 50000 },
    { type: 'Anak (< 12 thn)', weekday: 20000, weekend: 30000 },
    { type: 'Lansia (> 60 thn)', weekday: 20000, weekend: 25000 },
  ],
  depth: [
    { zone: 'Kolam Anak', depth: '0.5 – 0.8m', color: '#1E7F82' },
    { zone: 'Kolam Umum', depth: '1.2 – 1.5m', color: '#1563a0' },
    { zone: 'Area Lompat', depth: '2.0 – 2.5m', color: '#0d3f6f' },
  ],
  rules: [
    { text: 'Wajib mengenakan pakaian renang standar', allowed: true },
    { text: 'Anak < 8 tahun harus didampingi orang tua', allowed: true },
    { text: 'Pelampung tersedia untuk disewa', allowed: true },
    { text: 'Dilarang membawa makanan dari luar kolam area', allowed: false },
    { text: 'Dilarang berlari di area kolam', allowed: false },
    { text: 'Dilarang merokok di seluruh area kolam', allowed: false },
  ],
  facilities: [
    { name: 'Kamar Mandi & Shower', price: null },
    { name: 'Loker Barang', price: 5000 },
    { name: 'Pelampung Sewa', price: 10000 },
    { name: 'Sewa Handuk', price: 10000 },
    { name: 'Sewa Kacamata Renang', price: 15000 },
    { name: 'Kursi Berjemur', price: null },
  ],
};

// ─── Gallery ─────────────────────────────────────────────────────────────────
export const galleryImages = [
  { id: 1, src: '/kolam.webp',        alt: 'Kolam renang siang hari',    time: 'day'   },
  { id: 2, src: '/kursi.webp', alt: 'Área Kolam',       time: 'day'   },
  { id: 3, src: '/dariatas.webp',   alt: 'Area dari atas',        time: 'day'   },
  { id: 4, src: '/didalam.webp', alt: 'Poolside refreshments',    time: 'day'   },
  { id: 5, src: '/hero.jpg',        alt: 'Suasana malam romantis',     time: 'night' },
  { id: 6, src: '/menu_coffee.jpg', alt: 'Café malam hari',            time: 'night' },
  { id: 7, src: '/menu_poolside.jpg', alt: 'Poolside malam hari',      time: 'night' },
  { id: 8, src: '/menu_food.jpg',   alt: 'Dinner suasana malam',       time: 'night' },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────
export const testimonials = [
  {
    id: 1,
    name: 'Sari Rahayu',
    avatar: '👩',
    rating: 5,
    text: 'Tempatnya luar biasa! Kolam renangnya bersih banget, dan kopinya enak sekali. Sudah beberapa kali kesini dan selalu puas!',
    date: 'Agustus 2026',
    tag: 'Café & Kolam',
  },
  {
    id: 2,
    name: 'Budi Santoso',
    avatar: '👨',
    rating: 5,
    text: 'Paket katering untuk arisan keluarga kami sangat memuaskan. Staff ramah, makanan enak, dan lokasi poolside-nya bikin tamu betah.',
    date: 'Juli 2026',
    tag: 'Katering',
  },
  {
    id: 3,
    name: 'Dian Maharani',
    avatar: '👩‍💼',
    rating: 5,
    text: 'Cold Brew Coconut-nya TOP! Minum sambil nyemplung kolam... momen healing sempurna. Pasti balik lagi!',
    date: 'September 2026',
    tag: 'Poolside',
  },
];
