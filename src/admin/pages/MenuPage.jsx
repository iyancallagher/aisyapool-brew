import { useMemo, useState } from 'react';
import { flexRender } from '@tanstack/react-table';
import { getCoreRowModel, useLegacyTable } from '@tanstack/react-table/legacy';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import {
  ImageOff,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
  UtensilsCrossed,
} from 'lucide-react';
import PageHeader from '../layout/PageHeader';
import { useCrudResource } from '../hooks/useCrudResource';
import { ALLERGEN_OPTIONS, MENU_CATEGORIES, menuSchema } from '../lib/schemas';
import { removeImage, uploadImage } from '../lib/imageUtils';
import { errorMessage } from '../lib/errorMessage';
import { formatRupiah } from '../lib/utils';
import ConfirmDialog from '../components/ConfirmDialog';
import EmptyState from '../components/EmptyState';
import ImageUploadField from '../components/ImageUploadField';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { Switch } from '../components/ui/switch';
import { Checkbox } from '../components/ui/checkbox';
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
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
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../components/ui/form';

const CATEGORY_LABEL_MAP = Object.fromEntries(
  MENU_CATEGORIES.map((c) => [c.value, c.label])
);

function getMenuDefaultValues(item) {
  return {
    name: item?.name ?? '',
    category: item?.category ?? 'coffee',
    price: item?.price ?? 0,
    desc_short: item?.desc_short ?? '',
    description: item?.description ?? '',
    is_best_seller: item?.is_best_seller ?? false,
    is_available: item?.is_available ?? true,
    allergens: Array.isArray(item?.allergens) ? item.allergens : [],
    image: { file: null, previewUrl: item?.image_url ?? null, removed: false },
  };
}

