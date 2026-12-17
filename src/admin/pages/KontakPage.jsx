import { useMemo } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Clock, MapPin, Phone, Sparkles } from 'lucide-react';
import PageHeader from '../layout/PageHeader';
import {
  useOperationalHours,
  useSiteSettings,
  useUpdateSiteSettings,
  useUpsertOperationalHours,
} from '../hooks/useSettings';
import {
  locationSettingsSchema,
  operationalHoursFormSchema,
  whatsappContactSchema,
} from '../lib/schemas';
import { errorMessage } from '../lib/errorMessage';
import { formatDateTime, normalizePhone } from '../lib/utils';
import { WHATSAPP_ICON_KEYS, getLucideIcon } from '../../shared/iconMap';
import ListManager from '../components/ListManager';
import IconSelect from '../components/IconSelect';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Switch } from '../components/ui/switch';
import { Badge } from '../components/ui/badge';
import { Skeleton } from '../components/ui/skeleton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../components/ui/form';

const DAY_NAMES = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const DISPLAY_DAY_ORDER = [1, 2, 3, 4, 5, 6, 0]; // Senin .. Minggu

function toHHMM(timeStr, fallback = '08:00') {
  if (!timeStr) return fallback;
  const match = String(timeStr).match(/^(\d{2}:\d{2})/);
  return match ? match[1] : fallback;
}

function buildStandardHoursRows() {
  const rows = [];
  for (const area of ['cafe', 'pool']) {
    for (const day of DISPLAY_DAY_ORDER) {
      const isWeekend = day === 0 || day === 6;
      rows.push({
        area,
        day_of_week: day,
        open_time: isWeekend ? '07:00' : '08:00',
        close_time:
          area === 'cafe'
            ? isWeekend
              ? '23:00'
              : '22:00'
            : isWeekend
              ? '19:00'
              : '18:00',
        is_closed: false,
      });
    }
  }
  return rows;
}

function buildInitialHoursRows(dbRows) {
  const map = new Map(
    (dbRows || []).map((r) => [`${r.area}:${r.day_of_week}`, r])
  );
  const rows = [];
  for (const area of ['cafe', 'pool']) {
    for (const day of DISPLAY_DAY_ORDER) {
      const found = map.get(`${area}:${day}`);
      if (found) {
        rows.push({
          area,
          day_of_week: day,
          open_time: found.is_closed ? '08:00' : toHHMM(found.open_time, '08:00'),
          close_time: found.is_closed
            ? area === 'cafe'
              ? '22:00'
              : '18:00'
            : toHHMM(found.close_time, area === 'cafe' ? '22:00' : '18:00'),
          is_closed: Boolean(found.is_closed),
        });
      } else {
        rows.push({
          area,
          day_of_week: day,
          open_time: '08:00',
          close_time: area === 'cafe' ? '22:00' : '18:00',
          is_closed: false,
        });
      }
    }
  }
  return rows;
}

