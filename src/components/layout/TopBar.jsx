import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { venue } from '../../data/venue';

export default function TopBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header
      id="topbar"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled || mobileMenuOpen ? 'rgba(255,255,255,0.98)' : 'transparent',
        backdropFilter: scrolled || mobileMenuOpen ? 'blur(12px)' : 'none',
        boxShadow: scrolled || mobileMenuOpen ? '0 2px 12px rgba(43,38,34,0.08)' : 'none',
        transition: 'all 0.3s ease',
        padding: scrolled ? '8px 20px' : '16px 20px',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo Image */}
        <a href="#home" onClick={closeMobileMenu} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 14 }}>
          <img
            src="/logo.png"
            alt={`Logo ${venue.name}`}
            style={{
              width: 46,
              height: 46,
              objectFit: 'cover',
              transition: 'transform 0.3s ease',
            }}
          />
          <span 
            className="brand-title"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 24,
              color: scrolled || mobileMenuOpen ? 'var(--color-espresso)' : '#fff',
              transition: 'color 0.3s ease',
            }}
          >
            {venue.name}
          </span>
        </a>

        {/* Desktop Navigation links */}
        <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          {['Menu', 'Kolam', 'Lokasi', 'Galeri'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              style={{
                textDecoration: 'none',
                fontSize: 15,
                fontWeight: 600,
                color: scrolled ? 'var(--color-charcoal)' : 'rgba(255,255,255,0.9)',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--color-terracotta)'}
              onMouseLeave={e => e.target.style.color = scrolled ? 'var(--color-charcoal)' : 'rgba(255,255,255,0.9)'}
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          className="mobile-hamburger-btn"
          onClick={toggleMobileMenu}
          aria-label="Toggle Navigation"
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 4,
            display: 'none',
            color: scrolled || mobileMenuOpen ? 'var(--color-espresso)' : '#fff',
          }}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <nav
          className="mobile-dropdown"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            padding: '16px 0 12px',
            borderTop: '1px solid var(--color-hairline, rgba(0,0,0,0.08))',
            marginTop: 12,
          }}
        >
          {/* Header Nama Venue di dalam Burger */}
          <div style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 20,
            color: 'var(--color-espresso)',
            paddingBottom: 8,
            borderBottom: '1px dashed var(--color-hairline, rgba(0,0,0,0.1))',
            marginBottom: 4,
          }}>
            {venue.name}
          </div>

          {['Menu', 'Kolam', 'Lokasi', 'Galeri'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={closeMobileMenu}
              style={{
                textDecoration: 'none',
                fontSize: 16,
                fontWeight: 600,
                color: 'var(--color-espresso)',
                padding: '6px 0',
              }}
            >
              {item}
            </a>
          ))}
        </nav>
      )}

      {/* Responsive Styles */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-hamburger-btn {
            display: block !important;
          }
          .brand-title {
            display: none !important; /* Sembunyikan nama di bar utama pada tampilan mobile */
          }
        }
      `}</style>
    </header>
  );
}