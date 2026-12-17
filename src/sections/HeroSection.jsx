import { Coffee, Waves, ChevronDown } from 'lucide-react';
import { useSiteSettings, useVisibleSections } from '../hooks/usePublicContent';

export default function HeroSection() {
  const { settings } = useSiteSettings();
  const visibleSections = useVisibleSections();

  const heroImage = settings.hero_image_url || '/hero.webp';
  const heroAlt = settings.hero_image_alt || 'Suasana Aisya Pool Café & Kolam Renang';

  return (
    <section id="home" style={{ position: 'relative', minHeight: '100vh', overflow: 'hidden' }}>
      {/* Hero background image */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <img
          src={heroImage}
          alt={heroAlt}
          className="animate-hero-scale"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(43,38,34,0.3) 0%, rgba(43,38,34,0.2) 40%, rgba(43,38,34,0.8) 100%)',
        }} />
        <div style={{
          position: 'absolute',
          top: '-5%',
          right: '-5%',
          width: '40%',
          height: '40%',
          borderRadius: '62% 38% 46% 54% / 60% 44% 56% 40%',
          background: 'rgba(232,182,90,0.08)',
          filter: 'blur(40px)',
        }} />
      </div>

      {/* Content */}
      <div className="container hero-container" style={{
        position: 'relative',
        zIndex: 10,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
      }}>
        {/* Tagline */}
        {settings.tagline && (
          <p className="animate-fadein-up" style={{
            animationDelay: '0.1s',
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: '2px',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.8)',
            marginBottom: 10,
          }}>
            {settings.tagline}
          </p>
        )}

        {/* Venue name */}
        <h1
          className="hero-title animate-fadein-up"
          style={{
            animationDelay: '0.2s',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            color: '#fff',
            lineHeight: 1.1,
            marginBottom: 14,
            textShadow: '0 2px 16px rgba(43,38,34,0.4)',
          }}
        >
          {settings.venue_name}
        </h1>

        {/* Sub-description */}
        {settings.hero_description && (
          <p className="hero-desc animate-fadein-up" style={{
            animationDelay: '0.3s',
            color: 'rgba(255,255,255,0.85)',
            maxWidth: 480,
            lineHeight: 1.5,
          }}>
            {settings.hero_description}
          </p>
        )}

        {/* CTA Buttons */}
        <div className="hero-cta-group animate-fadein-up" style={{ animationDelay: '0.4s', display: 'flex', gap: 12 }}>
          {visibleSections.catalog && (
            <a href="#menu" className="btn btn-primary hero-btn" id="hero-cta-menu">
              <Coffee size={18} /> Lihat Menu
            </a>
          )}
          {visibleSections.pool && (
            <a href="#kolam" className="btn btn-ghost-white hero-btn" id="hero-cta-pool">
              <Waves size={18} /> Info Kolam
            </a>
          )}
        </div>

        {/* Scroll indicator */}
        <div className="hero-scroll" style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.6)', fontSize: 12 }}>
          <div style={{ width: 1, height: 28, background: 'rgba(255,255,255,0.3)' }} />
          <ChevronDown size={14} />
          <span>Scroll untuk jelajahi</span>
        </div>
      </div>

      {/* Style khusus penyesuaian Mobile */}
      <style>{`
        .hero-container {
          padding-bottom: 56px;
        }
        .hero-title {
          font-size: clamp(40px, 8vw, 80px);
        }
        .hero-desc {
          font-size: 18px;
          margin-bottom: 32px;
        }
        .hero-cta-group {
          margin-bottom: 0;
        }
        .hero-btn {
          font-size: 16px;
          padding: 12px 24px;
        }
        .hero-scroll {
          margin-top: 40px;
        }

        @media (max-width: 640px) {
          .hero-container {
            padding-bottom: 32px !important;
          }
          .hero-title {
            font-size: 34px !important;
            margin-bottom: 10px !important;
          }
          .hero-desc {
            font-size: 14px !important;
            margin-bottom: 24px !important;
          }
          .hero-cta-group {
            flex-direction: column !important;
            width: 100% !important;
            gap: 10px !important;
          }
          .hero-btn {
            width: 100% !important;
            justify-content: center !important;
            font-size: 14px !important;
            padding: 10px 16px !important;
          }
          .hero-scroll {
            margin-top: 24px !important;
          }
        }
      `}</style>
    </section>
  );
}
