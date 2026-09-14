import { useState } from 'react';
import { Camera, X } from 'lucide-react';
import { galleryImages } from '../data/venue';

const preview = galleryImages.slice(0, 5);

export default function GalleryPreviewSection() {
  const [activeImage, setActiveImage] = useState(null);

  return (
    <section id="galeri" style={{ padding: '56px 0' }}>
      <div className="container" style={{ maxWidth: 1080 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-teal)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <Camera size={12} /> Galeri
          </div>
          <h2 className="section-title" style={{ textAlign: 'center', fontSize: 'clamp(24px, 4vw, 34px)' }}>
            Lihat Keindahan Aisya Pool & Café
          </h2>
          <p className="section-subtitle" style={{ textAlign: 'center', maxWidth: 420, margin: '6px auto 0', fontSize: 14 }}>
            Suasana tropis yang menenangkan, di mana kopi dan kolam menyatu.
          </p>
        </div>

        {/* Bento Grid Opsi A */}
        <div className="bento-grid-a">
          {preview.map((img, index) => (
            <div
              key={img.id}
              className={`bento-item bento-a-${index + 1}`}
              onClick={() => setActiveImage(img)}
              style={{
                borderRadius: 'var(--radius-card)',
                overflow: 'hidden',
                boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                cursor: 'pointer',
              }}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.4s ease',
                  display: 'block',
                }}
                onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
                onMouseLeave={e => e.target.style.transform = 'scale(1)'}
              />
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div style={{ textAlign: 'center', marginTop: 32 }}>
          <a
            href="#galeri-full"
            id="see-full-gallery"
            className="btn btn-outline"
            style={{ fontSize: 14, padding: '10px 22px', display: 'inline-flex', alignItems: 'center', gap: 8 }}
          >
            <Camera size={16} /> Lihat Galeri Lengkap
          </a>
        </div>
      </div>

      {/* Lightbox Modal ketika Gambar Diklik */}
      {activeImage && (
        <div
          onClick={() => setActiveImage(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            background: 'rgba(0, 0, 0, 0.85)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
            animation: 'fadeIn 0.2s ease',
          }}
        >
          {/* Tombol Close */}
          <button
            onClick={() => setActiveImage(null)}
            aria-label="Tutup foto"
            style={{
              position: 'absolute',
              top: 20,
              right: 20,
              background: 'rgba(255, 255, 255, 0.2)',
              border: 'none',
              color: '#fff',
              width: 40,
              height: 40,
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.4)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)'}
          >
            <X size={24} />
          </button>

          {/* Container Gambar Modal */}
          <div
            onClick={e => e.stopPropagation()}
            style={{
              maxWidth: '90vw',
              maxHeight: '85vh',
              position: 'relative',
              textAlign: 'center',
            }}
          >
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              style={{
                maxWidth: '100%',
                maxHeight: '80vh',
                borderRadius: 12,
                objectFit: 'contain',
                boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
              }}
            />
            {activeImage.alt && (
              <p style={{ color: 'rgba(255, 255, 255, 0.9)', marginTop: 12, fontSize: 14, fontWeight: 500 }}>
                {activeImage.alt}
              </p>
            )}
          </div>
        </div>
      )}

      <style>{`
        .bento-grid-a {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-auto-rows: 160px;
          gap: 14px;
        }

        .bento-a-1 { grid-column: span 2; grid-row: span 2; }
        .bento-a-2 { grid-column: span 2; grid-row: span 1; }
        .bento-a-3 { grid-column: span 1; grid-row: span 1; }
        .bento-a-4 { grid-column: span 1; grid-row: span 1; }
        .bento-a-5 { grid-column: span 4; grid-row: span 1; }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @media (max-width: 768px) {
          .bento-grid-a {
            grid-template-columns: repeat(2, 1fr);
            grid-auto-rows: 130px;
            gap: 10px;
          }
          .bento-a-1 { grid-column: span 2; grid-row: span 2; }
          .bento-a-2 { grid-column: span 2; grid-row: span 1; }
          .bento-a-3 { grid-column: span 1; }
          .bento-a-4 { grid-column: span 1; }
          .bento-a-5 { grid-column: span 2; }
        }
      `}</style>
    </section>
  );
}