import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createRow, deleteRow, listRows, reorderRows, updateRow } from '../api/crud';

export function useCrudResource(table, listOptions = {}) {
  const queryClient = useQueryClient();
  const queryKey = ['admin', table];

  const listQuery = useQuery({
    queryKey,
    queryFn: () => listRows(table, listOptions),
  });

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey });
    queryClient.invalidateQueries({ queryKey: ['admin', 'dashboard-stats'] });
  };

  const createMutation = useMutation({
    mutationFn: (payload) => createRow(table, payload),
    onSuccess: invalidate,
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }) => updateRow(table, id, payload),
    onSuccess: invalidate,
  });

  const toggleFieldMutation = useMutation({
    mutationFn: ({ id, field, value }) => updateRow(table, id, { [field]: value }),
    onMutate: async ({ id, field, value }) => {
      await queryClient.cancelQueries({ queryKey });
      const previous = queryClient.getQueryData(queryKey);
      queryClient.setQueryData(queryKey, (old) =>
        Array.isArray(old)
          ? old.map((item) => (item.id === id ? { ...item, [field]: value } : item))
          : old
      );
      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData(queryKey, context.previous);
      }
    },
    onSettled: invalidate,
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => deleteRow(table, id),
    onSuccess: invalidate,
  });

  const reorderMutation = useMutation({
    mutationFn: ({ changedItems }) => reorderRows(table, changedItems),
    onMutate: async ({ nextList }) => {
      await queryClient.cancelQueries({ queryKey });
      const previous = queryClient.getQueryData(queryKey);
      if (nextList) {
        queryClient.setQueryData(queryKey, nextList);
      }
      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData(queryKey, context.previous);
      }
    },
    onSettled: invalidate,
  });

  return {
    queryKey,
    listQuery,
    createMutation,
    updateMutation,
    toggleFieldMutation,
    deleteMutation,
    reorderMutation,
  };
}