function MenuFormInner({ editingItem, onCancel, onSave, saving }) {
  const form = useForm({
    resolver: zodResolver(menuSchema),
    defaultValues: getMenuDefaultValues(editingItem),
  });

  const handleSubmit = async (values) => {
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
              <FormLabel>Foto Menu</FormLabel>
              <FormControl>
                <ImageUploadField
                  value={field.value}
                  currentUrl={editingItem?.image_url}
                  onChange={field.onChange}
                  disabled={saving}
                  allowRemove={Boolean(editingItem?.image_url || field.value?.file)}
                  label="Pilih atau seret foto menu ke sini"
                />
              </FormControl>
              <FormDescription>
                Foto dikompresi otomatis ke WebP (maks. 1600px). Anda juga dapat menghapus foto saja.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nama Menu</FormLabel>
                <FormControl>
                  <Input placeholder="Contoh: Kopi Susu Aren" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Kategori</FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih kategori" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {MENU_CATEGORIES.map((c) => (
                      <SelectItem key={c.value} value={c.value}>
                        {c.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="price"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Harga (Rp)</FormLabel>
              <FormControl>
                <Input type="number" min={0} step={500} placeholder="35000" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="desc_short"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Deskripsi Singkat</FormLabel>
              <FormControl>
                <Input
                  placeholder="Tampil pada kartu menu di katalog..."
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Deskripsi Lengkap</FormLabel>
              <FormControl>
                <Textarea
                  rows={3}
                  placeholder="Tampil pada modal detail menu..."
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="allergens"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Alergen</FormLabel>
              <div className="grid grid-cols-2 gap-2.5 rounded-lg border border-border p-3 sm:grid-cols-3">
                {ALLERGEN_OPTIONS.map((opt) => {
                  const checked = Array.isArray(field.value) && field.value.includes(opt.value);
                  return (
                    <label
                      key={opt.value}
                      className="flex cursor-pointer items-center gap-2 text-sm"
                    >
                      <Checkbox
                        checked={checked}
                        onCheckedChange={(next) => {
                          const current = Array.isArray(field.value) ? field.value : [];
                          const updated = next
                            ? [...current, opt.value]
                            : current.filter((v) => v !== opt.value);
                          field.onChange(updated);
                        }}
                      />
                      <span>{opt.label}</span>
                    </label>
                  );
                })}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-3 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="is_best_seller"
            render={({ field }) => (
              <FormItem className="flex items-center justify-between rounded-lg border border-border p-3 space-y-0">
                <div>
                  <FormLabel className="cursor-pointer">Best Seller</FormLabel>
                  <FormDescription>Tampil di bagian Terpopuler.</FormDescription>
                </div>
                <FormControl>
                  <Switch checked={field.value} onCheckedChange={field.onChange} />
                </FormControl>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="is_available"
            render={({ field }) => (
              <FormItem className="flex items-center justify-between rounded-lg border border-border p-3 space-y-0">
                <div>
                  <FormLabel className="cursor-pointer">Tersedia</FormLabel>
                  <FormDescription>Matikan jika stok sedang kosong.</FormDescription>
                </div>
                <FormControl>
                  <Switch checked={field.value} onCheckedChange={field.onChange} />
                </FormControl>
              </FormItem>
            )}
          />
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={onCancel} disabled={saving}>
            Batal
          </Button>
          <Button type="submit" disabled={saving || !form.formState.isDirty}>
            {saving ? 'Menyimpan...' : 'Simpan Menu'}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}

export default function MenuPage() {
  const {
    listQuery,
    createMutation,
    updateMutation,
    toggleFieldMutation,
    deleteMutation,
  } = useCrudResource('menus', { orderBy: 'created_at', ascending: false });

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const items = useMemo(() => listQuery.data ?? [], [listQuery.data]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      const matchName = !q || item.name.toLowerCase().includes(q);
      const matchCat = categoryFilter === 'all' || item.category === categoryFilter;
      const matchStatus =
        statusFilter === 'all' ||
        (statusFilter === 'available' && item.is_available) ||
        (statusFilter === 'unavailable' && !item.is_available);
      return matchName && matchCat && matchStatus;
    });
  }, [items, search, categoryFilter, statusFilter]);

  const handleToggleAvailable = (item) => {
    toggleFieldMutation.mutate(
      { id: item.id, field: 'is_available', value: !item.is_available },
      {
        onError: (err) => toast.error(errorMessage(err)),
      }
    );
  };

  const columns = useMemo(
    () => [
      {
        id: 'photo',
        header: 'Foto',
        cell: ({ row }) => {
          const item = row.original;
          return item.image_url ? (
            <img
              src={item.image_url}
              alt={item.name}
              className="h-12 w-12 rounded-lg border border-border object-cover"
            />
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-muted text-muted-foreground">
              <ImageOff className="h-4 w-4" />
            </div>
          );
        },
      },
      {
        accessorKey: 'name',
        header: 'Menu',
        cell: ({ row }) => {
          const item = row.original;
          return (
            <div className="min-w-[180px] space-y-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-semibold text-foreground">{item.name}</span>
                {item.is_best_seller && (
                  <Badge variant="warning" className="gap-1">
                    <Sparkles className="h-3 w-3" />
                    Best Seller
                  </Badge>
                )}
              </div>
              <div className="text-xs text-muted-foreground">
                {CATEGORY_LABEL_MAP[item.category] || item.category}
              </div>
            </div>
          );
        },
      },
      {
        accessorKey: 'price',
        header: 'Harga',
        cell: ({ row }) => (
          <span className="whitespace-nowrap font-semibold text-foreground">
            {formatRupiah(row.original.price)}
          </span>
        ),
      },
      {
        accessorKey: 'is_available',
        header: 'Ketersediaan',
        cell: ({ row }) => {
          const item = row.original;
          return (
            <div className="flex items-center gap-2">
              <Switch
                checked={Boolean(item.is_available)}
                onCheckedChange={() => handleToggleAvailable(item)}
                aria-label={`Ubah status ketersediaan ${item.name}`}
              />
              <Badge variant={item.is_available ? 'success' : 'secondary'}>
                {item.is_available ? 'Tersedia' : 'Kosong'}
              </Badge>
            </div>
          );
        },
      },
      {
        id: 'actions',
        header: () => <span className="block text-right">Aksi</span>,
        cell: ({ row }) => {
          const item = row.original;
          return (
            <div className="flex justify-end gap-1">
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={() => {
                  setEditingItem(item);
                  setDialogOpen(true);
                }}
                aria-label={`Ubah ${item.name}`}
              >
                <Pencil className="h-3.5 w-3.5" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="h-8 w-8 text-destructive hover:text-destructive"
                onClick={() => setDeletingItem(item)}
                aria-label={`Hapus ${item.name}`}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          );
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const table = useLegacyTable({
    data: filteredItems,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const handleSave = async (values, currentItem) => {
    setSaving(true);
    try {
      const oldImagePath = currentItem?.image_path || null;
      let uploaded = null;

      if (values.image?.file) {
        // 1. Upload foto baru dulu
        uploaded = await uploadImage('menu-images', values.image.file, 'menus');
      }

      const payload = {
        name: values.name,
        category: values.category,
        price: Number(values.price),
        desc_short: values.desc_short,
        description: values.description,
        is_best_seller: values.is_best_seller,
        is_available: values.is_available,
        allergens: values.allergens,
      };

      if (uploaded) {
        payload.image_url = uploaded.image_url;
        payload.image_path = uploaded.image_path;
      } else if (values.image?.removed) {
        payload.image_url = null;
        payload.image_path = null;
      }

      // 2. Simpan ke database
      if (currentItem) {
        await updateMutation.mutateAsync({ id: currentItem.id, payload });
      } else {
        await createMutation.mutateAsync(payload);
      }

      // 3. Hapus foto lama jika diganti atau dihapus
      if ((uploaded || values.image?.removed) && oldImagePath) {
        try {
          await removeImage('menu-images', oldImagePath);
        } catch {
          toast.warning('Data menu tersimpan, tetapi file foto lama gagal dihapus dari storage.');
        }
      }

      toast.success(currentItem ? 'Menu berhasil diperbarui.' : 'Menu baru berhasil ditambahkan.');
      setDialogOpen(false);
      setEditingItem(null);
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingItem) return;
    setDeleting(true);
    try {
      const oldPath = deletingItem.image_path;
      // 1. Hapus baris database dulu
      await deleteMutation.mutateAsync(deletingItem.id);

      // 2. Hapus file di storage jika image_path ada
      if (oldPath) {
        try {
          await removeImage('menu-images', oldPath);
        } catch {
          toast.warning('Menu dihapus, tetapi file fotonya gagal dihapus dari storage.');
        }
      }

      toast.success('Menu berhasil dihapus.');
      setDeletingItem(null);
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Kelola Menu"
        description="Tambah, ubah, hapus, dan atur ketersediaan menu makanan dan minuman."
        actions={
          <Button
            type="button"
            onClick={() => {
              setEditingItem(null);
              setDialogOpen(true);
            }}
          >
            <Plus className="h-4 w-4" />
            Tambah Menu
          </Button>
        }
      />

      {/* Filter Bar */}
      <Card className="mb-5">
        <CardContent className="grid gap-3 p-4 sm:grid-cols-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama menu..."
              className="pl-9"
            />
          </div>

          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Semua kategori" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Kategori</SelectItem>
              {MENU_CATEGORIES.map((c) => (
                <SelectItem key={c.value} value={c.value}>
                  {c.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Semua status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Status</SelectItem>
              <SelectItem value="available">Tersedia</SelectItem>
              <SelectItem value="unavailable">Kosong / Habis</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {listQuery.isError && (
        <div className="mb-4 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
          {errorMessage(listQuery.error)}
        </div>
      )}

      {listQuery.isLoading ? (
        <Card>
          <CardContent className="space-y-3 p-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-12 w-12 rounded-lg" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-40" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                </div>
                <Skeleton className="h-8 w-24" />
              </div>
            ))}
          </CardContent>
        </Card>
      ) : filteredItems.length === 0 ? (
        <EmptyState
          icon={UtensilsCrossed}
          title={items.length === 0 ? 'Belum ada menu' : 'Tidak ada menu yang cocok'}
          description={
            items.length === 0
              ? 'Tambahkan menu pertama Anda untuk mulai mengisi katalog.'
              : 'Coba ubah kata kunci pencarian atau filter kategori/status.'
          }
          actionLabel={items.length === 0 ? 'Tambah Menu' : undefined}
          onAction={
            items.length === 0
              ? () => {
                  setEditingItem(null);
                  setDialogOpen(true);
                }
              : undefined
          }
        />
      ) : (
        <Card>
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      <Dialog
        open={dialogOpen}
        onOpenChange={(next) => {
          setDialogOpen(next);
          if (!next) setEditingItem(null);
        }}
      >
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingItem ? 'Ubah Menu' : 'Tambah Menu Baru'}</DialogTitle>
            <DialogDescription>
              Isi detail menu sesuai kolom yang tampil pada katalog website.
            </DialogDescription>
          </DialogHeader>
          {dialogOpen && (
            <MenuFormInner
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
        title="Hapus menu ini?"
        description={`Menu "${deletingItem?.name}" beserta foto yang diunggah (jika ada) akan dihapus permanen.`}
        loading={deleting}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
