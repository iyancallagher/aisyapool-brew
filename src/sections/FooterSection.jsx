import { Share2, Music, Globe, MapPin, MessageCircle } from 'lucide-react';
import { useSiteSettings, useVisibleSections, useWhatsappContacts } from '../hooks/usePublicContent';

const socialIcons = {
  instagram: <Share2 size={14} />,
  tiktok:    <Music size={14} />,
  facebook:  <Globe size={14} />,
};

export default function FooterSection() {
  const { settings } = useSiteSettings();
  const visible = useVisibleSections();
  const { items: contacts } = useWhatsappContacts();

  const csContact = contacts.find((c) => c.contact_key === 'cs') || contacts[0];

  const navLinks = [
    { href: '#home', label: 'Beranda', show: true },
    { href: '#menu', label: 'E-Catalog', show: visible.catalog },
    { href: '#kolam', label: 'Info Kolam', show: visible.pool },
    { href: '#lokasi', label: 'Lokasi', show: visible.location },
    { href: '#galeri', label: 'Galeri', show: visible.gallery },
  ].filter((l) => l.show);

  const socialLinks = [
    ['instagram', settings.instagram_url],
    ['tiktok', settings.tiktok_url],
    ['facebook', settings.facebook_url],
  ].filter(([, url]) => Boolean(url));

  const logoSrc = settings.logo_url || '/logo.png';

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
                src={logoSrc}
                alt={`Logo ${settings.venue_name}`}
                style={{
                  width: 36,
                  height: 36,
                  objectFit: 'cover',
                }}
              />
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color: '#fff' }}>
                {settings.venue_name}
              </span>
            </div>
            {settings.footer_description && (
              <p style={{ fontSize: 13, lineHeight: 1.7 }}>
                {settings.footer_description}
              </p>
            )}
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
              {settings.address && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <MapPin size={13} /> {settings.address}
                </div>
              )}
              {csContact && (
                <div>
                  <a href={`https://wa.me/${csContact.phone_number}`} target="_blank" rel="noopener noreferrer"
                    style={{ color: '#25D366', textDecoration: 'none', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <MessageCircle size={13} /> WhatsApp Chat
                  </a>
                </div>
              )}
            </div>
            {socialLinks.length > 0 && (
              <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                {socialLinks.map(([platform, url]) => (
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
            )}
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 20, textAlign: 'center', fontSize: 12 }}>
          © {new Date().getFullYear()} {settings.venue_name}. All rights reserved. Made with love for great coffee & great vibes.
        </div>
      </div>
    </footer>
  );
}