function LocationSocialForm({ settings }) {
  const updateSettings = useUpdateSiteSettings();

  const form = useForm({
    resolver: zodResolver(locationSettingsSchema),
    defaultValues: {
      address: settings?.address ?? '',
      latitude: settings?.latitude ?? 0,
      longitude: settings?.longitude ?? 0,
      google_maps_url: settings?.google_maps_url ?? '',
      instagram_url: settings?.instagram_url ?? '',
      tiktok_url: settings?.tiktok_url ?? '',
      facebook_url: settings?.facebook_url ?? '',
    },
  });

  const onSubmit = async (values) => {
    try {
      // Hanya mengirim field milik halaman Lokasi & Sosmed
      const updated = await updateSettings.mutateAsync({
        address: values.address,
        latitude: Number(values.latitude),
        longitude: Number(values.longitude),
        google_maps_url: values.google_maps_url,
        instagram_url: values.instagram_url,
        tiktok_url: values.tiktok_url,
        facebook_url: values.facebook_url,
      });
      form.reset({
        address: updated.address ?? '',
        latitude: updated.latitude ?? 0,
        longitude: updated.longitude ?? 0,
        google_maps_url: updated.google_maps_url ?? '',
        instagram_url: updated.instagram_url ?? '',
        tiktok_url: updated.tiktok_url ?? '',
        facebook_url: updated.facebook_url ?? '',
      });
      toast.success('Lokasi & media sosial berhasil disimpan.');
    } catch (err) {
      toast.error(errorMessage(err));
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Card>
          <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Alamat & Peta Google Maps</CardTitle>
              <CardDescription>
                Digunakan pada embed peta dan tombol petunjuk arah.
              </CardDescription>
            </div>
            {settings?.updated_at && (
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5" />
                Diperbarui: {formatDateTime(settings.updated_at)}
              </span>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Alamat Lengkap</FormLabel>
                  <FormControl>
                    <Textarea rows={2} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="latitude"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Latitude (-90 s.d. 90)</FormLabel>
                    <FormControl>
                      <Input type="number" step="any" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="longitude"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Longitude (-180 s.d. 180)</FormLabel>
                    <FormControl>
                      <Input type="number" step="any" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="google_maps_url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>URL Google Maps</FormLabel>
                  <FormControl>
                    <Input placeholder="https://maps.app.goo.gl/..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Media Sosial</CardTitle>
            <CardDescription>
              Kosongkan jika belum ada akun, atau isi URL lengkap diawali http(s)://.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-3">
            <FormField
              control={form.control}
              name="instagram_url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Instagram</FormLabel>
                  <FormControl>
                    <Input placeholder="https://instagram.com/..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="tiktok_url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>TikTok</FormLabel>
                  <FormControl>
                    <Input placeholder="https://tiktok.com/@..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="facebook_url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Facebook</FormLabel>
                  <FormControl>
                    <Input placeholder="https://facebook.com/..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={updateSettings.isPending || !form.formState.isDirty}
            onClick={() => form.reset()}
          >
            Reset
          </Button>
          <Button
            type="submit"
            disabled={updateSettings.isPending || !form.formState.isDirty}
          >
            {updateSettings.isPending ? 'Menyimpan...' : 'Simpan Lokasi & Sosmed'}
          </Button>
        </div>
      </form>
    </Form>
  );
}

function OperationalHoursForm({ dbRows }) {
  const upsertHours = useUpsertOperationalHours();

  const latestUpdatedAt = useMemo(() => {
    if (!dbRows?.length) return null;
    return dbRows.reduce((latest, row) => {
      if (!row.updated_at) return latest;
      return !latest || new Date(row.updated_at) > new Date(latest)
        ? row.updated_at
        : latest;
    }, null);
  }, [dbRows]);

  const form = useForm({
    resolver: zodResolver(operationalHoursFormSchema),
    defaultValues: {
      rows: buildInitialHoursRows(dbRows),
    },
  });

  const { fields } = useFieldArray({
    control: form.control,
    name: 'rows',
  });

  const watchedRows = form.watch('rows');

  const handleFillStandard = () => {
    const standard = buildStandardHoursRows();
    form.setValue('rows', standard, { shouldDirty: true, shouldValidate: true });
    toast.info('Jam standar diisi ke formulir. Periksa kembali lalu klik Simpan.');
  };

  const onSubmit = async (values) => {
    try {
      const payload = values.rows.map((r) => ({
        area: r.area,
        day_of_week: r.day_of_week,
        open_time: r.is_closed ? null : r.open_time,
        close_time: r.is_closed ? null : r.close_time,
        is_closed: r.is_closed,
      }));
      const saved = await upsertHours.mutateAsync(payload);
      form.reset({ rows: buildInitialHoursRows(saved) });
      toast.success('Jam operasional berhasil disimpan.');
    } catch (err) {
      toast.error(errorMessage(err));
    }
  };

  const renderAreaCard = (areaKey, areaLabel) => {
    const indices = fields
      .map((f, idx) => ({ f, idx }))
      .filter(({ f }) => f.area === areaKey);

    return (
      <Card key={areaKey}>
        <CardHeader>
          <CardTitle>{areaLabel}</CardTitle>
          <CardDescription>
            Jam tutup harus lebih besar dari jam buka (tidak mendukung lewat tengah malam).
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {indices.map(({ f, idx }) => {
            const row = watchedRows?.[idx];
            const isClosed = Boolean(row?.is_closed);
            return (
              <div
                key={f.id}
                className="flex flex-col gap-3 rounded-lg border border-border p-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-[90px] text-sm font-semibold text-foreground">
                  {DAY_NAMES[f.day_of_week]}
                </div>

                <div className="flex flex-1 flex-wrap items-center gap-3">
                  <FormField
                    control={form.control}
                    name={`rows.${idx}.open_time`}
                    render={({ field }) => (
                      <FormItem className="space-y-1">
                        <FormLabel className="text-xs text-muted-foreground">Buka</FormLabel>
                        <FormControl>
                          <Input
                            type="time"
                            disabled={isClosed}
                            className="w-32"
                            value={field.value ?? '08:00'}
                            onChange={field.onChange}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name={`rows.${idx}.close_time`}
                    render={({ field }) => (
                      <FormItem className="space-y-1">
                        <FormLabel className="text-xs text-muted-foreground">Tutup</FormLabel>
                        <FormControl>
                          <Input
                            type="time"
                            disabled={isClosed}
                            className="w-32"
                            value={field.value ?? '22:00'}
                            onChange={field.onChange}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name={`rows.${idx}.is_closed`}
                    render={({ field }) => (
                      <FormItem className="flex items-center gap-2 space-y-0 pt-5">
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            aria-label={`Tutup ${areaLabel} hari ${DAY_NAMES[f.day_of_week]}`}
                          />
                        </FormControl>
                        <FormLabel className="cursor-pointer text-xs">
                          {field.value ? 'Libur / Tutup' : 'Buka'}
                        </FormLabel>
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    );
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            {dbRows?.length === 0 ? (
              <Badge variant="warning">
                Tabel jam operasional masih kosong — klik &quot;Isi jam standar&quot; untuk memulai.
              </Badge>
            ) : (
              latestUpdatedAt && (
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" />
                  Diperbarui: {formatDateTime(latestUpdatedAt)}
                </span>
              )
            )}
          </div>

          <Button type="button" variant="outline" size="sm" onClick={handleFillStandard}>
            <Sparkles className="h-4 w-4" />
            Isi jam standar
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {renderAreaCard('cafe', 'Jam Operasional Café')}
          {renderAreaCard('pool', 'Jam Operasional Kolam Renang')}
        </div>

        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={upsertHours.isPending || !form.formState.isDirty}
            onClick={() => form.reset()}
          >
            Reset
          </Button>
          <Button
            type="submit"
            disabled={upsertHours.isPending || (!form.formState.isDirty && dbRows?.length > 0)}
          >
            {upsertHours.isPending ? 'Menyimpan...' : 'Simpan Jam Operasional'}
          </Button>
        </div>
      </form>
    </Form>
  );
}

export default function KontakPage() {
  const settingsQuery = useSiteSettings();
  const hoursQuery = useOperationalHours();

  return (
    <div>
      <PageHeader
        title="Lokasi, Sosmed & Kontak"
        description="Atur alamat, koordinat Google Maps, tautan media sosial, tombol WhatsApp, dan jam operasional."
      />

      <Tabs defaultValue="lokasi">
        <TabsList>
          <TabsTrigger value="lokasi" className="gap-1.5">
            <MapPin className="h-3.5 w-3.5" />
            Lokasi & Sosmed
          </TabsTrigger>
          <TabsTrigger value="whatsapp" className="gap-1.5">
            <Phone className="h-3.5 w-3.5" />
            Kontak WhatsApp
          </TabsTrigger>
          <TabsTrigger value="jam" className="gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            Jam Operasional
          </TabsTrigger>
        </TabsList>

        <TabsContent value="lokasi">
          {settingsQuery.isError && (
            <div className="mb-4 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
              {errorMessage(settingsQuery.error)}
            </div>
          )}
          {settingsQuery.isLoading ? (
            <Card>
              <CardContent className="space-y-4 p-6">
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-10 w-full" />
              </CardContent>
            </Card>
          ) : (
            <LocationSocialForm
              key={settingsQuery.data?.updated_at || 'location'}
              settings={settingsQuery.data}
            />
          )}
        </TabsContent>

        <TabsContent value="whatsapp">
          <ListManager
            table="whatsapp_contacts"
            title="Daftar Kontak WhatsApp"
            description="Digunakan pada tombol melayang CS, section Lokasi & Kontak, dan CTASection."
            addButtonLabel="Tambah Kontak WA"
            addTitle="Tambah Kontak WhatsApp"
            editTitle="Ubah Kontak WhatsApp"
            emptyIcon={Phone}
            emptyTitle="Belum ada kontak WhatsApp"
            emptyDescription="Tambahkan minimal kontak CS (kode: cs) agar tombol WhatsApp di website berfungsi."
            schema={whatsappContactSchema}
            getDeleteLabel={(item) => item?.label || 'kontak ini'}
            getDefaultValues={(item) => ({
              contact_key: item?.contact_key ?? '',
              label: item?.label ?? '',
              phone_number: item?.phone_number ?? '',
              default_message: item?.default_message ?? '',
              icon_key: item?.icon_key ?? 'message-circle',
              is_active: item?.is_active ?? true,
            })}
            toPayload={(values) => ({
              contact_key: values.contact_key,
              label: values.label,
              phone_number: normalizePhone(values.phone_number),
              default_message: values.default_message,
              icon_key: values.icon_key,
              is_active: values.is_active,
            })}
            renderItemSummary={(item) => {
              const Icon = getLucideIcon(item.icon_key);
              return (
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-foreground">{item.label}</span>
                      <Badge variant="outline" className="font-mono text-[11px]">
                        {item.contact_key}
                      </Badge>
                    </div>
                    <div className="text-xs font-medium text-muted-foreground">
                      +{item.phone_number}
                    </div>
                    {item.default_message && (
                      <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">
                        {item.default_message}
                      </p>
                    )}
                  </div>
                </div>
              );
            }}
            renderFormFields={(form, editingItem) => (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="contact_key"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Kode Kontak (Unik)</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="cs, catering, atau event"
                            disabled={Boolean(editingItem)}
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Gunakan <code>cs</code> untuk tombol WhatsApp melayang.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="label"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Label Tombol</FormLabel>
                        <FormControl>
                          <Input placeholder="Customer Service" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="phone_number"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nomor WhatsApp</FormLabel>
                        <FormControl>
                          <Input placeholder="081234567890 atau 6281234567890" {...field} />
                        </FormControl>
                        <FormDescription>
                          Awalan 0 otomatis diubah ke 62 saat disimpan.
                        </FormDescription>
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
                            options={WHATSAPP_ICON_KEYS}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="default_message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Pesan Pembuka Default</FormLabel>
                      <FormControl>
                        <Textarea
                          rows={2}
                          placeholder="Halo! Saya ingin bertanya tentang..."
                          {...field}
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

        <TabsContent value="jam">
          {hoursQuery.isError && (
            <div className="mb-4 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
              {errorMessage(hoursQuery.error)}
            </div>
          )}
          {hoursQuery.isLoading ? (
            <Card>
              <CardContent className="space-y-3 p-6">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </CardContent>
            </Card>
          ) : (
            <OperationalHoursForm
              key={(hoursQuery.data || []).map((r) => r.updated_at).join('|') || 'empty'}
              dbRows={hoursQuery.data ?? []}
            />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
