import { useState, useRef, useEffect } from 'react';
import { TrendingUp, Coffee, GlassWater, UtensilsCrossed, Cookie, Waves, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { categories } from '../data/menu';
import { useMenus, useSiteSections } from '../hooks/usePublicContent';
import { formatPrice } from '../components/catalog/MenuCard';
import MenuDetailModal from '../components/catalog/MenuDetailModal';

const catIcons = {
  'coffee':      <Coffee size={11} />,
  'non-coffee':  <GlassWater size={11} />,
  'main-course': <UtensilsCrossed size={11} />,
  'snacks':      <Cookie size={11} />,
  'poolside':    <Waves size={11} />,
};

export default function BestSellerSection() {
  const { items, isLoading } = useMenus();
  const { sectionsMap, isSectionVisible } = useSiteSections();
  const [selected, setSelected] = useState(null);
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const bestSellers = items.filter(m => m.is_best_seller);
  const section = sectionsMap.bestseller;
  const visible = isSectionVisible('bestseller') && (isLoading || bestSellers.length > 0);

  const updateScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return undefined;
    updateScrollState();
    el.addEventListener('scroll', updateScrollState, { passive: true });
    return () => el.removeEventListener('scroll', updateScrollState);
  }, [bestSellers.length]);

  if (!visible) return null;

  const scroll = (dir) => {
    scrollRef.current?.scrollBy({ left: dir * 280, behavior: 'smooth' });
  };

  return (
    <section id="bestseller" style={{ background: 'var(--color-off-white)', padding: '64px 0 48px' }}>
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 32, gap: 16, flexWrap: 'wrap' }}>
          <div>
            {section?.badge_text && (
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-terracotta)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                <TrendingUp size={13} /> {section.badge_text}
              </div>
            )}
            <h2 className="section-title">{section?.title || 'Menu Best Seller'}</h2>
            {section?.subtitle && (
              <p className="section-subtitle">{section.subtitle}</p>
            )}
          </div>
          {(section ? section.cta_label : 'Lihat Semua') && (
            <a href="#menu" id="see-all-menu" className="btn btn-outline" style={{ padding: '10px 22px', fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
              {section?.cta_label || 'Lihat Semua'} <ArrowRight size={15} />
            </a>
          )}
        </div>

        {/* Carousel */}
        <div style={{ position: 'relative' }}>
          {!isLoading && canScrollLeft && (
            <button onClick={() => scroll(-1)} aria-label="Scroll kiri" style={arrowStyle('left')}>
              <ChevronLeft size={20} />
            </button>
          )}
          {!isLoading && canScrollRight && (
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
            {isLoading
              ? Array.from({ length: 5 }).map((_, i) => (
                  <div
                    key={i}
                    className="card"
                    style={{ minWidth: 220, maxWidth: 220, flexShrink: 0, overflow: 'hidden' }}
                  >
                    <div className="skeleton" style={{ paddingBottom: '100%', borderRadius: 0 }} />
                    <div style={{ padding: '12px 14px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <div className="skeleton" style={{ height: 12, width: 70 }} />
                      <div className="skeleton" style={{ height: 16, width: 140 }} />
                      <div className="skeleton" style={{ height: 16, width: 80 }} />
                    </div>
                  </div>
                ))
              : bestSellers.map((item, i) => {
                  const cat = categories.find(c => c.id === item.category);
                  const imageSrc = item.image_url || item.image;
                  const isAvailable = item.is_available !== false;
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
                        opacity: isAvailable ? 1 : 0.78,
                      }}
                    >
                      <div style={{ position: 'relative', paddingBottom: '100%', overflow: 'hidden', background: 'var(--color-hairline)' }}>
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
                              transition: 'transform 0.4s',
                              filter: isAvailable ? 'none' : 'grayscale(45%)',
                            }}
                            onMouseEnter={e => e.target.style.transform = 'scale(1.08)'}
                            onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                          />
                        ) : (
                          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-warm-grey)' }}>
                            <UtensilsCrossed size={28} />
                          </div>
                        )}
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
                            textTransform: 'uppercase',
                          }}>
                            Habis
                          </span>
                        )}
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
