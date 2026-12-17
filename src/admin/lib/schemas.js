import { z } from 'zod';
import { isValidNormalizedPhone, normalizePhone } from './utils';

export const MENU_CATEGORIES = [
  { value: 'coffee', label: 'Kopi (Coffee)' },
  { value: 'non-coffee', label: 'Non-Kopi (Non-Coffee)' },
  { value: 'main-course', label: 'Makanan Utama (Main Course)' },
  { value: 'snacks', label: 'Camilan (Snacks)' },
  { value: 'poolside', label: 'Poolside' },
];

export const ALLERGEN_OPTIONS = [
  { value: 'nut', label: 'Kacang' },
  { value: 'milk', label: 'Susu' },
  { value: 'gluten', label: 'Gluten' },
  { value: 'seafood', label: 'Seafood' },
  { value: 'egg', label: 'Telur' },
  { value: 'soy', label: 'Kedelai' },
];

const optionalHttpUrl = z
  .string()
  .trim()
  .refine((val) => val === '' || /^https?:\/\/.+/i.test(val), {
    message: 'URL harus diawali dengan http:// atau https:// (atau kosongkan).',
  });

const requiredTrimmed = (label) =>
  z.string().trim().min(1, `${label} wajib diisi.`);

const nonNegativeInt = (label) =>
  z.coerce
    .number({ invalid_type_error: `${label} harus berupa angka.` })
    .int(`${label} harus bilangan bulat.`)
    .min(0, `${label} tidak boleh kurang dari 0.`);

export const menuSchema = z.object({
  name: requiredTrimmed('Nama menu'),
  category: z.enum(['coffee', 'non-coffee', 'main-course', 'snacks', 'poolside'], {
    errorMap: () => ({ message: 'Pilih kategori menu.' }),
  }),
  price: nonNegativeInt('Harga'),
  desc_short: z.string().trim().default(''),
  description: z.string().trim().default(''),
  is_best_seller: z.boolean().default(false),
  is_available: z.boolean().default(true),
  allergens: z
    .array(z.enum(['nut', 'milk', 'gluten', 'seafood', 'egg', 'soy']))
    .default([]),
  image: z.any().optional(),
});

export const profileSettingsSchema = z.object({
  venue_name: requiredTrimmed('Nama venue'),
  tagline: z.string().trim().default(''),
  hero_description: z.string().trim().default(''),
  hero_image_alt: z.string().trim().default(''),
  footer_description: z.string().trim().default(''),
  pool_ticket_note: z.string().trim().default(''),
  hero_image: z.any().optional(),
  logo_image: z.any().optional(),
});

export const locationSettingsSchema = z.object({
  address: z.string().trim().default(''),
  latitude: z.coerce
    .number({ invalid_type_error: 'Latitude harus berupa angka.' })
    .min(-90, 'Latitude minimal -90.')
    .max(90, 'Latitude maksimal 90.'),
  longitude: z.coerce
    .number({ invalid_type_error: 'Longitude harus berupa angka.' })
    .min(-180, 'Longitude minimal -180.')
    .max(180, 'Longitude maksimal 180.'),
  google_maps_url: optionalHttpUrl,
  instagram_url: optionalHttpUrl,
  tiktok_url: optionalHttpUrl,
  facebook_url: optionalHttpUrl,
});

export const whatsappContactSchema = z.object({
  contact_key: requiredTrimmed('Kode kontak').regex(
    /^[a-z0-9_-]+$/i,
    'Kode kontak hanya boleh huruf, angka, garis bawah, atau tanda hubung.'
  ),
  label: requiredTrimmed('Label tombol'),
  phone_number: z
    .string()
    .trim()
    .transform((v) => normalizePhone(v))
    .refine((v) => isValidNormalizedPhone(v), {
      message: 'Nomor WhatsApp tidak valid (8–15 digit, contoh 0812... atau 62812...).',
    }),
  default_message: z.string().default(''),
  icon_key: z.enum(['message-circle', 'utensils', 'waves', 'calendar']),
  is_active: z.boolean().default(true),
});

