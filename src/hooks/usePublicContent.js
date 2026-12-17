import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import staticMenuItems from '../data/menu';
import {
  galleryImages as staticGallery,
  operationalHours as staticOperationalHours,
  poolInfo as staticPoolInfo,
  testimonials as staticTestimonials,
  venue as staticVenue,
} from '../data/venue';

const STATIC_SITE_SETTINGS = {
  id: 1,
  venue_name: staticVenue.name,
  tagline: staticVenue.tagline,
  hero_description:
    'Nikmati kopi premium & kuliner lezat sambil bersantai di tepi kolam tropis kami. Satu tempat, dua pengalaman.',
  hero_image_url: '/hero.webp',
  hero_image_alt: 'Suasana Aisya Pool Café & Kolam Renang',
  logo_url: '/logo.png',
  footer_description:
    'Café & Poolside Escape — tempat terbaik untuk menikmati kopi premium sambil bersantai di tepi kolam tropis.',
  address: staticVenue.address,
  latitude: staticVenue.coordinates.lat,
  longitude: staticVenue.coordinates.lng,
  google_maps_url: staticVenue.googleMapsUrl,
  instagram_url: staticVenue.socialMedia.instagram,
  tiktok_url: staticVenue.socialMedia.tiktok,
  facebook_url: staticVenue.socialMedia.facebook,
  pool_ticket_note: '* Harga sudah termasuk akses kolam seharian.',
};

const STATIC_SITE_SECTIONS = [
  {
    section_key: 'bestseller',
    badge_text: 'Terpopuler',
    title: 'Menu Best Seller',
    subtitle: 'Pilihan favorit yang paling sering dipesan pengunjung kami.',
    cta_label: 'Lihat Semua',
    is_active: true,
  },
  {
    section_key: 'catalog',
    badge_text: 'E-Catalog',
    title: 'Menu Kami',
    subtitle: 'Dari kopi spesialti hingga hidangan poolside — semuanya dibuat dengan cinta.',
    cta_label: '',
    is_active: true,
  },
  {
    section_key: 'gallery',
    badge_text: 'Galeri',
    title: 'Lihat Keindahan Aisya Pool & Café',
    subtitle: 'Suasana tropis yang menenangkan, di mana kopi dan kolam menyatu.',
    cta_label: 'Lihat Galeri Lengkap',
    is_active: true,
  },
  {
    section_key: 'testimonial',
    badge_text: 'Ulasan Pengunjung',
    title: 'Kata Mereka',
    subtitle: '',
    cta_label: '',
    is_active: true,
  },
  {
    section_key: 'pool',
    badge_text: 'Info Kolam',
    title: 'Kolam Renang',
    subtitle: 'Semua yang perlu kamu tahu sebelum nyemplung.',
    cta_label: '',
    is_active: true,
  },
  {
    section_key: 'location',
    badge_text: 'Temukan Kami',
    title: 'Lokasi & Kontak',
    subtitle: '',
    cta_label: 'Petunjuk Arah (Google Maps)',
    is_active: true,
  },
  {
    section_key: 'cta',
    badge_text: '',
    title: 'Rayakan Momen Spesial Bersama Kami',
    subtitle:
      'Dari arisan keluarga, corporate gathering, hingga pesta ulang tahun — kami siap menjadi tuan rumah acara impian Anda dengan layanan katering dan venue kelas premium.',
    cta_label: '',
    is_active: false,
  },
];

const STATIC_WHATSAPP_CONTACTS = [
  {
    id: 'cs',
    contact_key: 'cs',
    label: staticVenue.whatsapp.cs.label,
    phone_number: staticVenue.whatsapp.cs.number,
    default_message: staticVenue.whatsapp.cs.message,
    icon_key: 'message-circle',
    sort_order: 1,
    is_active: true,
  },
  {
    id: 'catering',
    contact_key: 'catering',
    label: staticVenue.whatsapp.catering.label,
    phone_number: staticVenue.whatsapp.catering.number,
    default_message: staticVenue.whatsapp.catering.message,
    icon_key: 'utensils',
    sort_order: 2,
    is_active: true,
  },
  {
    id: 'event',
    contact_key: 'event',
    label: staticVenue.whatsapp.event.label,
    phone_number: staticVenue.whatsapp.event.number,
    default_message: staticVenue.whatsapp.event.message,
    icon_key: 'waves',
    sort_order: 3,
    is_active: true,
  },
];

