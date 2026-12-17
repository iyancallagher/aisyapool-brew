import { supabase } from '../../lib/supabase';

export async function listRows(table, { orderBy = 'sort_order', ascending = true, secondaryOrderBy } = {}) {
  let query = supabase.from(table).select('*');
  if (orderBy) {
    query = query.order(orderBy, { ascending });
  }
  if (secondaryOrderBy) {
    query = query.order(secondaryOrderBy, { ascending: true });
  }
  const { data, error } = await query;
  if (error) throw error;
  return data ?? [];
}

export async function createRow(table, payload) {
  const { data, error } = await supabase
    .from(table)
    .insert(payload)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateRow(table, id, payload) {
  const { data, error } = await supabase
    .from(table)
    .update(payload)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteRow(table, id) {
  const { error } = await supabase.from(table).delete().eq('id', id);
  if (error) throw error;
}

/**
 * Menyimpan perubahan urutan hanya untuk baris yang `sort_order`-nya berubah,
 * secara paralel sesuai aturan Fase 2.
 */
export async function reorderRows(table, changedItems) {
  if (!changedItems || changedItems.length === 0) return [];
  const results = await Promise.all(
    changedItems.map(async ({ id, sort_order }) => {
      const { data, error } = await supabase
        .from(table)
        .update({ sort_order })
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    })
  );
  return results;
}
