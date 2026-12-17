import { supabase } from '../../lib/supabase';

export async function getSiteSettings() {
  const { data, error } = await supabase
    .from('site_settings')
    .select('*')
    .eq('id', 1)
    .single();
  if (error) throw error;
  return data;
}

export async function updateSiteSettings(patch) {
  const { data, error } = await supabase
    .from('site_settings')
    .update(patch)
    .eq('id', 1)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function listSiteSections() {
  const { data, error } = await supabase
    .from('site_sections')
    .select('*');
  if (error) throw error;
  return data ?? [];
}

export async function updateSiteSection(sectionKey, patch) {
  const { data, error } = await supabase
    .from('site_sections')
    .update(patch)
    .eq('section_key', sectionKey)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function listOperationalHours() {
  const { data, error } = await supabase
    .from('operational_hours')
    .select('*')
    .order('area', { ascending: true })
    .order('day_of_week', { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function upsertOperationalHours(rows) {
  const { data, error } = await supabase
    .from('operational_hours')
    .upsert(rows, { onConflict: 'area,day_of_week' })
    .select();
  if (error) throw error;
  return data ?? [];
}
