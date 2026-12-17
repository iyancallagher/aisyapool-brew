import { createElement } from 'react';
import { TreePalm, MessageCircle, UtensilsCrossed } from 'lucide-react';
import { useCtaFeatures, useSiteSections, useWhatsappContacts } from '../hooks/usePublicContent';
import { getLucideIcon } from '../shared/iconMap';

const waBgColors = {
  cs: '#25D366',
  catering: '#C0603B',
  event: '#4A2E20',
};

export default function CTASection() {
  const { sectionsMap, isSectionVisible } = useSiteSections();
  const { items: contacts } = useWhatsappContacts();
  const { items: features } = useCtaFeatures();

  const section = sectionsMap.cta;
  if (!isSectionVisible('cta')) return null;

  return (
    <section style={{
      background: 'var(--color-espresso)',
      padding: '80px 0',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative elements */}
      <div style={{
        position: 'absolute',
        top: -60,
        right: -60,
        width: 280,
        height: 280,
        borderRadius: '50%',
        background: 'rgba(232,182,90,0.06)',
        border: '1px solid rgba(232,182,90,0.1)',
      }} />
      <div style={{
        position: 'absolute',
        bottom: -80,
        left: -40,
        width: 200,
        height: 200,
        borderRadius: '50%',
        background: 'rgba(30,127,130,0.08)',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          {/* Tree palm icon */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
            <div style={{
              width: 56, height: 56, borderRadius: '50%',
              background: 'rgba(232,182,90,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <TreePalm size={28} color="var(--color-gold)" />
            </div>
          </div>

          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(28px, 5vw, 44px)',
            fontWeight: 700,
            color: '#fff',
            marginBottom: 12,
            lineHeight: 1.2,
          }}>
            {section?.title || 'Rayakan Momen Spesial Bersama Kami'}
          </h2>
          {section?.subtitle && (
            <p style={{
              fontSize: 17,
              color: 'rgba(255,255,255,0.7)',
              maxWidth: 480,
              margin: '0 auto 40px',
              lineHeight: 1.7,
            }}>
              {section.subtitle}
            </p>
          )}

          {/* WA buttons */}
          {contacts.length > 0 && (
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              {contacts.map((contact) => {
                const bg = waBgColors[contact.contact_key] || '#1E7F82';
                const waUrl = `https://wa.me/${contact.phone_number}?text=${encodeURIComponent(contact.default_message || '')}`;
                return (
                  <a
                    key={contact.id}
                    id={`cta-wa-${contact.contact_key}`}
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                    style={{
                      background: bg,
                      color: '#fff',
                      boxShadow: '0 4px 20px rgba(0,0,0,0.22)',
                      fontSize: 14,
                      padding: '13px 24px',
                    }}
                  >
                    {createElement(getLucideIcon(contact.icon_key, MessageCircle), { size: 16 })}
                    {contact.label}
                  </a>
                );
              })}
            </div>
          )}
        </div>

        {/* Features row */}
        {features.length > 0 && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 24,
            borderTop: '1px solid rgba(255,255,255,0.1)',
            paddingTop: 40,
          }}>
            {features.map((f) => (
              <div key={f.id} style={{ textAlign: 'center' }}>
                <div style={{
                  display: 'flex', justifyContent: 'center', marginBottom: 12,
                }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: '50%',
                    background: 'rgba(255,255,255,0.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {createElement(getLucideIcon(f.icon_key, UtensilsCrossed), { size: 22, color: 'var(--color-gold)' })}
                  </div>
                </div>
                <div style={{ fontWeight: 700, fontSize: 15, color: '#fff', marginBottom: 4 }}>{f.label}</div>
                {f.description && (
                  <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)' }}>{f.description}</div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