const operationalHourRowSchema = z
  .object({
    area: z.enum(['cafe', 'pool']),
    day_of_week: z.number().int().min(0).max(6),
    open_time: z.string().nullable().default('08:00'),
    close_time: z.string().nullable().default('22:00'),
    is_closed: z.boolean().default(false),
  })
  .superRefine((row, ctx) => {
    if (row.is_closed) return;
    if (!row.open_time || !/^\d{2}:\d{2}$/.test(row.open_time)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['open_time'],
        message: 'Jam buka wajib diisi.',
      });
    }
    if (!row.close_time || !/^\d{2}:\d{2}$/.test(row.close_time)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['close_time'],
        message: 'Jam tutup wajib diisi.',
      });
    }
    if (row.open_time && row.close_time && row.close_time <= row.open_time) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['close_time'],
        message: 'Jam tutup harus lebih besar dari jam buka.',
      });
    }
  });

export const operationalHoursFormSchema = z.object({
  rows: z.array(operationalHourRowSchema).length(14),
});

export const siteSectionSchema = z.object({
  badge_text: z.string().trim().default(''),
  title: requiredTrimmed('Judul section'),
  subtitle: z.string().trim().default(''),
  cta_label: z.string().trim().default(''),
  is_active: z.boolean().default(true),
});

export const galleryImageSchema = z.object({
  alt_text: z.string().trim().default(''),
  caption: z.string().trim().default(''),
  time_of_day: z.enum(['day', 'night']),
  is_active: z.boolean().default(true),
  image: z.any().optional(),
});

export const testimonialSchema = z.object({
  author_name: requiredTrimmed('Nama pengunjung'),
  avatar: requiredTrimmed('Avatar emoji'),
  rating: z.coerce.number().int().min(1, 'Rating minimal 1.').max(5, 'Rating maksimal 5.'),
  quote: requiredTrimmed('Isi testimoni'),
  display_date: z.string().trim().default(''),
  tag: z.string().trim().default(''),
  is_active: z.boolean().default(true),
});

export const poolTicketSchema = z.object({
  ticket_type: requiredTrimmed('Jenis tiket'),
  weekday_price: nonNegativeInt('Harga weekday'),
  weekend_price: nonNegativeInt('Harga weekend'),
  is_active: z.boolean().default(true),
});

export const poolDepthSchema = z.object({
  zone_name: requiredTrimmed('Nama zona'),
  depth_label: requiredTrimmed('Label kedalaman'),
  accent_color: z
    .string()
    .trim()
    .regex(/^#[0-9A-Fa-f]{6}$/, 'Warna harus format hex #RRGGBB (mis. #1E7F82).'),
  icon_key: z.enum(['baby', 'waves', 'dumbbell']),
  is_active: z.boolean().default(true),
});

export const poolRuleSchema = z.object({
  rule_text: requiredTrimmed('Teks tata tertib'),
  is_allowed: z.boolean().default(true),
  is_active: z.boolean().default(true),
});

export const poolFacilitySchema = z
  .object({
    name: requiredTrimmed('Nama fasilitas'),
    is_free: z.boolean().default(false),
    price: z.union([z.coerce.number().int('Harga harus bilangan bulat.').min(0, 'Harga minimal 0.'), z.null(), z.literal('')]).optional(),
    icon_key: z.enum(['shower-head', 'lock', 'waves', 'shirt', 'glasses', 'sun']),
    is_active: z.boolean().default(true),
  })
  .superRefine((val, ctx) => {
    if (!val.is_free && (val.price === '' || val.price === null || val.price === undefined || Number.isNaN(Number(val.price)))) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['price'],
        message: 'Masukkan harga sewa atau aktifkan opsi Gratis.',
      });
    }
  });

export const ctaFeatureSchema = z.object({
  label: requiredTrimmed('Judul fitur'),
  description: z.string().trim().default(''),
  icon_key: z.enum(['utensils', 'waves', 'camera', 'music']),
  is_active: z.boolean().default(true),
});
