import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Clock } from 'lucide-react';
import PageHeader from '../layout/PageHeader';
import { useSiteSettings, useUpdateSiteSettings } from '../hooks/useSettings';
import { profileSettingsSchema } from '../lib/schemas';
import { removeImage, uploadImage } from '../lib/imageUtils';
import { errorMessage } from '../lib/errorMessage';
import { formatDateTime } from '../lib/utils';
import ImageUploadField from '../components/ImageUploadField';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Skeleton } from '../components/ui/skeleton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../components/ui/form';

function ProfilForm({ settings, onSaved }) {
  const updateSettings = useUpdateSiteSettings();
  const [saving, setSaving] = useState(false);

  const form = useForm({
    resolver: zodResolver(profileSettingsSchema),
    defaultValues: {
      venue_name: settings?.venue_name ?? '',
      tagline: settings?.tagline ?? '',
      hero_description: settings?.hero_description ?? '',
      hero_image_alt: settings?.hero_image_alt ?? '',
      footer_description: settings?.footer_description ?? '',
      pool_ticket_note: settings?.pool_ticket_note ?? '',
      hero_image: { file: null, previewUrl: settings?.hero_image_url ?? null, removed: false },
      logo_image: { file: null, previewUrl: settings?.logo_url ?? null, removed: false },
    },
  });

  const onSubmit = async (values) => {
    setSaving(true);
    try {
      const oldHeroPath = settings?.hero_image_path || null;
      const oldLogoPath = settings?.logo_path || null;

      let heroPatch = {};
      if (values.hero_image?.file) {
        const up = await uploadImage('site-images', values.hero_image.file, 'hero');
        heroPatch = { hero_image_url: up.image_url, hero_image_path: up.image_path };
      } else if (values.hero_image?.removed) {
        heroPatch = { hero_image_url: null, hero_image_path: null };
      }

      let logoPatch = {};
      if (values.logo_image?.file) {
        const up = await uploadImage('site-images', values.logo_image.file, 'logo');
        logoPatch = { logo_url: up.image_url, logo_path: up.image_path };
      } else if (values.logo_image?.removed) {
        logoPatch = { logo_url: null, logo_path: null };
      }

      // Hanya mengirim field milik halaman Profil & Hero
      const updated = await updateSettings.mutateAsync({
        venue_name: values.venue_name,
        tagline: values.tagline,
        hero_description: values.hero_description,
        hero_image_alt: values.hero_image_alt,
        footer_description: values.footer_description,
        pool_ticket_note: values.pool_ticket_note,
        ...heroPatch,
        ...logoPatch,
      });

      if ((values.hero_image?.file || values.hero_image?.removed) && oldHeroPath) {
        try {
          await removeImage('site-images', oldHeroPath);
        } catch {
          toast.warning('Profil tersimpan, tetapi foto hero lama gagal dihapus dari storage.');
        }
      }

      if ((values.logo_image?.file || values.logo_image?.removed) && oldLogoPath) {
        try {
          await removeImage('site-images', oldLogoPath);
        } catch {
          toast.warning('Profil tersimpan, tetapi logo lama gagal dihapus dari storage.');
        }
      }

      form.reset({
        venue_name: updated.venue_name ?? '',
        tagline: updated.tagline ?? '',
        hero_description: updated.hero_description ?? '',
        hero_image_alt: updated.hero_image_alt ?? '',
        footer_description: updated.footer_description ?? '',
        pool_ticket_note: updated.pool_ticket_note ?? '',
        hero_image: { file: null, previewUrl: updated.hero_image_url ?? null, removed: false },
        logo_image: { file: null, previewUrl: updated.logo_url ?? null, removed: false },
      });
      toast.success('Profil & Hero berhasil disimpan.');
      onSaved?.(updated);
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Identitas Venue & Logo</CardTitle>
            <CardDescription>
              Tampil pada header atas (TopBar), Hero, dan Footer website.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="venue_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nama Venue</FormLabel>
                    <FormControl>
                      <Input placeholder="Aisya Poolside & brew" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="tagline"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tagline</FormLabel>
                    <FormControl>
                      <Input placeholder="Café & Poolside" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="logo_image"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Logo Website</FormLabel>
                  <FormControl>
                    <ImageUploadField
                      value={field.value}
                      currentUrl={settings?.logo_url}
                      onChange={field.onChange}
                      disabled={saving}
                      aspectClass="aspect-square max-w-[160px]"
                      label="Pilih atau seret logo ke sini"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Bagian Hero</CardTitle>
            <CardDescription>
              Tampilan pembuka paling atas saat pengunjung membuka website.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="hero_description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Deskripsi Hero</FormLabel>
                  <FormControl>
                    <Textarea rows={3} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="hero_image"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Foto Latar Hero</FormLabel>
                  <FormControl>
                    <ImageUploadField
                      value={field.value}
                      currentUrl={settings?.hero_image_url}
                      onChange={field.onChange}
                      disabled={saving}
                      label="Pilih atau seret foto latar hero"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="hero_image_alt"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Teks Alternatif Foto Hero (Alt Text)</FormLabel>
                  <FormControl>
                    <Input placeholder="Suasana Aisya Pool Café & Kolam Renang" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Footer & Catatan Tiket Kolam</CardTitle>
            <CardDescription>
              Teks ringkas di footer dan catatan kaki kartu harga tiket kolam.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="footer_description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Deskripsi Footer</FormLabel>
                  <FormControl>
                    <Textarea rows={2} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="pool_ticket_note"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Catatan Harga Tiket Kolam</FormLabel>
                  <FormControl>
                    <Input placeholder="* Harga sudah termasuk akses kolam seharian." {...field} />
                  </FormControl>
                  <FormDescription>
                    Ditampilkan tepat di bawah daftar harga tiket di section Kolam Renang.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <div className="flex items-center justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            disabled={saving || !form.formState.isDirty}
            onClick={() => form.reset()}
          >
            Reset
          </Button>
          <Button type="submit" disabled={saving || !form.formState.isDirty}>
            {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
          </Button>
        </div>
      </form>
    </Form>
  );
}

export default function ProfilPage() {
  const { data: settings, isLoading, isError, error } = useSiteSettings();

  return (
    <div>
      <PageHeader
        title="Profil & Hero"
        description="Kelola nama venue, tagline, logo, foto latar hero, footer, dan catatan tiket kolam."
        actions={
          settings?.updated_at && (
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              Diperbarui: {formatDateTime(settings.updated_at)}
            </span>
          )
        }
      />

      {isError && (
        <div className="mb-4 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
          {errorMessage(error)}
        </div>
      )}

      {isLoading ? (
        <Card>
          <CardContent className="space-y-4 p-6">
            <Skeleton className="h-9 w-full" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-44 w-full" />
          </CardContent>
        </Card>
      ) : (
        <ProfilForm key={settings?.updated_at || 'settings'} settings={settings} />
      )}
    </div>
  );
}
