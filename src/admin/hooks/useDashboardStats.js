import { useQuery } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';

async function fetchCount(table, filterFn) {
  let query = supabase.from(table).select('*', { count: 'exact', head: true });
  if (filterFn) {
    query = filterFn(query);
  }
  const { count, error } = await query;
  if (error) throw error;
  return count ?? 0;
}

async function fetchDashboardStats() {
  const [
    menusTotal,
    menusUnavailable,
    menusBestSeller,
    settingsCount,
    sectionsTotal,
    sectionsInactive,
    whatsappCount,
    hoursCount,
    galleryTotal,
    galleryActive,
    testimonialsTotal,
    poolTicketsCount,
    poolDepthsCount,
    poolRulesCount,
    poolFacilitiesCount,
    ctaFeaturesCount,
  ] = await Promise.all([
    fetchCount('menus'),
    fetchCount('menus', (q) => q.eq('is_available', false)),
    fetchCount('menus', (q) => q.eq('is_best_seller', true)),
    fetchCount('site_settings'),
    fetchCount('site_sections'),
    fetchCount('site_sections', (q) => q.eq('is_active', false)),
    fetchCount('whatsapp_contacts'),
    fetchCount('operational_hours'),
    fetchCount('gallery_images'),
    fetchCount('gallery_images', (q) => q.eq('is_active', true)),
    fetchCount('testimonials'),
    fetchCount('pool_tickets'),
    fetchCount('pool_depths'),
    fetchCount('pool_rules'),
    fetchCount('pool_facilities'),
    fetchCount('cta_features'),
  ]);

  return {
    counts: {
      menusTotal,
      menusUnavailable,
      menusBestSeller,
      settingsCount,
      sectionsTotal,
      sectionsInactive,
      whatsappCount,
      hoursCount,
      galleryTotal,
      galleryActive,
      testimonialsTotal,
      poolTicketsCount,
      poolDepthsCount,
      poolRulesCount,
      poolFacilitiesCount,
      ctaFeaturesCount,
    },
  };
}

export function useDashboardStats() {
  return useQuery({
    queryKey: ['admin', 'dashboard-stats'],
    queryFn: fetchDashboardStats,
  });
}
