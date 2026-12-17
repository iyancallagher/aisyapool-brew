import { Check, Layers, ListChecks, Sparkles, Ticket, X } from 'lucide-react';
import PageHeader from '../layout/PageHeader';
import ListManager from '../components/ListManager';
import IconSelect from '../components/IconSelect';
import {
  poolDepthSchema,
  poolFacilitySchema,
  poolRuleSchema,
  poolTicketSchema,
} from '../lib/schemas';
import { formatRupiah } from '../lib/utils';
import {
  POOL_DEPTH_ICON_KEYS,
  POOL_FACILITY_ICON_KEYS,
  getLucideIcon,
} from '../../shared/iconMap';
import { Input } from '../components/ui/input';
import { Switch } from '../components/ui/switch';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../components/ui/form';

export default function KolamPage() {
  return (
    <div>
      <PageHeader
        title="Info Kolam Renang"
        description="Kelola harga tiket masuk, zona kedalaman, tata tertib, dan fasilitas kolam."
      />

      <Tabs defaultValue="tickets">
        <TabsList>
          <TabsTrigger value="tickets" className="gap-1.5">
            <Ticket className="h-3.5 w-3.5" />
            Tiket
          </TabsTrigger>
          <TabsTrigger value="depths" className="gap-1.5">
            <Layers className="h-3.5 w-3.5" />
            Kedalaman
          </TabsTrigger>
          <TabsTrigger value="rules" className="gap-1.5">
            <ListChecks className="h-3.5 w-3.5" />
            Tata Tertib
          </TabsTrigger>
          <TabsTrigger value="facilities" className="gap-1.5">
            <Sparkles className="h-3.5 w-3.5" />
            Fasilitas
          </TabsTrigger>
        </TabsList>

        {/* 1. Harga Tiket */}
        <TabsContent value="tickets">
          <ListManager
            table="pool_tickets"
            title="Harga Tiket Kolam"
            description="Menampilkan tarif weekday (Senin–Jumat) dan weekend/hari libur."
            addButtonLabel="Tambah Tiket"
            addTitle="Tambah Kategori Tiket"
            editTitle="Ubah Kategori Tiket"
            emptyIcon={Ticket}
            emptyTitle="Belum ada daftar tiket"
            emptyDescription="Tambahkan kategori tiket seperti Dewasa, Anak, atau Lansia."
            schema={poolTicketSchema}
            getDeleteLabel={(item) => item?.ticket_type || 'tiket ini'}
            getDefaultValues={(item) => ({
              ticket_type: item?.ticket_type ?? '',
              weekday_price: item?.weekday_price ?? 0,
              weekend_price: item?.weekend_price ?? 0,
              is_active: item?.is_active ?? true,
            })}
            toPayload={(values) => ({
              ticket_type: values.ticket_type,
              weekday_price: Number(values.weekday_price),
              weekend_price: Number(values.weekend_price),
              is_active: values.is_active,
            })}
            renderItemSummary={(item) => (
              <div className="space-y-1">
                <div className="font-semibold text-foreground">{item.ticket_type}</div>
                <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                  <span>Weekday: <strong className="text-foreground">{formatRupiah(item.weekday_price)}</strong></span>
                  <span>Weekend: <strong className="text-foreground">{formatRupiah(item.weekend_price)}</strong></span>
                </div>
              </div>
            )}
            renderFormFields={(form) => (
              <>
                <FormField
                  control={form.control}
                  name="ticket_type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Jenis Tiket</FormLabel>
                      <FormControl>
                        <Input placeholder="Contoh: Dewasa" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="weekday_price"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Harga Weekday (Rp)</FormLabel>
                        <FormControl>
                          <Input type="number" min={0} step={1000} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="weekend_price"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Harga Weekend (Rp)</FormLabel>
                        <FormControl>
                          <Input type="number" min={0} step={1000} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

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

        {/* 2. Kedalaman Kolam */}
        <TabsContent value="depths">
          <ListManager
            table="pool_depths"
            title="Zona Kedalaman Kolam"
            description="Informasi kedalaman tiap area kolam beserta warna aksen dan ikon."
            addButtonLabel="Tambah Zona"
            addTitle="Tambah Zona Kedalaman"
            editTitle="Ubah Zona Kedalaman"
            emptyIcon={Layers}
            emptyTitle="Belum ada zona kedalaman"
            emptyDescription="Tambahkan zona seperti Kolam Anak, Kolam Umum, atau Area Lompat."
            schema={poolDepthSchema}
            getDeleteLabel={(item) => item?.zone_name || 'zona ini'}
            getDefaultValues={(item) => ({
              zone_name: item?.zone_name ?? '',
              depth_label: item?.depth_label ?? '',
              accent_color: item?.accent_color ?? '#1E7F82',
              icon_key: item?.icon_key ?? 'waves',
              is_active: item?.is_active ?? true,
            })}
            toPayload={(values) => values}
            renderItemSummary={(item) => {
              const Icon = getLucideIcon(item.icon_key);
              return (
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border"
                    style={{
                      backgroundColor: `${item.accent_color}18`,
                      borderColor: `${item.accent_color}55`,
                      color: item.accent_color,
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{item.zone_name}</div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{item.depth_label}</span>
                      <span className="font-mono">{item.accent_color}</span>
                    </div>
                  </div>
                </div>
              );
            }}
            renderFormFields={(form) => (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="zone_name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nama Zona</FormLabel>
                        <FormControl>
                          <Input placeholder="Contoh: Kolam Anak" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="depth_label"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Label Kedalaman</FormLabel>
                        <FormControl>
                          <Input placeholder="Contoh: 0.5 – 0.8m" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="accent_color"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Warna Aksen (#RRGGBB)</FormLabel>
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={/^#[0-9A-Fa-f]{6}$/.test(field.value) ? field.value : '#1E7F82'}
                            onChange={(e) => field.onChange(e.target.value.toUpperCase())}
                            className="h-9 w-12 cursor-pointer rounded-md border border-input bg-background p-1"
                            aria-label="Pilih warna aksen"
                          />
                          <FormControl>
                            <Input placeholder="#1E7F82" className="font-mono" {...field} />
                          </FormControl>
                        </div>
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
                            options={POOL_DEPTH_ICON_KEYS}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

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

        {/* 3. Tata Tertib */}
        <TabsContent value="rules">
          <ListManager
            table="pool_rules"
            title="Tata Tertib Kolam"
            description="Daftar aturan wajib/diizinkan dan larangan di area kolam renang."
            addButtonLabel="Tambah Aturan"
            addTitle="Tambah Tata Tertib"
            editTitle="Ubah Tata Tertib"
            emptyIcon={ListChecks}
            emptyTitle="Belum ada tata tertib"
            emptyDescription="Tambahkan aturan keselamatan dan kenyamanan pengunjung kolam."
            schema={poolRuleSchema}
            getDeleteLabel={(item) => item?.rule_text || 'aturan ini'}
            getDefaultValues={(item) => ({
              rule_text: item?.rule_text ?? '',
              is_allowed: item?.is_allowed ?? true,
              is_active: item?.is_active ?? true,
            })}
            toPayload={(values) => values}
            renderItemSummary={(item) => (
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white ${
                    item.is_allowed ? 'bg-emerald-600' : 'bg-destructive'
                  }`}
                >
                  {item.is_allowed ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                </div>
                <div className="space-y-0.5">
                  <div className="text-sm font-medium text-foreground">{item.rule_text}</div>
                  <Badge variant={item.is_allowed ? 'success' : 'destructive'} className="text-[10px]">
                    {item.is_allowed ? 'Boleh / Wajib' : 'Dilarang'}
                  </Badge>
                </div>
              </div>
            )}
            renderFormFields={(form) => (
              <>
                <FormField
                  control={form.control}
                  name="rule_text"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Teks Aturan</FormLabel>
                      <FormControl>
                        <Input placeholder="Contoh: Wajib mengenakan pakaian renang standar" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="is_allowed"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Jenis Aturan</FormLabel>
                      <Select
                        value={field.value ? 'allowed' : 'forbidden'}
                        onValueChange={(val) => field.onChange(val === 'allowed')}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="allowed">Boleh / Wajib (Ikon Centang Hijau)</SelectItem>
                          <SelectItem value="forbidden">Dilarang (Ikon Silang Merah)</SelectItem>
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
              </>
            )}
          />
        </TabsContent>

        {/* 4. Fasilitas */}
        <TabsContent value="facilities">
          <ListManager
            table="pool_facilities"
            title="Fasilitas Kolam"
            description="Daftar fasilitas gratis maupun penyewaan perlengkapan renang."
            addButtonLabel="Tambah Fasilitas"
            addTitle="Tambah Fasilitas"
            editTitle="Ubah Fasilitas"
            emptyIcon={Sparkles}
            emptyTitle="Belum ada fasilitas"
            emptyDescription="Tambahkan fasilitas seperti shower, loker, pelampung, atau handuk."
            schema={poolFacilitySchema}
            getDeleteLabel={(item) => item?.name || 'fasilitas ini'}
            getDefaultValues={(item) => ({
              name: item?.name ?? '',
              is_free: item ? item.price === null : true,
              price: item?.price ?? '',
              icon_key: item?.icon_key ?? 'waves',
              is_active: item?.is_active ?? true,
            })}
            toPayload={(values) => ({
              name: values.name,
              price: values.is_free ? null : Number(values.price),
              icon_key: values.icon_key,
              is_active: values.is_active,
            })}
            renderItemSummary={(item) => {
              const Icon = getLucideIcon(item.icon_key);
              return (
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{item.name}</div>
                    <div className="text-xs font-medium text-muted-foreground">
                      {item.price === null ? 'Gratis' : `${formatRupiah(item.price)} / hari`}
                    </div>
                  </div>
                </div>
              );
            }}
            renderFormFields={(form) => {
              const isFree = form.watch('is_free');
              return (
                <>
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nama Fasilitas</FormLabel>
                        <FormControl>
                          <Input placeholder="Contoh: Loker Barang" {...field} />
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
                            options={POOL_FACILITY_ICON_KEYS}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="is_free"
                    render={({ field }) => (
                      <FormItem className="flex items-center justify-between rounded-lg border border-border p-3 space-y-0">
                        <div>
                          <FormLabel className="cursor-pointer">Gratis</FormLabel>
                          <FormDescription>
                            Menyimpan harga sebagai null di database.
                          </FormDescription>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={(checked) => {
                              field.onChange(checked);
                              if (checked) {
                                form.setValue('price', '', { shouldDirty: true, shouldValidate: true });
                              }
                            }}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  {!isFree && (
                    <FormField
                      control={form.control}
                      name="price"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Tarif Sewa (Rp / hari)</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              min={0}
                              step={1000}
                              placeholder="10000"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}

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
              );
            }}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