const STATIC_MENUS = staticMenuItems.map((m) => ({
  id: m.id,
  name: m.name,
  category: m.category,
  price: m.price,
  image_url: m.image,
  description: m.description,
  desc_short: m.descShort,
  is_best_seller: Boolean(m.isBestSeller),
  is_available: true,
  allergens: m.allergens ?? [],
}));

const STATIC_GALLERY = staticGallery.map((g, idx) => ({
  id: g.id,
  image_url: g.src,
  alt_text: g.alt,
  caption: g.alt,
  time_of_day: g.time,
  sort_order: idx + 1,
  is_active: true,
}));

const STATIC_TESTIMONIALS = staticTestimonials.map((t, idx) => ({
  id: t.id,
  author_name: t.name,
  avatar: t.avatar,
  rating: t.rating,
  quote: t.text,
  display_date: t.date,
  tag: t.tag,
  sort_order: idx + 1,
  is_active: true,
}));

const STATIC_POOL_TICKETS = staticPoolInfo.tickets.map((t, idx) => ({
  id: idx + 1,
  ticket_type: t.type,
  weekday_price: t.weekday,
  weekend_price: t.weekend,
  sort_order: idx + 1,
  is_active: true,
}));

const STATIC_POOL_DEPTHS = staticPoolInfo.depth.map((d, idx) => ({
  id: idx + 1,
  zone_name: d.zone,
  depth_label: d.depth,
  accent_color: d.color,
  icon_key: idx === 0 ? 'baby' : idx === 1 ? 'waves' : 'dumbbell',
  sort_order: idx + 1,
  is_active: true,
}));

const STATIC_POOL_RULES = staticPoolInfo.rules.map((r, idx) => ({
  id: idx + 1,
  rule_text: r.text,
  is_allowed: r.allowed,
  sort_order: idx + 1,
  is_active: true,
}));

const STATIC_POOL_FACILITIES = staticPoolInfo.facilities.map((f, idx) => {
  const iconMap = {
    'Kamar Mandi & Shower': 'shower-head',
    'Loker Barang': 'lock',
    'Pelampung Sewa': 'waves',
    'Sewa Handuk': 'shirt',
    'Sewa Kacamata Renang': 'glasses',
    'Kursi Berjemur': 'sun',
  };
  return {
    id: idx + 1,
    name: f.name,
    price: f.price,
    icon_key: iconMap[f.name] || 'waves',
    sort_order: idx + 1,
    is_active: true,
  };
});

const STATIC_CTA_FEATURES = [
  { id: 1, label: 'Katering Premium', description: 'Menu lengkap & variatif', icon_key: 'utensils', sort_order: 1, is_active: true },
  { id: 2, label: 'Pool Party', description: 'Sewa venue eksklusif', icon_key: 'waves', sort_order: 2, is_active: true },
  { id: 3, label: 'Foto Venue Gratis', description: 'Pre-wedding & gathering', icon_key: 'camera', sort_order: 3, is_active: true },
  { id: 4, label: 'Hiburan Live', description: 'Musik akustik tersedia', icon_key: 'music', sort_order: 4, is_active: true },
];

const STATIC_OPERATIONAL_HOURS = [0, 1, 2, 3, 4, 5, 6].flatMap((day) => {
  const isWeekend = day === 0 || day === 6;
  return ['cafe', 'pool'].map((area) => {
    const cfg = isWeekend ? staticOperationalHours[area].weekend : staticOperationalHours[area].weekday;
    const pad = (h) => String(h).padStart(2, '0') + ':00:00';
    return {
      area,
      day_of_week: day,
      open_time: pad(cfg.open),
      close_time: pad(cfg.close),
      is_closed: false,
    };
  });
});

function logPublicFetchError(table, error) {
  console.error(`[Supabase Public] Gagal mengambil data dari "${table}":`, error);
}

/**
 * Mengambil tabel daftar dengan `is_active = true` dan urut `sort_order`.
 * Jika fetch gagal -> fallback ke data statis.
 * Jika fetch sukses tapi kosong -> mengembalikan `[]` (tanpa fallback statis).
 */
function usePublicListQuery(table, fallbackData, { activeOnly = true, orderBy = 'sort_order', secondaryOrderBy } = {}) {
  const query = useQuery({
    queryKey: ['public', table],
    queryFn: async () => {
      let q = supabase.from(table).select('*');
      if (activeOnly) {
        q = q.eq('is_active', true);
      }
      if (orderBy) {
        q = q.order(orderBy, { ascending: true });
      }
      if (secondaryOrderBy) {
        q = q.order(secondaryOrderBy, { ascending: true });
      }
      const { data, error } = await q;
      if (error) {
        logPublicFetchError(table, error);
        throw error;
      }
      return data ?? [];
    },
  });

  const resolvedData = useMemo(() => {
    if (query.isError) return fallbackData;
    return query.data ?? [];
  }, [query.isError, query.data, fallbackData]);

  return {
    ...query,
    items: resolvedData,
    isFallback: query.isError,
  };
}

