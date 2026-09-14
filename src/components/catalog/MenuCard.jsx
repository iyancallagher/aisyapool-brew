import { Coffee, GlassWater, UtensilsCrossed, Cookie, Waves } from 'lucide-react';
import { categories } from '../../data/venue';

const catIcons = {
  'coffee':       <Coffee size={11} />,
  'non-coffee':   <GlassWater size={11} />,
  'main-course': <UtensilsCrossed size={11} />,
  'snacks':      <Cookie size={11} />,
  'poolside':    <Waves size={11} />,
};

export default function MenuCard({ item, onClick }) {
  const cat = categories.find(c => c.id === item.category);
  const accentColor = cat?.color || '#4A2E20';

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
      }}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onClick()}
      aria-label={`${item.name} - ${formatPrice(item.price)}`}
    >
      {/* Image — Ratio lebih ringkas (4:3) di mobile */}
      <div className="card-image-wrapper" style={{ position: 'relative', overflow: 'hidden' }}>
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.4s ease',
          }}
          onMouseEnter={e => e.target.style.transform = 'scale(1.06)'}
          onMouseLeave={e => e.target.style.transform = 'scale(1)'}
        />
        {/* Category accent dot */}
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
      </div>

      {/* Content */}
      <div className="card-content" style={{ padding: '10px 12px 12px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
        <div>
          {/* Category label */}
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

          {/* Name */}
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

          {/* Description — Sembunyikan deskripsi di layar HP kecil agar tidak makan tempat */}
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
            {item.descShort}
          </p>
        </div>

        {/* Price */}
        <span className="price" style={{ fontSize: 13, fontWeight: 700, marginTop: 'auto' }}>
          {formatPrice(item.price)}
        </span>
      </div>

      {/* Responsive Styles khusus Mobile */}
      <style>{`
        .card-image-wrapper {
          padding-bottom: 75%; /* Aspek rasio 4:3 di mobile agar ringkas */
        }
        
        @media (min-width: 640px) {
          .card-image-wrapper {
            padding-bottom: 100%; /* Aspek rasio 1:1 di desktop */
          }
        }

        @media (max-width: 480px) {
          .card-desc {
            display: none !important; /* Menyembunyikan deskripsi di mobile agar kartu sangat pendek */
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
  return `Rp ${price.toLocaleString('id-ID')}`;
}