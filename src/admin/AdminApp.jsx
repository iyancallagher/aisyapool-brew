import { useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import './admin.css';
import { queryClient } from './lib/queryClient';
import { AuthProvider } from './auth/AuthProvider';
import ProtectedRoute from './auth/ProtectedRoute';
import LoginPage from './auth/LoginPage';
import AdminLayout from './layout/AdminLayout';
import DashboardPage from './pages/DashboardPage';
import MenuPage from './pages/MenuPage';
import ProfilPage from './pages/ProfilPage';
import KontakPage from './pages/KontakPage';
import SectionPage from './pages/SectionPage';
import GaleriPage from './pages/GaleriPage';
import TestimoniPage from './pages/TestimoniPage';
import KolamPage from './pages/KolamPage';

export default function AdminApp() {
  useEffect(() => {
    let meta = document.querySelector('meta[name="robots"]');
    let created = false;
    const prevContent = meta?.getAttribute('content') ?? null;

    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'robots');
      document.head.appendChild(meta);
      created = true;
    }
    meta.setAttribute('content', 'noindex, nofollow');

    return () => {
      if (created) {
        meta.remove();
      } else if (prevContent !== null) {
        meta.setAttribute('content', prevContent);
      } else {
        meta.removeAttribute('content');
      }
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Routes>
          <Route path="login" element={<LoginPage />} />
          <Route
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardPage />} />
            <Route path="menu" element={<MenuPage />} />
            <Route path="profil" element={<ProfilPage />} />
            <Route path="kontak" element={<KontakPage />} />
            <Route path="section" element={<SectionPage />} />
            <Route path="galeri" element={<GaleriPage />} />
            <Route path="testimoni" element={<TestimoniPage />} />
            <Route path="kolam" element={<KolamPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
        <Toaster position="top-right" richColors closeButton />
      </AuthProvider>
    </QueryClientProvider>
  );
}
