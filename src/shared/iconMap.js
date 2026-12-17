import {
  Baby,
  CalendarDays,
  Camera,
  Dumbbell,
  Glasses,
  Lock,
  MessageCircle,
  Music,
  Shirt,
  ShowerHead,
  Sun,
  UtensilsCrossed,
  Waves,
} from 'lucide-react';

/**
 * Peta tunggal `icon_key` -> komponen Lucide, dipakai bersama oleh halaman admin
 * dan section website publik.
 */
export const ICON_COMPONENTS = {
  'message-circle': MessageCircle,
  utensils: UtensilsCrossed,
  waves: Waves,
  calendar: CalendarDays,
  baby: Baby,
  dumbbell: Dumbbell,
  'shower-head': ShowerHead,
  lock: Lock,
  shirt: Shirt,
  glasses: Glasses,
  sun: Sun,
  camera: Camera,
  music: Music,
};

export const ICON_LABELS = {
  'message-circle': 'Chat / WhatsApp',
  utensils: 'Kuliner / Katering',
  waves: 'Kolam / Ombak',
  calendar: 'Kalender / Acara',
  baby: 'Kolam Anak',
  dumbbell: 'Area Lompat / Olahraga',
  'shower-head': 'Kamar Mandi & Shower',
  lock: 'Loker Barang',
  shirt: 'Handuk / Pakaian',
  glasses: 'Kacamata Renang',
  sun: 'Kursi Berjemur',
  camera: 'Foto Venue',
  music: 'Hiburan / Musik',
};

export const WHATSAPP_ICON_KEYS = ['message-circle', 'utensils', 'waves', 'calendar'];
export const POOL_DEPTH_ICON_KEYS = ['baby', 'waves', 'dumbbell'];
export const POOL_FACILITY_ICON_KEYS = ['shower-head', 'lock', 'waves', 'shirt', 'glasses', 'sun'];
export const CTA_FEATURE_ICON_KEYS = ['utensils', 'waves', 'camera', 'music'];

export function getLucideIcon(iconKey, fallback = Waves) {
  return ICON_COMPONENTS[iconKey] || fallback;
}
