import { Coffee, GlassWater, UtensilsCrossed, Cookie, Waves } from 'lucide-react';
import { categories } from '../../data/menu';

const catIcons = {
  'coffee':      <Coffee size={12} />,
  'non-coffee':  <GlassWater size={12} />,
  'main-course': <UtensilsCrossed size={12} />,
  'snacks':      <Cookie size={12} />,
  'poolside':    <Waves size={12} />,
};

export default function MenuCard({ item, onClick }) {
  const cat = categories.find(c => c.id === item.category);
  const accentColor = cat?.color || '#4A2E20';

  return (
    <article
      id={`menu-card-${item.id}`}
      className="card"
      onClick={onClick}
      style={{ cursor: 'pointer', position: 'relative' }}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onClick()}
      aria-label={`${item.name} - ${formatPrice(item.price)}`}
    >
      {/* Image — 1:1 ratio */}
      <div style={{ position: 'relative', paddingBottom: '100%', overflow: 'hidden' }}>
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
          top: 10,
          left: 10,
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: accentColor,
          boxShadow: `0 0 0 3px ${accentColor}33`,
        }} />
      </div>

      {/* Content */}
      <div style={{ padding: '14px 14px 16px' }}>
        {/* Category label */}
        <div style={{
          fontSize: 11,
          fontWeight: 600,
          color: accentColor,
          marginBottom: 4,
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
        }}>
          {catIcons[item.category]}
          {cat?.label}
        </div>

        {/* Name */}
        <h3 style={{
          fontFamily: 'var(--font-body)',
          fontWeight: 700,
          fontSize: 15,
          color: 'var(--color-charcoal)',
          marginBottom: 4,
          lineHeight: 1.3,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {item.name}
        </h3>

        {/* Description */}
        <p style={{
          fontSize: 12,
          color: 'var(--color-warm-grey)',
          lineHeight: 1.5,
          marginBottom: 10,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {item.descShort}
        </p>

        {/* Price */}
        <span className="price">{formatPrice(item.price)}</span>
      </div>
    </article>
  );
}

export function formatPrice(price) {
  return `Rp ${price.toLocaleString('id-ID')}`;
}
