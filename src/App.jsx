import { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import './index.css';
import { queryClient } from './lib/queryClient';
import { useSiteSections } from './hooks/usePublicContent';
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

const AdminApp = lazy(() => import('./admin/AdminApp'));

function LandingPage() {
  const { isSectionVisible } = useSiteSections();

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

        {/* Optional CTA section (controlled by site_sections.cta.is_active) */}
        {isSectionVisible('cta') && <CTASection />}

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

function AdminFallback() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-body)', color: '#6e655e' }}>
      Memuat panel admin...
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route
            path="/admin/*"
            element={
              <Suspense fallback={<AdminFallback />}>
                <AdminApp />
              </Suspense>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
