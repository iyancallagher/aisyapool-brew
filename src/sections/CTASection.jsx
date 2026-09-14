import { TreePalm, MessageCircle, Camera, Music, UtensilsCrossed, Waves } from 'lucide-react';
import { venue } from '../data/venue';

const waContacts = [
  { key: 'cs',       Icon: MessageCircle, bg: '#25D366' },
  { key: 'catering', Icon: UtensilsCrossed, bg: '#C0603B' },
  { key: 'event',    Icon: Waves,           bg: '#4A2E20' },
];

const features = [
  { Icon: UtensilsCrossed, label: 'Katering Premium', desc: 'Menu lengkap & variatif' },
  { Icon: Waves,           label: 'Pool Party',        desc: 'Sewa venue eksklusif' },
  { Icon: Camera,          label: 'Foto Venue Gratis', desc: 'Pre-wedding & gathering' },
  { Icon: Music,           label: 'Hiburan Live',      desc: 'Musik akustik tersedia' },
];

export default function CTASection() {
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
            Rayakan Momen Spesial<br />
            <span style={{ color: 'var(--color-gold)' }}>Bersama Kami</span>
          </h2>
          <p style={{
            fontSize: 17,
            color: 'rgba(255,255,255,0.7)',
            maxWidth: 480,
            margin: '0 auto 40px',
            lineHeight: 1.7,
          }}>
            Dari arisan keluarga, corporate gathering, hingga pesta ulang tahun — kami siap menjadi tuan rumah acara impian Anda dengan layanan katering dan venue kelas premium.
          </p>

          {/* 3 WA buttons */}
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            {waContacts.map(({ key, Icon, bg }) => {
              const contact = venue.whatsapp[key];
              const waUrl = `https://wa.me/${contact.number}?text=${encodeURIComponent(contact.message)}`;
              return (
                <a
                  key={key}
                  id={`cta-wa-${key}`}
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                  style={{
                    background: bg,
                    color: '#fff',
                    boxShadow: `0 4px 20px ${bg}44`,
                    fontSize: 14,
                    padding: '13px 24px',
                  }}
                >
                  <Icon size={16} /> {contact.label}
                </a>
              );
            })}
          </div>
        </div>

        {/* Features row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 24,
          borderTop: '1px solid rgba(255,255,255,0.1)',
          paddingTop: 40,
        }}>
          {features.map(({ Icon, label, desc }) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{
                display: 'flex', justifyContent: 'center', marginBottom: 12,
              }}>
                <div style={{
                  width: 48, height: 48, borderRadius: '50%',
                  background: 'rgba(255,255,255,0.08)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon size={22} color="var(--color-gold)" />
                </div>
              </div>
              <div style={{ fontWeight: 700, fontSize: 15, color: '#fff', marginBottom: 4 }}>{label}</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)' }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
