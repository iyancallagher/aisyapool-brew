import { useState, useRef } from 'react';
import { Star } from 'lucide-react';
import { useSiteSections, useTestimonials } from '../hooks/usePublicContent';

export default function TestimonialSection() {
  const { items: testimonials, isLoading } = useTestimonials();
  const { sectionsMap, isSectionVisible } = useSiteSections();
  const [activeIdx, setActiveIdx] = useState(0);
  const scrollRef = useRef(null);

  const section = sectionsMap.testimonial;
  const visible = isSectionVisible('testimonial') && (isLoading || testimonials.length > 0);
  if (!visible) return null;

  const scrollTo = (idx) => {
    setActiveIdx(idx);
    scrollRef.current?.children[idx]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  };

  return (
    <section style={{ background: 'var(--color-off-white)', padding: '64px 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          {section?.badge_text && (
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-gold)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <Star size={13} fill="var(--color-gold)" /> {section.badge_text}
            </div>
          )}
          <h2 className="section-title" style={{ textAlign: 'center' }}>
            {section?.title || 'Kata Mereka'}
          </h2>
        </div>

        {/* Cards */}
        <div
          ref={scrollRef}
          style={{
            display: 'flex',
            gap: 20,
            overflowX: 'auto',
            scrollbarWidth: 'none',
            paddingBottom: 8,
          }}
        >
          {isLoading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  style={{
                    minWidth: 300,
                    maxWidth: 360,
                    background: '#fff',
                    borderRadius: 'var(--radius-card)',
                    padding: 28,
                    boxShadow: 'var(--shadow-card)',
                    flexShrink: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 14,
                  }}
                >
                  <div className="skeleton" style={{ height: 16, width: 96 }} />
                  <div className="skeleton" style={{ height: 64, width: '100%' }} />
                  <div className="skeleton" style={{ height: 36, width: '60%' }} />
                </div>
              ))
            : testimonials.map((t, i) => (
                <div
                  key={t.id}
                  id={`testimonial-${t.id}`}
                  style={{
                    minWidth: 300,
                    maxWidth: 360,
                    background: '#fff',
                    borderRadius: 'var(--radius-card)',
                    padding: 28,
                    boxShadow: 'var(--shadow-card)',
                    flexShrink: 0,
                    animation: `fadeInUp 0.5s ${i * 0.1}s ease both`,
                  }}
                >
                  {/* Stars */}
                  <div style={{ display: 'flex', gap: 2, marginBottom: 12 }}>
                    {Array.from({ length: 5 }, (_, si) => (
                      <Star
                        key={si}
                        size={16}
                        fill={si < t.rating ? 'var(--color-gold)' : 'none'}
                        color={si < t.rating ? 'var(--color-gold)' : 'var(--color-hairline)'}
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <p style={{
                    fontSize: 15,
                    color: 'var(--color-charcoal)',
                    lineHeight: 1.7,
                    marginBottom: 20,
                    fontStyle: 'italic',
                  }}>
                    &quot;{t.quote}&quot;
                  </p>

                  {/* Footer */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        background: 'var(--color-off-white)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 20,
                        border: '2px solid var(--color-hairline)',
                      }}>{t.avatar}</div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--color-charcoal)' }}>{t.author_name}</div>
                        {t.display_date && (
                          <div style={{ fontSize: 12, color: 'var(--color-warm-grey)' }}>{t.display_date}</div>
                        )}
                      </div>
                    </div>
                    {t.tag && (
                      <span style={{
                        fontSize: 11,
                        fontWeight: 600,
                        color: 'var(--color-terracotta)',
                        background: 'rgba(192,96,59,0.08)',
                        padding: '3px 10px',
                        borderRadius: 20,
                      }}>{t.tag}</span>
                    )}
                  </div>
                </div>
              ))}
        </div>

        {/* Dot navigation */}
        {!isLoading && testimonials.length > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 24 }}>
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                id={`testimonial-dot-${i}`}
                aria-pressed={activeIdx === i}
                onClick={() => scrollTo(i)}
                style={{
                  width: activeIdx === i ? 24 : 8,
                  height: 8,
                  borderRadius: 4,
                  border: 'none',
                  background: activeIdx === i ? 'var(--color-gold)' : 'var(--color-hairline)',
                  cursor: 'pointer',
                  padding: 0,
                  transition: 'all 0.3s ease',
                }}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
