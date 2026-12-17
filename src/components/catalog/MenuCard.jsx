import { Coffee, GlassWater, UtensilsCrossed, Cookie, Waves } from 'lucide-react';
import { categories } from '../../data/menu';

const catIcons = {
  'coffee':      <Coffee size={11} />,
  'non-coffee':  <GlassWater size={11} />,
  'main-course': <UtensilsCrossed size={11} />,
  'snacks':      <Cookie size={11} />,
  'poolside':    <Waves size={11} />,
};

export default function MenuCard({ item, onClick }) {
  const cat = categories.find(c => c.id === item.category);
  const accentColor = cat?.color || '#4A2E20';
  const imageSrc = item.image_url || item.image;
  const descShort = item.desc_short ?? item.descShort ?? '';
  const isAvailable = item.is_available !== false;

  return (
    <article
      id={`menu-card-${item.id}`}
      className="card menu-card-item"
      onClick={onClick}
      style={{
        cursor: 'pointer',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        borderRadius: 'calc(var(--radius-card) * 0.8)',
        overflow: 'hidden',
        opacity: isAvailable ? 1 : 0.78,
      }}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onClick()}
      aria-label={`${item.name} - ${formatPrice(item.price)}${isAvailable ? '' : ' (Habis)'}`}
    >
      {/* Image — Rasio 4:3 di mobile agar ringkas & hemat tempat */}
      <div className="card-image-wrapper" style={{ position: 'relative', overflow: 'hidden', background: 'var(--color-off-white)' }}>
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={item.name}
            loading="lazy"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.4s ease',
              filter: isAvailable ? 'none' : 'grayscale(45%)',
            }}
            onMouseEnter={e => e.target.style.transform = 'scale(1.06)'}
            onMouseLeave={e => e.target.style.transform = 'scale(1)'}
          />
        ) : (
          <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-warm-grey)',
          }}>
            <UtensilsCrossed size={28} />
          </div>
        )}
        {/* Accent Dot Kategori */}
        <div style={{
          position: 'absolute',
          top: 8,
          left: 8,
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: accentColor,
          boxShadow: `0 0 0 2px ${accentColor}33`,
        }} />
        {!isAvailable && (
          <span style={{
            position: 'absolute',
            top: 8,
            right: 8,
            background: 'rgba(43,38,34,0.88)',
            color: '#fff',
            fontSize: 10,
            fontWeight: 700,
            padding: '3px 8px',
            borderRadius: 20,
            letterSpacing: '0.4px',
            textTransform: 'uppercase',
          }}>
            Habis
          </span>
        )}
      </div>

      {/* Content */}
      <div className="card-content" style={{ padding: '10px 12px 12px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
        <div>
          {/* Label Kategori */}
          <div style={{
            fontSize: 10,
            fontWeight: 600,
            color: accentColor,
            marginBottom: 2,
            display: 'flex',
            alignItems: 'center',
            gap: 3,
            textTransform: 'uppercase',
            letterSpacing: '0.4px',
          }}>
            {catIcons[item.category]}
            {cat?.label}
          </div>

          {/* Nama Menu */}
          <h3 className="card-title" style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 700,
            fontSize: 14,
            color: 'var(--color-charcoal)',
            marginBottom: 4,
            lineHeight: 1.25,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}>
            {item.name}
          </h3>

          {/* Deskripsi Singkat */}
          <p className="card-desc" style={{
            fontSize: 11,
            color: 'var(--color-warm-grey)',
            lineHeight: 1.4,
            marginBottom: 8,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}>
            {descShort}
          </p>
        </div>

        {/* Harga */}
        <span className="price" style={{ fontSize: 13, fontWeight: 700, marginTop: 'auto' }}>
          {formatPrice(item.price)}
        </span>
      </div>

      {/* Style Penyesuaian Responsif */}
      <style>{`
        .card-image-wrapper {
          padding-bottom: 75%; /* Aspek rasio 4:3 di HP */
        }
        
        @media (min-width: 640px) {
          .card-image-wrapper {
            padding-bottom: 100%; /* Aspek rasio 1:1 di Desktop */
          }
        }

        @media (max-width: 480px) {
          .card-desc {
            display: none !important; /* Menyembunyikan deskripsi di HP agar kartu tidak terlalu tinggi */
          }
          .card-content {
            padding: 8px 10px 10px !important;
          }
          .card-title {
            font-size: 13px !important;
          }
        }
      `}</style>
    </article>
  );
}

export function formatPrice(price) {
  return `Rp ${Number(price || 0).toLocaleString('id-ID')}`;
}
