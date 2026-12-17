import { createElement } from 'react';
import { Waves, Check, X } from 'lucide-react';
import {
  usePoolDepths,
  usePoolFacilities,
  usePoolRules,
  usePoolTickets,
  useSiteSections,
  useSiteSettings,
} from '../hooks/usePublicContent';
import { getLucideIcon } from '../shared/iconMap';

export default function PoolSection() {
  const { settings } = useSiteSettings();
  const { sectionsMap, isSectionVisible } = useSiteSections();
  const ticketsQuery = usePoolTickets();
  const depthsQuery = usePoolDepths();
  const rulesQuery = usePoolRules();
  const facilitiesQuery = usePoolFacilities();

  const day = new Date().getDay();
  const isWeekend = day === 0 || day === 6;

  const isLoading =
    ticketsQuery.isLoading ||
    depthsQuery.isLoading ||
    rulesQuery.isLoading ||
    facilitiesQuery.isLoading;

  const tickets = ticketsQuery.items;
  const depths = depthsQuery.items;
  const rules = rulesQuery.items;
  const facilities = facilitiesQuery.items;

  const hasContent =
    tickets.length > 0 ||
    depths.length > 0 ||
    rules.length > 0 ||
    facilities.length > 0;

  const section = sectionsMap.pool;
  if (!isSectionVisible('pool') || (!isLoading && !hasContent)) {
    return null;
  }

  return (
    <section id="kolam" style={{ background: 'var(--color-off-white)', padding: '64px 0' }}>
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: 48 }}>
          {section?.badge_text && (
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-teal)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Waves size={13} /> {section.badge_text}
            </div>
          )}
          <h2 className="section-title">{section?.title || 'Kolam Renang'}</h2>
          {section?.subtitle && (
            <p className="section-subtitle">{section.subtitle}</p>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 28 }}>
          {/* Ticket prices */}
          {(isLoading || tickets.length > 0) && (
            <div className="card" style={{ padding: 28 }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color: 'var(--color-espresso)', marginBottom: 4 }}>
                Harga Tiket
              </h3>
              <p style={{ fontSize: 13, color: 'var(--color-warm-grey)', marginBottom: 20 }}>
                {isWeekend ? 'Weekend / Hari Libur' : 'Weekday (Senin–Jumat)'}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {isLoading
                  ? Array.from({ length: 3 }).map((_, i) => (
                      <div key={i} className="skeleton" style={{ height: 50, width: '100%' }} />
                    ))
                  : tickets.map(t => (
                      <div key={t.id} style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '14px 16px',
                        borderRadius: 12,
                        background: 'var(--color-off-white)',
                        border: '1px solid var(--color-hairline)',
                      }}>
                        <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--color-charcoal)' }}>{t.ticket_type}</span>
                        <span className="price" style={{ fontSize: 16 }}>
                          {isWeekend
                            ? `Rp ${Number(t.weekend_price).toLocaleString('id-ID')}`
                            : `Rp ${Number(t.weekday_price).toLocaleString('id-ID')}`}
                        </span>
                      </div>
                    ))}
              </div>
              {settings.pool_ticket_note && (
                <p style={{ fontSize: 12, color: 'var(--color-warm-grey)', marginTop: 14 }}>
                  {settings.pool_ticket_note}
                </p>
              )}
            </div>
          )}

          {/* Depth infographic + Rules */}
          {(isLoading || depths.length > 0 || rules.length > 0) && (
            <div className="card" style={{ padding: 28 }}>
              {(isLoading || depths.length > 0) && (
                <>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color: 'var(--color-espresso)', marginBottom: 20 }}>
                    Kedalaman Kolam
                  </h3>
                  <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
                    {isLoading
                      ? Array.from({ length: 3 }).map((_, i) => (
                          <div key={i} className="skeleton" style={{ flex: 1, minWidth: 90, height: 100 }} />
                        ))
                      : depths.map((d) => (
                          <div key={d.id} style={{
                            flex: 1,
                            minWidth: 90,
                            textAlign: 'center',
                            padding: '16px 12px',
                            borderRadius: 12,
                            background: `${d.accent_color}11`,
                            border: `2px solid ${d.accent_color}33`,
                          }}>
                            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 6 }}>
                              {createElement(getLucideIcon(d.icon_key), { size: 24, color: d.accent_color })}
                            </div>
                            <div style={{ fontWeight: 700, fontSize: 16, color: d.accent_color, marginBottom: 4 }}>{d.depth_label}</div>
                            <div style={{ fontSize: 11, color: 'var(--color-warm-grey)', fontWeight: 600, lineHeight: 1.3 }}>{d.zone_name}</div>
                          </div>
                        ))}
                  </div>
                </>
              )}

              {/* Rules */}
              {(isLoading || rules.length > 0) && (
                <>
                  <h4 style={{ fontWeight: 700, fontSize: 14, color: 'var(--color-charcoal)', marginBottom: 12 }}>Tata Tertib</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {isLoading
                      ? Array.from({ length: 4 }).map((_, i) => (
                          <div key={i} className="skeleton" style={{ height: 20, width: '90%' }} />
                        ))
                      : rules.map((r) => (
                          <div key={r.id} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, color: 'var(--color-charcoal)' }}>
                            <div style={{
                              minWidth: 18, height: 18,
                              borderRadius: '50%',
                              background: r.is_allowed ? 'var(--color-sage)' : 'var(--color-chili)',
                              color: '#fff',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              marginTop: 2,
                            }}>
                              {r.is_allowed ? <Check size={10} /> : <X size={10} />}
                            </div>
                            <span style={{ lineHeight: 1.4 }}>{r.rule_text}</span>
                          </div>
                        ))}
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Facilities */}
        {(isLoading || facilities.length > 0) && (
          <div style={{ marginTop: 28 }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--color-espresso)', marginBottom: 20 }}>
              Fasilitas
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 14 }}>
              {isLoading
                ? Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="skeleton" style={{ height: 108 }} />
                  ))
                : facilities.map((f) => (
                    <div key={f.id} className="card" style={{ padding: '18px 16px', textAlign: 'center' }}>
                      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8, color: 'var(--color-teal)' }}>
                        {createElement(getLucideIcon(f.icon_key), { size: 24 })}
                      </div>
                      <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--color-charcoal)', marginBottom: 6, lineHeight: 1.3 }}>
                        {f.name}
                      </div>
                      {f.price !== null && f.price !== undefined ? (
                        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-teal)' }}>
                          Rp {Number(f.price).toLocaleString('id-ID')}/hari
                        </div>
                      ) : (
                        <div style={{ fontSize: 12, color: 'var(--color-sage)', fontWeight: 600 }}>Gratis</div>
                      )}
                    </div>
                  ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
