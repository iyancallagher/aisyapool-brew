import { useEffect } from 'react';
import { Coffee, GlassWater, UtensilsCrossed, Cookie, Waves, X, AlertTriangle } from 'lucide-react';
import { categories } from '../../data/menu';
import { formatPrice } from './MenuCard';

const allergenIcons  = { nut: '🥜', milk: '🥛', gluten: '🌾', seafood: '🦐', egg: '🥚', soy: '🫘' };
const allergenLabels = { nut: 'Kacang', milk: 'Susu', gluten: 'Gluten', seafood: 'Seafood', egg: 'Telur', soy: 'Kedelai' };

const catIcons = {
  'coffee':      <Coffee size={16} />,
  'non-coffee':  <GlassWater size={16} />,
  'main-course': <UtensilsCrossed size={16} />,
  'snacks':      <Cookie size={16} />,
  'poolside':    <Waves size={16} />,
};

export default function MenuDetailModal({ item, onClose }) {
  const cat = categories.find(c => c.id === item.category);
  const accentColor = cat?.color || '#4A2E20';
  const imageSrc = item.image_url || item.image;
  const allergens = Array.isArray(item.allergens) ? item.allergens : [];
  const isAvailable = item.is_available !== false;

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div
      className="modal-overlay"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      role="dialog"
      aria-modal="true"
      aria-label={`Detail ${item.name}`}
    >
      <div
        className="animate-slide-in-up"
        style={{
          background: '#fff',
          borderRadius: '24px 24px 0 0',
          maxWidth: 560,
          width: '100%',
          maxHeight: '92vh',
          overflowY: 'auto',
        }}
      >
        {/* Image */}
        <div style={{ position: 'relative', paddingBottom: '62%', overflow: 'hidden', borderRadius: '24px 24px 0 0', background: 'var(--color-off-white)' }}>
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={item.name}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: isAvailable ? 'none' : 'grayscale(45%)',
              }}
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
              <UtensilsCrossed size={42} />
            </div>
          )}
          {/* Close button */}
          <button
            id="modal-close"
            onClick={onClose}
            aria-label="Tutup detail"
            style={{
              position: 'absolute',
              top: 16,
              right: 16,
              width: 36,
              height: 36,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.92)',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-charcoal)',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
              transition: 'background 0.2s',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div style={{ padding: '24px 24px 32px' }}>
          {/* Category + availability */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ color: accentColor }}>{catIcons[item.category]}</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: accentColor, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                {cat?.label}
              </span>
            </div>
            {!isAvailable && (
              <span style={{
                background: 'var(--color-charcoal)',
                color: '#fff',
                fontSize: 11,
                fontWeight: 700,
                padding: '3px 10px',
                borderRadius: 20,
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
              }}>
                Habis
              </span>
            )}
          </div>

          {/* Name */}
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 26,
            fontWeight: 700,
            color: 'var(--color-espresso)',
            marginBottom: 8,
            lineHeight: 1.2,
          }}>{item.name}</h2>

          {/* Price */}
          <div style={{ marginBottom: 16 }}>
            <span className="price" style={{ fontSize: 22 }}>{formatPrice(item.price)}</span>
          </div>

          {/* Description */}
          <p style={{
            fontSize: 15,
            color: 'var(--color-charcoal)',
            lineHeight: 1.7,
            marginBottom: 20,
          }}>{item.description}</p>

          {/* Allergens (if any) */}
          {allergens.length > 0 && (
            <div style={{
              background: 'var(--color-off-white)',
              borderRadius: 12,
              padding: '12px 16px',
            }}>
              <div style={{
                fontSize: 12,
                fontWeight: 600,
                color: 'var(--color-warm-grey)',
                marginBottom: 8,
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}>
                <AlertTriangle size={13} color="var(--color-chili)" /> Mengandung Alergen
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {allergens.map(a => (
                  <span key={a} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: 13,
                    color: 'var(--color-charcoal)',
                    background: '#fff',
                    padding: '4px 10px',
                    borderRadius: 20,
                    border: '1px solid var(--color-hairline)',
                  }}>
                    {allergenIcons[a]} {allergenLabels[a]}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
