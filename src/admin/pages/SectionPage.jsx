import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Clock, LayoutTemplate, Pencil, Sparkles } from 'lucide-react';
import PageHeader from '../layout/PageHeader';
import {
  useSiteSections,
  useToggleSiteSection,
  useUpdateSiteSection,
} from '../hooks/useSettings';
import { ctaFeatureSchema, siteSectionSchema } from '../lib/schemas';
import { errorMessage } from '../lib/errorMessage';
import { formatDateTime } from '../lib/utils';
import { CTA_FEATURE_ICON_KEYS, getLucideIcon } from '../../shared/iconMap';
import ListManager from '../components/ListManager';
import IconSelect from '../components/IconSelect';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Switch } from '../components/ui/switch';
import { Badge } from '../components/ui/badge';
import { Skeleton } from '../components/ui/skeleton';
import { Card, CardContent } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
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

const SECTION_META = {
  bestseller: { name: 'Best Seller', order: 1 },
  catalog: { name: 'Katalog Menu', order: 2 },
  gallery: { name: 'Galeri Foto', order: 3 },
  testimonial: { name: 'Testimoni', order: 4 },
  pool: { name: 'Info Kolam', order: 5 },
  location: { name: 'Lokasi & Kontak', order: 6 },
  cta: { name: 'CTA Acara & Katering', order: 7 },
};

