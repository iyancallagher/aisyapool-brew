import { useState, useRef, useEffect } from 'react';
import { TrendingUp, Coffee, GlassWater, UtensilsCrossed, Cookie, Waves, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import menuItems from '../data/menu';
import { categories } from '../data/menu';
import { formatPrice } from '../components/catalog/MenuCard';
import MenuDetailModal from '../components/catalog/MenuDetailModal';

const bestSellers = menuItems.filter(m => m.isBestSeller);

const catIcons = {
  'coffee':      <Coffee size={11} />,
  'non-coffee':  <GlassWater size={11} />,
  'main-course': <UtensilsCrossed size={11} />,
  'snacks':      <Cookie size={11} />,
  'poolside':    <Waves size={11} />,
};

export default function BestSellerSection() {
  const [selected, setSelected] = useState(null);
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.addEventListener('scroll', updateScrollState, { passive: true });
    return () => el?.removeEventListener('scroll', updateScrollState);
  }, []);

  const scroll = (dir) => {
    scrollRef.current?.scrollBy({ left: dir * 280, behavior: 'smooth' });
  };

  return (
    <section id="bestseller" style={{ background: 'var(--color-off-white)', padding: '64px 0 48px' }}>
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 32, gap: 16, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-terracotta)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
              <TrendingUp size={13} /> Terpopuler
            </div>
            <h2 className="section-title">Menu Best Seller</h2>
            <p className="section-subtitle">Pilihan favorit yang paling sering dipesan pengunjung kami.</p>
          </div>
          <a href="#menu" id="see-all-menu" className="btn btn-outline" style={{ padding: '10px 22px', fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
            Lihat Semua <ArrowRight size={15} />
          </a>
        </div>

        {/* Carousel */}
        <div style={{ position: 'relative' }}>
          {canScrollLeft && (
            <button onClick={() => scroll(-1)} aria-label="Scroll kiri" style={arrowStyle('left')}>
              <ChevronLeft size={20} />
            </button>
          )}
          {canScrollRight && (
            <button onClick={() => scroll(1)} aria-label="Scroll kanan" style={arrowStyle('right')}>
              <ChevronRight size={20} />
            </button>
          )}

          <div
            ref={scrollRef}
            style={{
              display: 'flex',
              gap: 16,
              overflowX: 'auto',
              paddingBottom: 8,
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {bestSellers.map((item, i) => {
              const cat = categories.find(c => c.id === item.category);
              return (
                <div
                  key={item.id}
                  id={`bestseller-${item.id}`}
                  className="card"
                  onClick={() => setSelected(item)}
                  style={{
                    minWidth: 220,
                    maxWidth: 220,
                    cursor: 'pointer',
                    flexShrink: 0,
                    animation: `fadeInUp 0.5s ${i * 0.08}s ease both`,
                  }}
                >
                  <div style={{ position: 'relative', paddingBottom: '100%', overflow: 'hidden' }}>
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
                      onMouseEnter={e => e.target.style.transform = 'scale(1.08)'}
                      onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                    />
                  </div>
                  <div style={{ padding: '12px 14px 16px' }}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: cat?.color, marginBottom: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
                      {catIcons[item.category]} {cat?.label}
                    </div>
                    <h3 style={{ fontWeight: 700, fontSize: 14, color: 'var(--color-charcoal)', marginBottom: 6, lineHeight: 1.3 }}>
                      {item.name}
                    </h3>
                    <span className="price" style={{ fontSize: 15 }}>{formatPrice(item.price)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {selected && <MenuDetailModal item={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}

const arrowStyle = (side) => ({
  position: 'absolute',
  [side]: -16,
  top: '35%',
  transform: 'translateY(-50%)',
  zIndex: 10,
  width: 40,
  height: 40,
  borderRadius: '50%',
  background: '#fff',
  border: '1px solid var(--color-hairline)',
  boxShadow: '0 4px 12px rgba(43,38,34,0.12)',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'var(--color-espresso)',
  transition: 'background 0.2s, transform 0.2s',
});
