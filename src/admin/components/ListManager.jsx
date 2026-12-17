import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useCrudResource } from '../hooks/useCrudResource';
import { errorMessage } from '../lib/errorMessage';
import SortableList from './SortableList';
import ConfirmDialog from './ConfirmDialog';
import EmptyState from './EmptyState';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Skeleton } from './ui/skeleton';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Form } from './ui/form';

function ResourceFormInner({
  editingItem,
  schema,
  getDefaultValues,
  toPayload,
  renderFormFields,
  onCancel,
  onSave,
  saving,
}) {
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: getDefaultValues(editingItem),
  });

  const handleSubmit = async (values) => {
    const payload = toPayload(values, editingItem);
    await onSave(payload, editingItem);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        {renderFormFields(form, editingItem)}
        <DialogFooter>
          <Button type="button" variant="outline" onClick={onCancel} disabled={saving}>
            Batal
          </Button>
          <Button type="submit" disabled={saving || !form.formState.isDirty}>
            {saving ? 'Menyimpan...' : 'Simpan'}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}

function ResourceFormDialog({
  open,
  onOpenChange,
  editingItem,
  schema,
  getDefaultValues,
  toPayload,
  renderFormFields,
  addTitle,
  editTitle,
  onSave,
  saving,
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{editingItem ? editTitle : addTitle}</DialogTitle>
          <DialogDescription>
            Lengkapi data di bawah ini lalu klik Simpan.
          </DialogDescription>
        </DialogHeader>

        {open && (
          <ResourceFormInner
            key={editingItem?.id || 'create'}
            editingItem={editingItem}
            schema={schema}
            getDefaultValues={getDefaultValues}
            toPayload={toPayload}
            renderFormFields={renderFormFields}
            onCancel={() => onOpenChange(false)}
            onSave={onSave}
            saving={saving}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

/**
 * Komponen generik berbasis konfigurasi untuk mengelola tabel daftar
 * (urutan sort_order, toggle is_active, tambah/ubah/hapus).
 */
export default function ListManager({
  table,
  title,
  description,
  addButtonLabel = 'Tambah Data',
  addTitle = 'Tambah Data',
  editTitle = 'Ubah Data',
  emptyTitle = 'Belum ada data',
  emptyDescription = 'Tambahkan item pertama untuk bagian ini.',
  emptyIcon,
  schema,
  getDefaultValues,
  toPayload,
  renderFormFields,
  renderItemSummary,
  getDeleteLabel = (item) => item?.label || item?.name || 'item ini',
  headerExtra,
}) {
  const {
    listQuery,
    createMutation,
    updateMutation,
    toggleFieldMutation,
    deleteMutation,
    reorderMutation,
  } = useCrudResource(table, { orderBy: 'sort_order', ascending: true });

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);

  const items = listQuery.data ?? [];

  const openCreate = () => {
    setEditingItem(null);
    setDialogOpen(true);
  };

  const openEdit = (item) => {
    setEditingItem(item);
    setDialogOpen(true);
  };

  const handleSave = async (payload, currentItem) => {
    try {
      if (currentItem) {
        await updateMutation.mutateAsync({ id: currentItem.id, payload });
        toast.success('Perubahan berhasil disimpan.');
      } else {
        const maxSortOrder = items.reduce(
          (max, item) => Math.max(max, Number(item.sort_order) || 0),
          0
        );
        await createMutation.mutateAsync({
          ...payload,
          sort_order: maxSortOrder + 1,
        });
        toast.success('Data baru berhasil ditambahkan.');
      }
      setDialogOpen(false);
      setEditingItem(null);
    } catch (err) {
      toast.error(errorMessage(err));
    }
  };

  const handleToggleActive = (item) => {
    toggleFieldMutation.mutate(
      { id: item.id, field: 'is_active', value: !item.is_active },
      {
        onError: (err) => toast.error(errorMessage(err)),
      }
    );
  };

  const handleReorder = ({ nextList, changedItems }) => {
    reorderMutation.mutate(
      { nextList, changedItems },
      {
        onError: (err) => toast.error(errorMessage(err)),
      }
    );
  };

  const handleConfirmDelete = async () => {
    if (!deletingItem) return;
    try {
      await deleteMutation.mutateAsync(deletingItem.id);
      toast.success('Data berhasil dihapus.');
      setDeletingItem(null);
    } catch (err) {
      toast.error(errorMessage(err));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          {title && <h2 className="text-lg font-semibold text-foreground">{title}</h2>}
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {headerExtra}
          <Button type="button" onClick={openCreate} size="sm">
            <Plus className="h-4 w-4" />
            {addButtonLabel}
          </Button>
        </div>
      </div>

      {listQuery.isError && (
        <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
          {errorMessage(listQuery.error)}
        </div>
      )}

      {listQuery.isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="flex items-center justify-between p-4">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-48" />
                  <Skeleton className="h-3 w-72" />
                </div>
                <Skeleton className="h-8 w-24" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          icon={emptyIcon}
          title={emptyTitle}
          description={emptyDescription}
          actionLabel={addButtonLabel}
          onAction={openCreate}
        />
      ) : (
        <SortableList
          items={items}
          disabled={reorderMutation.isPending}
          onReorder={handleReorder}
          renderItem={({ item, dragHandle, moveButtons }) => (
            <Card className={!item.is_active ? 'opacity-65' : ''}>
              <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 flex-1 items-start gap-2 sm:items-center">
                  {dragHandle}
                  <div className="min-w-0 flex-1">{renderItemSummary(item)}</div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
                  {moveButtons}

                  <div className="flex items-center gap-2 rounded-lg border border-border px-2.5 py-1">
                    <Switch
                      checked={Boolean(item.is_active)}
                      onCheckedChange={() => handleToggleActive(item)}
                      aria-label={`Aktifkan ${getDeleteLabel(item)}`}
                    />
                    <Badge variant={item.is_active ? 'success' : 'secondary'}>
                      {item.is_active ? 'Aktif' : 'Nonaktif'}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-1">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => openEdit(item)}
                      aria-label={`Ubah ${getDeleteLabel(item)}`}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      onClick={() => setDeletingItem(item)}
                      aria-label={`Hapus ${getDeleteLabel(item)}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        />
      )}

      <ResourceFormDialog
        open={dialogOpen}
        onOpenChange={(next) => {
          setDialogOpen(next);
          if (!next) setEditingItem(null);
        }}
        editingItem={editingItem}
        schema={schema}
        getDefaultValues={getDefaultValues}
        toPayload={toPayload}
        renderFormFields={renderFormFields}
        addTitle={addTitle}
        editTitle={editTitle}
        onSave={handleSave}
        saving={createMutation.isPending || updateMutation.isPending}
      />

      <ConfirmDialog
        open={Boolean(deletingItem)}
        onOpenChange={(next) => {
          if (!next) setDeletingItem(null);
        }}
        title="Hapus data ini?"
        description={`Anda yakin ingin menghapus "${getDeleteLabel(deletingItem)}"? Tindakan ini tidak dapat dibatalkan.`}
        loading={deleteMutation.isPending}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
