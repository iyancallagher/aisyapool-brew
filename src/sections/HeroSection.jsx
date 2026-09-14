import { useState, useEffect } from 'react';
import { Coffee, Waves, ChevronDown } from 'lucide-react';
import { venue } from '../data/venue';

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section id="home" style={{ position: 'relative', minHeight: '100vh', overflow: 'hidden' }}>
      {/* Hero background image */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <img
          src="/hero.webp"
          alt="Suasana Aisya Pool Café & Kolam Renang"
          className="animate-hero-scale"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(43,38,34,0.2) 0%, rgba(43,38,34,0.1) 40%, rgba(43,38,34,0.7) 100%)',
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
      <div className="container" style={{
        position: 'relative',
        zIndex: 10,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        paddingBottom: 72,
      }}>
        {/* Tagline */}
        <p className={loaded ? 'animate-fadein-up' : ''} style={{
          animationDelay: '0.1s',
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: '3px',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.75)',
          marginBottom: 12,
        }}>
          {venue.tagline}
        </p>

        {/* Venue name */}
        <h1
          className={loaded ? 'animate-fadein-up' : ''}
          style={{
            animationDelay: '0.2s',
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(40px, 8vw, 80px)',
            fontWeight: 700,
            color: '#fff',
            lineHeight: 1.05,
            marginBottom: 16,
            textShadow: '0 2px 16px rgba(43,38,34,0.3)',
          }}
        >
          {venue.name}
        </h1>

        {/* Sub-description */}
        <p className={loaded ? 'animate-fadein-up' : ''} style={{
          animationDelay: '0.3s',
          fontSize: 18,
          color: 'rgba(255,255,255,0.85)',
          marginBottom: 36,
          maxWidth: 480,
          lineHeight: 1.6,
        }}>
          Nikmati kopi premium & kuliner lezat sambil bersantai di tepi kolam tropis kami. Satu tempat, dua pengalaman.
        </p>

        {/* CTA Buttons */}
        <div className={loaded ? 'animate-fadein-up' : ''} style={{ animationDelay: '0.4s', display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          <a href="#menu" className="btn btn-primary" id="hero-cta-menu" style={{ fontSize: 16 }}>
            <Coffee size={18} /> Lihat Menu
          </a>
          <a href="#kolam" className="btn btn-ghost-white" id="hero-cta-pool" style={{ fontSize: 16 }}>
            <Waves size={18} /> Info Kolam
          </a>
        </div>

        {/* Scroll indicator */}
        <div style={{ marginTop: 48, display: 'flex', alignItems: 'center', gap: 10, color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>
          <div style={{ width: 1, height: 40, background: 'rgba(255,255,255,0.3)' }} />
          <ChevronDown size={14} />
          <span>Scroll untuk jelajahi</span>
        </div>
      </div>
    </section>
  );
}