import './index.css';
import TopBar from './components/layout/TopBar';
import FloatingWhatsApp from './components/layout/FloatingWhatsApp';
import HeroSection from './sections/HeroSection';
import BestSellerSection from './sections/BestSellerSection';
import GalleryPreviewSection from './sections/GalleryPreviewSection';
import TestimonialSection from './sections/TestimonialSection';
import CTASection from './sections/CTASection';
import CatalogSection from './sections/CatalogSection';
import PoolSection from './sections/PoolSection';
import LocationSection from './sections/LocationSection';
import FooterSection from './sections/FooterSection';

export default function App() {
  return (
    <>
      {/* ── Persistent UI ─────────────────────────────────── */}
      <TopBar />
      <FloatingWhatsApp />

      {/* ── Main Content ──────────────────────────────────── */}
      <main>
        {/* 1. Hero */}
        <HeroSection />

        {/* 2. Best Sellers carousel */}
        <BestSellerSection />

        {/* 3. E-Catalog (menu, filter, search) */}
        <CatalogSection />

        {/* 4. Gallery preview */}
        <GalleryPreviewSection />

        {/* 5. Testimonials */}
        <TestimonialSection />

        {/* 6. Pool info */}
        <PoolSection />

        {/* 7. Location & contact */}
        <LocationSection />
      </main>

      {/* ── Footer ────────────────────────────────────────── */}
      <FooterSection />
    </>
  );
}
