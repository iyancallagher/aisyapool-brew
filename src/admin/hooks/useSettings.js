import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getSiteSettings,
  listOperationalHours,
  listSiteSections,
  updateSiteSection,
  updateSiteSettings,
  upsertOperationalHours,
} from '../api/settings';

export function useSiteSettings() {
  return useQuery({
    queryKey: ['admin', 'site_settings'],
    queryFn: getSiteSettings,
  });
}

export function useUpdateSiteSettings() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (patch) => updateSiteSettings(patch),
    onSuccess: (updated) => {
      queryClient.setQueryData(['admin', 'site_settings'], updated);
      queryClient.invalidateQueries({ queryKey: ['admin', 'dashboard-stats'] });
    },
  });
}

export function useSiteSections() {
  return useQuery({
    queryKey: ['admin', 'site_sections'],
    queryFn: listSiteSections,
  });
}

export function useUpdateSiteSection() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ sectionKey, patch }) => updateSiteSection(sectionKey, patch),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'site_sections'] });
      queryClient.invalidateQueries({ queryKey: ['admin', 'dashboard-stats'] });
    },
  });
}

export function useToggleSiteSection() {
  const queryClient = useQueryClient();
  const queryKey = ['admin', 'site_sections'];
  return useMutation({
    mutationFn: ({ sectionKey, isActive }) =>
      updateSiteSection(sectionKey, { is_active: isActive }),
    onMutate: async ({ sectionKey, isActive }) => {
      await queryClient.cancelQueries({ queryKey });
      const previous = queryClient.getQueryData(queryKey);
      queryClient.setQueryData(queryKey, (old) =>
        Array.isArray(old)
          ? old.map((s) => (s.section_key === sectionKey ? { ...s, is_active: isActive } : s))
          : old
      );
      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData(queryKey, context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey });
      queryClient.invalidateQueries({ queryKey: ['admin', 'dashboard-stats'] });
    },
  });
}

export function useOperationalHours() {
  return useQuery({
    queryKey: ['admin', 'operational_hours'],
    queryFn: listOperationalHours,
  });
}

export function useUpsertOperationalHours() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (rows) => upsertOperationalHours(rows),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'operational_hours'] });
      queryClient.invalidateQueries({ queryKey: ['admin', 'dashboard-stats'] });
    },
  });
}
