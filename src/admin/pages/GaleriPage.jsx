import { useCallback, useMemo, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import {
  Image as ImageIcon,
  Loader2,
  Moon,
  Pencil,
  Plus,
  Sun,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import PageHeader from '../layout/PageHeader';
import { useCrudResource } from '../hooks/useCrudResource';
import { galleryImageSchema } from '../lib/schemas';
import {
  MAX_IMAGE_SIZE_BYTES,
  removeImage,
  uploadImage,
  validateImageFile,
} from '../lib/imageUtils';
import { errorMessage } from '../lib/errorMessage';
import { cn } from '../lib/utils';
import SortableList from '../components/SortableList';
import ConfirmDialog from '../components/ConfirmDialog';
import EmptyState from '../components/EmptyState';
import ImageUploadField from '../components/ImageUploadField';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Switch } from '../components/ui/switch';
import { Skeleton } from '../components/ui/skeleton';
import { Card, CardContent } from '../components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../components/ui/form';

function GalleryFormInner({ editingItem, onCancel, onSave, saving }) {
  const form = useForm({
    resolver: zodResolver(galleryImageSchema),
    defaultValues: {
      alt_text: editingItem?.alt_text ?? '',
      caption: editingItem?.caption ?? '',
      time_of_day: editingItem?.time_of_day ?? 'day',
      is_active: editingItem?.is_active ?? true,
      image: { file: null, previewUrl: editingItem?.image_url ?? null, removed: false },
    },
  });

  const handleSubmit = async (values) => {
    if (!editingItem && !values.image?.file) {
      form.setError('image', { message: 'Pilih foto untuk ditambahkan ke galeri.' });
      return;
    }
    if (editingItem && values.image?.removed && !values.image?.file) {
      form.setError('image', { message: 'Foto galeri tidak boleh kosong.' });
      return;
    }
    await onSave(values, editingItem);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="image"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Foto Galeri</FormLabel>
              <FormControl>
                <ImageUploadField
                  value={field.value}
                  currentUrl={editingItem?.image_url}
                  onChange={field.onChange}
                  disabled={saving}
                  allowRemove={false}
                  label="Pilih atau seret foto galeri ke sini"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="alt_text"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Teks Alternatif (Alt Text)</FormLabel>
              <FormControl>
                <Input placeholder="Contoh: Kolam renang siang hari" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="caption"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Caption (Tampil di Lightbox)</FormLabel>
              <FormControl>
                <Input placeholder="Keterangan foto saat diklik..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="time_of_day"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Suasana Waktu</FormLabel>
              <Select value={field.value} onValueChange={field.onChange}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="day">Siang Hari (Day)</SelectItem>
                  <SelectItem value="night">Malam Hari (Night)</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="is_active"
          render={({ field }) => (
            <FormItem className="flex items-center justify-between rounded-lg border border-border p-3 space-y-0">
              <FormLabel className="cursor-pointer">Aktif di website</FormLabel>
              <FormControl>
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              </FormControl>
            </FormItem>
          )}
        />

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

export default function GaleriPage() {
  const {
    listQuery,
    createMutation,
    updateMutation,
    toggleFieldMutation,
    deleteMutation,
    reorderMutation,
  } = useCrudResource('gallery_images', { orderBy: 'sort_order', ascending: true });

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [bulkUploading, setBulkUploading] = useState(false);
  const [bulkProgress, setBulkProgress] = useState({ done: 0, total: 0 });

  const items = useMemo(() => listQuery.data ?? [], [listQuery.data]);

  // ID dari 5 foto aktif pertama sesuai urutan
  const previewIds = useMemo(() => {
    return new Set(
      items
        .filter((i) => i.is_active)
        .slice(0, 5)
        .map((i) => i.id)
    );
  }, [items]);

  const handleBulkDrop = useCallback(
    async (acceptedFiles, fileRejections) => {
      if (fileRejections?.length > 0) {
        toast.warning(`${fileRejections.length} file dilewati karena format/ukuran tidak valid (maks. 5 MB).`);
      }
      if (!acceptedFiles?.length) return;

      setBulkUploading(true);
      setBulkProgress({ done: 0, total: acceptedFiles.length });

      let nextOrder = items.reduce(
        (max, item) => Math.max(max, Number(item.sort_order) || 0),
        0
      );
      let successCount = 0;

      for (const file of acceptedFiles) {
        try {
          validateImageFile(file);
          const { image_url, image_path } = await uploadImage('site-images', file, 'gallery');
          const cleanName = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
          nextOrder += 1;
          await createMutation.mutateAsync({
            image_url,
            image_path,
            alt_text: cleanName,
            caption: cleanName,
            time_of_day: 'day',
            sort_order: nextOrder,
            is_active: true,
          });
          successCount += 1;
        } catch (err) {
          toast.error(`Gagal unggah ${file.name}: ${errorMessage(err)}`);
        } finally {
          setBulkProgress((prev) => ({ ...prev, done: prev.done + 1 }));
        }
      }

      if (successCount > 0) {
        toast.success(`${successCount} foto berhasil ditambahkan ke galeri.`);
      }
      setBulkUploading(false);
    },
    [items, createMutation]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: handleBulkDrop,
    disabled: bulkUploading,
    multiple: true,
    maxSize: MAX_IMAGE_SIZE_BYTES,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'image/webp': ['.webp'],
      'image/gif': ['.gif'],
    },
  });

  const handleSave = async (values, currentItem) => {
    setSaving(true);
    try {
      const oldPath = currentItem?.image_path || null;
      let uploaded = null;

      if (values.image?.file) {
        uploaded = await uploadImage('site-images', values.image.file, 'gallery');
      }

      const payload = {
        alt_text: values.alt_text,
        caption: values.caption,
        time_of_day: values.time_of_day,
        is_active: values.is_active,
      };

      if (uploaded) {
        payload.image_url = uploaded.image_url;
        payload.image_path = uploaded.image_path;
      }

      if (currentItem) {
        await updateMutation.mutateAsync({ id: currentItem.id, payload });
      } else {
        const maxSortOrder = items.reduce(
          (max, item) => Math.max(max, Number(item.sort_order) || 0),
          0
        );
        await createMutation.mutateAsync({
          ...payload,
          sort_order: maxSortOrder + 1,
        });
      }

      if (uploaded && oldPath) {
        try {
          await removeImage('site-images', oldPath);
        } catch {
          toast.warning('Foto galeri diperbarui, tetapi file lama gagal dihapus dari storage.');
        }
      }

      toast.success(currentItem ? 'Foto galeri diperbarui.' : 'Foto galeri ditambahkan.');
      setDialogOpen(false);
      setEditingItem(null);
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = (item) => {
    toggleFieldMutation.mutate(
      { id: item.id, field: 'is_active', value: !item.is_active },
      { onError: (err) => toast.error(errorMessage(err)) }
    );
  };

  const handleReorder = ({ nextList, changedItems }) => {
    reorderMutation.mutate(
      { nextList, changedItems },
      { onError: (err) => toast.error(errorMessage(err)) }
    );
  };

  const handleConfirmDelete = async () => {
    if (!deletingItem) return;
    setDeleting(true);
    try {
      const oldPath = deletingItem.image_path;
      await deleteMutation.mutateAsync(deletingItem.id);
      if (oldPath) {
        try {
          await removeImage('site-images', oldPath);
        } catch {
          toast.warning('Data dihapus, tetapi file foto gagal dihapus dari storage.');
        }
      }
      toast.success('Foto galeri berhasil dihapus.');
      setDeletingItem(null);
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Galeri Foto"
        description="Unggah foto suasana siang dan malam. 5 foto aktif pertama tampil di grid preview halaman utama."
        actions={
          <Button
            type="button"
            onClick={() => {
              setEditingItem(null);
              setDialogOpen(true);
            }}
          >
            <Plus className="h-4 w-4" />
            Tambah Foto
          </Button>
        }
      />

      {/* Multi-upload dropzone */}
      <div
        {...getRootProps()}
        className={cn(
          'cursor-pointer rounded-xl border-2 border-dashed border-border bg-card p-6 text-center transition-colors hover:border-ring/70',
          isDragActive && 'border-ring bg-accent',
          bulkUploading && 'cursor-wait opacity-75'
        )}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center gap-2">
          {bulkUploading ? (
            <>
              <Loader2 className="h-7 w-7 animate-spin text-primary" />
              <p className="text-sm font-medium text-foreground">
                Mengunggah {bulkProgress.done} dari {bulkProgress.total} foto...
              </p>
            </>
          ) : (
            <>
              <UploadCloud className="h-7 w-7 text-muted-foreground" />
              <p className="text-sm font-medium text-foreground">
                Unggah banyak foto sekaligus (klik atau seret beberapa file ke sini)
              </p>
              <p className="text-xs text-muted-foreground">
                JPG, PNG, WebP, atau GIF (maks. 5 MB/file). Otomatis dikompresi ke WebP.
              </p>
            </>
          )}
        </div>
      </div>

      {listQuery.isError && (
        <div className="rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
          {errorMessage(listQuery.error)}
        </div>
      )}

      {listQuery.isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i}>
              <Skeleton className="aspect-video w-full rounded-t-xl" />
              <CardContent className="space-y-2 p-4">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          icon={ImageIcon}
          title="Belum ada foto galeri"
          description="Seret beberapa foto ke kotak unggah di atas atau klik Tambah Foto."
          actionLabel="Tambah Foto"
          onAction={() => {
            setEditingItem(null);
            setDialogOpen(true);
          }}
        />
      ) : (
        <SortableList
          items={items}
          layout="grid"
          disabled={reorderMutation.isPending}
          onReorder={handleReorder}
          renderItem={({ item, dragHandle, moveButtons }) => {
            const inPreview = previewIds.has(item.id);
            return (
              <Card className={cn('flex h-full flex-col overflow-hidden', !item.is_active && 'opacity-65')}>
                <div className="relative aspect-video bg-muted">
                  <img
                    src={item.image_url}
                    alt={item.alt_text || 'Foto galeri'}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute left-2 top-2 flex flex-wrap gap-1.5">
                    {inPreview && (
                      <Badge variant="default" className="shadow-xs">
                        Tampil di preview
                      </Badge>
                    )}
                    <Badge variant="secondary" className="gap-1 bg-white/90 text-foreground shadow-xs">
                      {item.time_of_day === 'night' ? (
                        <>
                          <Moon className="h-3 w-3" /> Malam
                        </>
                      ) : (
                        <>
                          <Sun className="h-3 w-3" /> Siang
                        </>
                      )}
                    </Badge>
                  </div>
                </div>

                <CardContent className="flex flex-1 flex-col justify-between gap-3 p-4">
                  <div>
                    <div className="font-semibold text-sm text-foreground line-clamp-1">
                      {item.alt_text || 'Tanpa judul'}
                    </div>
                    {item.caption && (
                      <p className="mt-0.5 text-xs text-muted-foreground line-clamp-2">
                        {item.caption}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
                    <div className="flex items-center gap-1">
                      {dragHandle}
                      {moveButtons}
                    </div>

                    <div className="flex items-center gap-2">
                      <Switch
                        checked={Boolean(item.is_active)}
                        onCheckedChange={() => handleToggleActive(item)}
                        aria-label={`Aktifkan foto ${item.alt_text || item.id}`}
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => {
                          setEditingItem(item);
                          setDialogOpen(true);
                        }}
                        aria-label="Ubah foto"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 text-destructive hover:text-destructive"
                        onClick={() => setDeletingItem(item)}
                        aria-label="Hapus foto"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          }}
        />
      )}

      <Dialog
        open={dialogOpen}
        onOpenChange={(next) => {
          setDialogOpen(next);
          if (!next) setEditingItem(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingItem ? 'Ubah Foto Galeri' : 'Tambah Foto Galeri'}</DialogTitle>
            <DialogDescription>
              Atur gambar, keterangan, waktu suasana, dan status aktif.
            </DialogDescription>
          </DialogHeader>
          {dialogOpen && (
            <GalleryFormInner
              key={editingItem?.id || 'create'}
              editingItem={editingItem}
              onCancel={() => setDialogOpen(false)}
              onSave={handleSave}
              saving={saving}
            />
          )}
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deletingItem)}
        onOpenChange={(next) => {
          if (!next) setDeletingItem(null);
        }}
        title="Hapus foto galeri?"
        description={`Foto "${deletingItem?.alt_text || 'ini'}" akan dihapus dari galeri dan penyimpanan (jika diunggah ke bucket).`}
        loading={deleting}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
