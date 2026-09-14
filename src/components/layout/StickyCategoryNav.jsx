import { useState, useRef, useEffect } from 'react';
import { Coffee, GlassWater, UtensilsCrossed, Cookie, Waves } from 'lucide-react';
import { categories } from '../../data/menu';

const catIcons = {
  'coffee':       <Coffee size={14} />,
  'non-coffee':   <GlassWater size={14} />,
  'main-course':  <UtensilsCrossed size={14} />,
  'snacks':       <Cookie size={14} />,
  'poolside':     <Waves size={14} />,
};

export default function StickyCategoryNav({ activeCategory, onCategoryChange, catalogRef }) {
  const [isSticky, setIsSticky] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      if (!catalogRef?.current) return;
      const catalogTop = catalogRef.current.getBoundingClientRect().top;
      setIsSticky(catalogTop <= 64);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [catalogRef]);

  return (
    <div
      ref={navRef}
      id="category-nav"
      style={{
        position: isSticky ? 'sticky' : 'relative',
        top: isSticky ? 64 : 'auto',
        zIndex: 90,
        background: '#fff',
        boxShadow: isSticky ? '0 2px 12px rgba(43,38,34,0.08)' : 'none',
        transition: 'box-shadow 0.3s ease',
      }}
    >
      <div className="container">
        <div style={{
          display: 'flex',
          gap: 8,
          overflowX: 'auto',
          padding: '12px 0',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}>
          {/* "Semua" tab */}
          <button
            id="cat-all"
            aria-pressed={activeCategory === 'all'}
            onClick={() => onCategoryChange('all')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '10px 20px',
              borderRadius: 50,
              border: `2px solid ${activeCategory === 'all' ? 'var(--color-espresso)' : 'var(--color-hairline)'}`,
              background: activeCategory === 'all' ? 'var(--color-espresso)' : '#fff',
              color: activeCategory === 'all' ? '#fff' : 'var(--color-charcoal)',
              fontFamily: 'var(--font-body)',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s ease',
            }}
          >
            <UtensilsCrossed size={14} />
            Semua
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`cat-${cat.id}`}
              aria-pressed={activeCategory === cat.id}
              onClick={() => onCategoryChange(cat.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '10px 20px',
                borderRadius: 50,
                border: `2px solid ${activeCategory === cat.id ? cat.color : 'var(--color-hairline)'}`,
                background: activeCategory === cat.id ? cat.color : '#fff',
                color: activeCategory === cat.id ? '#fff' : 'var(--color-charcoal)',
                fontFamily: 'var(--font-body)',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s ease',
              }}
            >
              {catIcons[cat.id]}
              {cat.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