function SectionFormInner({ section, onCancel, onSave, saving }) {
  const form = useForm({
    resolver: zodResolver(siteSectionSchema),
    defaultValues: {
      badge_text: section?.badge_text ?? '',
      title: section?.title ?? '',
      subtitle: section?.subtitle ?? '',
      cta_label: section?.cta_label ?? '',
      is_active: section?.is_active ?? true,
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit((vals) => onSave(vals))} className="space-y-4">
        <FormField
          control={form.control}
          name="badge_text"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Teks Badge (Kecil di Atas Judul)</FormLabel>
              <FormControl>
                <Input placeholder="Contoh: Terpopuler" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Judul Section</FormLabel>
              <FormControl>
                <Input placeholder="Judul utama section" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="subtitle"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Subjudul / Deskripsi</FormLabel>
              <FormControl>
                <Textarea rows={2} placeholder="Deskripsi singkat section..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="cta_label"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Label Tombol CTA (Opsional)</FormLabel>
              <FormControl>
                <Input placeholder="Contoh: Lihat Semua" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="is_active"
          render={({ field }) => (
            <FormItem className="flex items-center justify-between rounded-lg border border-border p-3 space-y-0">
              <FormLabel className="cursor-pointer">Tampilkan section di website</FormLabel>
              <FormControl>
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              </FormControl>
            </FormItem>
          )}
        />

        {section?.updated_at && (
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5" />
            Terakhir diperbarui: {formatDateTime(section.updated_at)}
          </div>
        )}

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

export default function SectionPage() {
  const sectionsQuery = useSiteSections();
  const updateSection = useUpdateSiteSection();
  const toggleSection = useToggleSiteSection();
  const [editingSection, setEditingSection] = useState(null);

  const sortedSections = useMemo(() => {
    return [...(sectionsQuery.data ?? [])].sort(
      (a, b) =>
        (SECTION_META[a.section_key]?.order ?? 99) -
        (SECTION_META[b.section_key]?.order ?? 99)
    );
  }, [sectionsQuery.data]);

  const handleToggle = (sec) => {
    toggleSection.mutate(
      { sectionKey: sec.section_key, isActive: !sec.is_active },
      {
        onError: (err) => toast.error(errorMessage(err)),
      }
    );
  };

  const handleSaveSection = async (values) => {
    if (!editingSection) return;
    try {
      await updateSection.mutateAsync({
        sectionKey: editingSection.section_key,
        patch: values,
      });
      toast.success('Header section berhasil diperbarui.');
      setEditingSection(null);
    } catch (err) {
      toast.error(errorMessage(err));
    }
  };

  return (
    <div>
      <PageHeader
        title="Header Section & Fitur CTA"
        description="Ubah teks header dan visibilitas 7 section tetap website, serta kelola daftar sorotan fitur CTA."
      />

      <Tabs defaultValue="sections">
        <TabsList>
          <TabsTrigger value="sections" className="gap-1.5">
            <LayoutTemplate className="h-3.5 w-3.5" />
            Header Section
          </TabsTrigger>
          <TabsTrigger value="cta-features" className="gap-1.5">
            <Sparkles className="h-3.5 w-3.5" />
            Fitur CTA
          </TabsTrigger>
        </TabsList>

        <TabsContent value="sections">
          {sectionsQuery.isError && (
            <div className="mb-4 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
              {errorMessage(sectionsQuery.error)}
            </div>
          )}

          {sectionsQuery.isLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Card key={i}>
                  <CardContent className="p-4">
                    <Skeleton className="h-5 w-48" />
                    <Skeleton className="mt-2 h-4 w-80" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {sortedSections.map((sec) => {
                const label = SECTION_META[sec.section_key]?.name || sec.section_key;
                return (
                  <Card key={sec.section_key} className={!sec.is_active ? 'opacity-70' : ''}>
                    <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold text-foreground">{label}</span>
                          <Badge variant="outline" className="font-mono text-[11px]">
                            {sec.section_key}
                          </Badge>
                          {sec.badge_text && (
                            <Badge variant="secondary">{sec.badge_text}</Badge>
                          )}
                        </div>
                        <div className="text-sm font-medium text-foreground">{sec.title}</div>
                        {sec.subtitle && (
                          <p className="line-clamp-1 text-xs text-muted-foreground">
                            {sec.subtitle}
                          </p>
                        )}
                        <div className="flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground">
                          {sec.cta_label && <span>Tombol: &quot;{sec.cta_label}&quot;</span>}
                          {sec.updated_at && (
                            <span>Diperbarui: {formatDateTime(sec.updated_at)}</span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 sm:justify-end">
                        <div className="flex items-center gap-2 rounded-lg border border-border px-2.5 py-1">
                          <Switch
                            checked={Boolean(sec.is_active)}
                            onCheckedChange={() => handleToggle(sec)}
                            aria-label={`Tampilkan section ${label}`}
                          />
                          <Badge variant={sec.is_active ? 'success' : 'secondary'}>
                            {sec.is_active ? 'Tampil' : 'Disembunyikan'}
                          </Badge>
                        </div>

                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setEditingSection(sec)}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Ubah
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="cta-features">
          <ListManager
            table="cta_features"
            title="Daftar Fitur CTA"
            description="Sorotan layanan katering dan acara pada section CTA."
            addButtonLabel="Tambah Fitur"
            addTitle="Tambah Fitur CTA"
            editTitle="Ubah Fitur CTA"
            emptyIcon={Sparkles}
            emptyTitle="Belum ada fitur CTA"
            emptyDescription="Tambahkan poin keunggulan layanan acara atau katering."
            schema={ctaFeatureSchema}
            getDeleteLabel={(item) => item?.label || 'fitur ini'}
            getDefaultValues={(item) => ({
              label: item?.label ?? '',
              description: item?.description ?? '',
              icon_key: item?.icon_key ?? 'utensils',
              is_active: item?.is_active ?? true,
            })}
            toPayload={(values) => values}
            renderItemSummary={(item) => {
              const Icon = getLucideIcon(item.icon_key);
              return (
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-foreground">{item.label}</div>
                    {item.description && (
                      <div className="text-xs text-muted-foreground">{item.description}</div>
                    )}
                  </div>
                </div>
              );
            }}
            renderFormFields={(form) => (
              <>
                <FormField
                  control={form.control}
                  name="label"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Judul Fitur</FormLabel>
                      <FormControl>
                        <Input placeholder="Contoh: Katering Premium" {...field} />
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
                      <FormLabel>Deskripsi Singkat</FormLabel>
                      <FormControl>
                        <Input placeholder="Menu lengkap & variatif" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="icon_key"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ikon</FormLabel>
                      <FormControl>
                        <IconSelect
                          value={field.value}
                          onValueChange={field.onChange}
                          options={CTA_FEATURE_ICON_KEYS}
                        />
                      </FormControl>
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
              </>
            )}
          />
        </TabsContent>
      </Tabs>

      <Dialog
        open={Boolean(editingSection)}
        onOpenChange={(next) => {
          if (!next) setEditingSection(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Ubah Header: {SECTION_META[editingSection?.section_key]?.name || editingSection?.section_key}
            </DialogTitle>
            <DialogDescription>
              Perbarui teks judul, subjudul, tombol, atau status tampil section ini.
            </DialogDescription>
          </DialogHeader>
          {editingSection && (
            <SectionFormInner
              key={editingSection.section_key}
              section={editingSection}
              onCancel={() => setEditingSection(null)}
              onSave={handleSaveSection}
              saving={updateSection.isPending}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
