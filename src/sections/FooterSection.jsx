import { Share2, Music, Globe, MapPin, MessageCircle } from 'lucide-react';
import { venue } from '../data/venue';

const socialIcons = {
  instagram: <Share2 size={14} />,
  tiktok:    <Music size={14} />,
  facebook:  <Globe size={14} />,
};

const navLinks = [
  { href: '#home',   label: 'Beranda' },
  { href: '#menu',   label: 'E-Catalog' },
  { href: '#kolam',  label: 'Info Kolam' },
  { href: '#lokasi', label: 'Lokasi' },
  { href: '#galeri', label: 'Galeri' },
];

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--color-espresso)',
      color: 'rgba(255,255,255,0.7)',
      padding: '40px 0 24px',
    }}>
      <div className="container">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, justifyContent: 'space-between', marginBottom: 32 }}>
          {/* Brand */}
          <div style={{ maxWidth: 260 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <img
                src="/logo.png"
                alt={`Logo ${venue.name}`}
                style={{
                  width: 36,
                  height: 36,
                  objectFit: 'cover',
                }}
              />
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color: '#fff' }}>
                {venue.name}
              </span>
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.7 }}>
              Café & Poolside Escape — tempat terbaik untuk menikmati kopi premium sambil bersantai di tepi kolam tropis.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <div style={{ fontWeight: 700, fontSize: 13, color: '#fff', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '1px' }}>
              Navigasi
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {navLinks.map(({ href, label }) => (
                <a key={href} href={href}
                  style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = 'var(--color-gold)'}
                  onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontWeight: 700, fontSize: 13, color: '#fff', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '1px' }}>
              Kontak
            </div>
            <div style={{ fontSize: 13, lineHeight: 2 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <MapPin size={13} /> {venue.address}
              </div>
              <div>
                <a href={`https://wa.me/${venue.whatsapp.cs.number}`} target="_blank" rel="noopener noreferrer"
                  style={{ color: '#25D366', textDecoration: 'none', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <MessageCircle size={13} /> WhatsApp Chat
                </a>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
              {Object.entries(venue.socialMedia).map(([platform, url]) => (
                <a key={platform} href={url} target="_blank" rel="noopener noreferrer"
                  style={{
                    width: 32, height: 32, borderRadius: '50%',
                    background: 'rgba(255,255,255,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    textDecoration: 'none',
                    color: 'rgba(255,255,255,0.7)',
                    transition: 'background 0.2s, color 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.2)'; e.currentTarget.style.color = '#fff'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; }}
                  title={platform}
                >
                  {socialIcons[platform]}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 20, textAlign: 'center', fontSize: 12 }}>
          © 2026 {venue.name}. All rights reserved. Made with love for great coffee & great vibes.
        </div>
      </div>
    </footer>
  );
}