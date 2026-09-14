// ─── Design Tokens ──────────────────────────────────────────────────────────
// Single source of truth for all design values from PRD Section 2.1–2.2

export const colors = {
  white:       '#FFFFFF',
  offWhite:    '#FAF7F2',
  espresso:    '#4A2E20',
  terracotta:  '#C0603B',
  teal:        '#1E7F82',
  gold:        '#E8B65A',
  sage:        '#5C8A5C',
  chili:       '#D9483C',
  charcoal:    '#2B2622',
  warmGrey:    '#8A8078',
  hairline:    '#EDE8E1',
  whatsapp:    '#25D366',
};

// Category accent mapping (PRD Section 2.1 + 3.1.1)
export const categoryColors = {
  coffee:       colors.espresso,
  'non-coffee': '#6B8E6B',      // Warm herb green
  'main-course':'#7B5EA7',      // Muted plum
  snacks:       colors.terracotta,
  poolside:     colors.teal,
};

export const fonts = {
  display: "'Fraunces', Georgia, serif",
  body:    "'Manrope', 'Inter', sans-serif",
};

export const shadows = {
  card:     '0px 8px 24px rgba(43,38,34,0.08)',
  elevated: '0px 16px 48px rgba(43,38,34,0.14)',
  sticky:   '0 2px 12px rgba(43,38,34,0.08)',
};

export const radii = {
  card: '16px',
  pill: '50px',
  sm:   '8px',
};