export function useSiteSettings() {
  const query = useQuery({
    queryKey: ['public', 'site_settings'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('site_settings')
        .select('*')
        .eq('id', 1)
        .single();
      if (error) {
        logPublicFetchError('site_settings', error);
        throw error;
      }
      return data;
    },
  });

  return {
    ...query,
    settings: query.isError ? STATIC_SITE_SETTINGS : query.data ?? STATIC_SITE_SETTINGS,
  };
}

export function useSiteSections() {
  const query = useQuery({
    queryKey: ['public', 'site_sections'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('site_sections')
        .select('*')
        .eq('is_active', true);
      if (error) {
        logPublicFetchError('site_sections', error);
        throw error;
      }
      return data ?? [];
    },
  });

  const sectionsMap = useMemo(() => {
    const source = query.isError
      ? STATIC_SITE_SECTIONS.filter((s) => s.is_active)
      : query.data ?? STATIC_SITE_SECTIONS.filter((s) => s.is_active);
    return Object.fromEntries(source.map((s) => [s.section_key, s]));
  }, [query.isError, query.data]);

  const isSectionVisible = (key) => {
    if (query.isLoading) return true;
    return Boolean(sectionsMap[key]);
  };

  return {
    ...query,
    sectionsMap,
    isSectionVisible,
  };
}

export function useMenus() {
  return usePublicListQuery('menus', STATIC_MENUS, {
    activeOnly: false,
    orderBy: 'created_at',
  });
}

export function useWhatsappContacts() {
  return usePublicListQuery('whatsapp_contacts', STATIC_WHATSAPP_CONTACTS);
}

export function useOperationalHours() {
  return usePublicListQuery('operational_hours', STATIC_OPERATIONAL_HOURS, {
    activeOnly: false,
    orderBy: 'area',
    secondaryOrderBy: 'day_of_week',
  });
}

export function useGalleryImages() {
  return usePublicListQuery('gallery_images', STATIC_GALLERY);
}

export function useTestimonials() {
  return usePublicListQuery('testimonials', STATIC_TESTIMONIALS);
}

export function usePoolTickets() {
  return usePublicListQuery('pool_tickets', STATIC_POOL_TICKETS);
}

export function usePoolDepths() {
  return usePublicListQuery('pool_depths', STATIC_POOL_DEPTHS);
}

export function usePoolRules() {
  return usePublicListQuery('pool_rules', STATIC_POOL_RULES);
}

export function usePoolFacilities() {
  return usePublicListQuery('pool_facilities', STATIC_POOL_FACILITIES);
}

export function useCtaFeatures() {
  return usePublicListQuery('cta_features', STATIC_CTA_FEATURES);
}

/**
 * Mengembalikan status tampil tiap section berdasarkan `site_sections.is_active`
 * sekaligus mengecek apakah data daftar utamanya tidak kosong (bila fetch sukses).
 */
export function useVisibleSections() {
  const { isSectionVisible, isLoading: secLoading } = useSiteSections();
  const menus = useMenus();
  const gallery = useGalleryImages();
  const testimonials = useTestimonials();
  const tickets = usePoolTickets();
  const depths = usePoolDepths();
  const rules = usePoolRules();
  const facilities = usePoolFacilities();

  const poolLoading =
    tickets.isLoading || depths.isLoading || rules.isLoading || facilities.isLoading;
  const poolHasContent =
    tickets.items.length > 0 ||
    depths.items.length > 0 ||
    rules.items.length > 0 ||
    facilities.items.length > 0;

  const bestSellersCount = menus.items.filter((m) => m.is_best_seller).length;

  return {
    isLoading: secLoading,
    bestseller:
      isSectionVisible('bestseller') && (menus.isLoading || bestSellersCount > 0),
    catalog: isSectionVisible('catalog') && (menus.isLoading || menus.items.length > 0),
    gallery: isSectionVisible('gallery') && (gallery.isLoading || gallery.items.length > 0),
    testimonial:
      isSectionVisible('testimonial') &&
      (testimonials.isLoading || testimonials.items.length > 0),
    pool: isSectionVisible('pool') && (poolLoading || poolHasContent),
    location: isSectionVisible('location'),
    cta: isSectionVisible('cta'),
  };
}
