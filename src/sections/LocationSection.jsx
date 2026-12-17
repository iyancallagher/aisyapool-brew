import { createElement } from 'react';
import { MapPin, MessageCircle, ArrowRight, Share2, Music, Globe } from 'lucide-react';
import { useSiteSections, useSiteSettings, useWhatsappContacts } from '../hooks/usePublicContent';
import { getLucideIcon } from '../shared/iconMap';

const waColors = {
  cs: '#25D366',
  catering: 'var(--color-terracotta)',
  event: 'var(--color-espresso)',
};
const socialIcons = { instagram: <Share2 size={14} />, tiktok: <Music size={14} />, facebook: <Globe size={14} /> };

export default function LocationSection() {
  const { settings } = useSiteSettings();
  const { sectionsMap, isSectionVisible } = useSiteSections();
  const { items: contacts, isLoading: contactsLoading } = useWhatsappContacts();

  const section = sectionsMap.location;
  if (!isSectionVisible('location')) return null;

  const mapsEmbedUrl = `https://maps.google.com/maps?q=${settings.latitude},${settings.longitude}&z=16&output=embed`;

  const socialLinks = [
    ['instagram', settings.instagram_url],
    ['tiktok', settings.tiktok_url],
    ['facebook', settings.facebook_url],
  ].filter(([, url]) => Boolean(url));

  return (
    <section id="lokasi" style={{ padding: '64px 0' }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          {section?.badge_text && (
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-espresso)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <MapPin size={13} /> {section.badge_text}
            </div>
          )}
          <h2 className="section-title" style={{ textAlign: 'center' }}>
            {section?.title || 'Lokasi & Kontak'}
          </h2>
          {settings.address && (
            <p className="section-subtitle" style={{ textAlign: 'center', maxWidth: 400, margin: '8px auto 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <MapPin size={14} color="var(--color-warm-grey)" /> {settings.address}
            </p>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 28, alignItems: 'start' }}>
          {/* Left: Contact */}
          <div>
            {(contactsLoading || contacts.length > 0 || socialLinks.length > 0) && (
              <div className="card" style={{ padding: 24 }}>
                {(contactsLoading || contacts.length > 0) && (
                  <>
                    <h3 style={{ fontWeight: 700, fontSize: 16, color: 'var(--color-espresso)', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                      <MessageCircle size={18} /> Hubungi Kami
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                      {contactsLoading
                        ? Array.from({ length: 3 }).map((_, i) => (
                            <div key={i} className="skeleton" style={{ height: 64, width: '100%' }} />
                          ))
                        : contacts.map((contact) => {
                            const accent = waColors[contact.contact_key] || 'var(--color-teal)';
                            const waUrl = `https://wa.me/${contact.phone_number}?text=${encodeURIComponent(contact.default_message || '')}`;
                            return (
                              <a
                                key={contact.id}
                                id={`contact-wa-${contact.contact_key}`}
                                href={waUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 12,
                                  padding: '14px 16px',
                                  borderRadius: 12,
                                  border: '1.5px solid var(--color-hairline)',
                                  textDecoration: 'none',
                                  color: 'var(--color-charcoal)',
                                  transition: 'all 0.2s ease',
                                  background: '#fff',
                                }}
                                onMouseEnter={e => { e.currentTarget.style.borderColor = accent; e.currentTarget.style.transform = 'translateX(4px)'; }}
                                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--color-hairline)'; e.currentTarget.style.transform = 'translateX(0)'; }}
                              >
                                <div style={{
                                  width: 38, height: 38,
                                  borderRadius: '50%',
                                  background: contact.contact_key === 'cs' ? '#25D36615' : 'rgba(192,96,59,0.1)',
                                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                                  flexShrink: 0,
                                  color: accent,
                                }}>
                                  {createElement(getLucideIcon(contact.icon_key, MessageCircle), { size: 16 })}
                                </div>
                                <div style={{ flex: 1 }}>
                                  <div style={{ fontWeight: 700, fontSize: 14 }}>{contact.label}</div>
                                  <div style={{ fontSize: 12, color: 'var(--color-warm-grey)' }}>Chat langsung via WhatsApp</div>
                                </div>
                                <ArrowRight size={16} color="var(--color-warm-grey)" />
                              </a>
                            );
                          })}
                    </div>
                  </>
                )}

                {/* Social media */}
                {socialLinks.length > 0 && (
                  <div style={{
                    borderTop: (contactsLoading || contacts.length > 0) ? '1px solid var(--color-hairline)' : 'none',
                    marginTop: (contactsLoading || contacts.length > 0) ? 16 : 0,
                    paddingTop: (contactsLoading || contacts.length > 0) ? 16 : 0,
                    display: 'flex',
                    gap: 10,
                    flexWrap: 'wrap',
                  }}>
                    {socialLinks.map(([platform, url]) => (
                      <a key={platform} href={url} target="_blank" rel="noopener noreferrer"
                        style={{
                          display: 'flex', alignItems: 'center', gap: 6,
                          fontSize: 12, fontWeight: 600,
                          color: 'var(--color-warm-grey)',
                          textDecoration: 'none',
                          padding: '6px 12px',
                          border: '1px solid var(--color-hairline)',
                          borderRadius: 20,
                          transition: 'all 0.2s',
                        }}
                        onMouseEnter={e => { e.currentTarget.style.color = 'var(--color-terracotta)'; e.currentTarget.style.borderColor = 'var(--color-terracotta)'; }}
                        onMouseLeave={e => { e.currentTarget.style.color = 'var(--color-warm-grey)'; e.currentTarget.style.borderColor = 'var(--color-hairline)'; }}
                      >
                        {socialIcons[platform]} {platform}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Directions button */}
            {settings.google_maps_url && (
              <a
                id="get-directions"
                href={settings.google_maps_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-teal"
                style={{ width: '100%', marginTop: 14, justifyContent: 'center' }}
              >
                <MapPin size={16} /> {section?.cta_label || 'Petunjuk Arah (Google Maps)'}
              </a>
            )}
          </div>

          {/* Right: Map embed */}
          <div style={{
            borderRadius: 'var(--radius-card)',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-card)',
            height: 400,
            minHeight: 320,
          }}>
            <iframe
              id="venue-map"
              title={`Lokasi ${settings.venue_name || 'Aisya Pool'}`}
              src={mapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, display: 'block' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
