import { useState, useEffect } from 'react';
import { Waves, Baby, Dumbbell, Check, X, ShowerHead, Lock, Shirt, Glasses, Sun } from 'lucide-react';
import { poolInfo } from '../data/venue';

const facilityIcons = {
  'Kamar Mandi & Shower': <ShowerHead size={24} />,
  'Loker Barang':         <Lock size={24} />,
  'Pelampung Sewa':       <Waves size={24} />,
  'Sewa Handuk':          <Shirt size={24} />,
  'Sewa Kacamata Renang': <Glasses size={24} />,
  'Kursi Berjemur':       <Sun size={24} />,
};

export default function PoolSection() {
  const [isWeekend, setIsWeekend] = useState(false);

  useEffect(() => {
    const day = new Date().getDay();
    setIsWeekend(day === 0 || day === 6);
  }, []);

  return (
    <section id="kolam" style={{ background: 'var(--color-off-white)', padding: '64px 0' }}>
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: 48 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-teal)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Waves size={13} /> Info Kolam
          </div>
          <h2 className="section-title">Kolam Renang</h2>
          <p className="section-subtitle">Semua yang perlu kamu tahu sebelum nyemplung.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 28 }}>
          {/* Ticket prices */}
          <div className="card" style={{ padding: 28 }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color: 'var(--color-espresso)', marginBottom: 4 }}>
              Harga Tiket
            </h3>
            <p style={{ fontSize: 13, color: 'var(--color-warm-grey)', marginBottom: 20 }}>
              {isWeekend ? 'Weekend / Hari Libur' : 'Weekday (Senin–Jumat)'}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {poolInfo.tickets.map(t => (
                <div key={t.type} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '14px 16px',
                  borderRadius: 12,
                  background: 'var(--color-off-white)',
                  border: '1px solid var(--color-hairline)',
                }}>
                  <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--color-charcoal)' }}>{t.type}</span>
                  <span className="price" style={{ fontSize: 16 }}>
                    {isWeekend
                      ? `Rp ${t.weekend.toLocaleString('id-ID')}`
                      : `Rp ${t.weekday.toLocaleString('id-ID')}`}
                  </span>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 12, color: 'var(--color-warm-grey)', marginTop: 14 }}>
              * Harga sudah termasuk akses kolam seharian.
            </p>
          </div>

          {/* Depth infographic */}
          <div className="card" style={{ padding: 28 }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color: 'var(--color-espresso)', marginBottom: 20 }}>
              Kedalaman Kolam
            </h3>
            <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
              {poolInfo.depth.map((d) => (
                <div key={d.zone} style={{
                  flex: 1,
                  textAlign: 'center',
                  padding: '16px 12px',
                  borderRadius: 12,
                  background: `${d.color}11`,
                  border: `2px solid ${d.color}33`,
                }}>
                  <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 6 }}>
                    {d.zone === 'Kolam Anak'  ? <Baby size={24} color={d.color} /> :
                     d.zone === 'Kolam Umum'  ? <Waves size={24} color={d.color} /> :
                                                <Dumbbell size={24} color={d.color} />}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 16, color: d.color, marginBottom: 4 }}>{d.depth}</div>
                  <div style={{ fontSize: 11, color: 'var(--color-warm-grey)', fontWeight: 600, lineHeight: 1.3 }}>{d.zone}</div>
                </div>
              ))}
            </div>

            {/* Rules */}
            <h4 style={{ fontWeight: 700, fontSize: 14, color: 'var(--color-charcoal)', marginBottom: 12 }}>Tata Tertib</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {poolInfo.rules.map((r, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, color: 'var(--color-charcoal)' }}>
                  <div style={{
                    minWidth: 18, height: 18,
                    borderRadius: '50%',
                    background: r.allowed ? 'var(--color-sage)' : 'var(--color-chili)',
                    color: '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginTop: 2,
                  }}>
                    {r.allowed ? <Check size={10} /> : <X size={10} />}
                  </div>
                  <span style={{ lineHeight: 1.4 }}>{r.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Facilities */}
        <div style={{ marginTop: 28 }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--color-espresso)', marginBottom: 20 }}>
            Fasilitas
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 14 }}>
            {poolInfo.facilities.map((f) => (
              <div key={f.name} className="card" style={{ padding: '18px 16px', textAlign: 'center' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8, color: 'var(--color-teal)' }}>
                  {facilityIcons[f.name] || <Waves size={24} />}
                </div>
                <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--color-charcoal)', marginBottom: f.price ? 6 : 0, lineHeight: 1.3 }}>
                  {f.name}
                </div>
                {f.price && (
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-teal)' }}>
                    Rp {f.price.toLocaleString('id-ID')}/hari
                  </div>
                )}
                {!f.price && (
                  <div style={{ fontSize: 12, color: 'var(--color-sage)', fontWeight: 600 }}>Gratis</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}