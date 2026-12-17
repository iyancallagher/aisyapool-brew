import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Clock,
  Image,
  LayoutTemplate,
  MapPin,
  MessageSquareQuote,
  Phone,
  Settings,
  Sparkles,
  UtensilsCrossed,
  Waves,
} from 'lucide-react';
import PageHeader from '../layout/PageHeader';
import { useDashboardStats } from '../hooks/useDashboardStats';
import { errorMessage } from '../lib/errorMessage';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Skeleton } from '../components/ui/skeleton';

export default function DashboardPage() {
  const { data, isLoading, isError, error } = useDashboardStats();
  const c = data?.counts;

  const cards = [
    {
      title: 'Menu Katalog',
      value: c?.menusTotal ?? 0,
      meta: c ? `${c.menusBestSeller} Best Seller · ${c.menusUnavailable} Kosong` : '',
      to: '/admin/menu',
      icon: UtensilsCrossed,
    },
    {
      title: 'Profil & Hero',
      value: c?.settingsCount ?? 0,
      meta: 'Pengaturan profil venue & hero',
      to: '/admin/profil',
      icon: Settings,
    },
    {
      title: 'Kontak WhatsApp',
      value: c?.whatsappCount ?? 0,
      meta: 'Tombol kontak CS, katering & acara',
      to: '/admin/kontak',
      icon: Phone,
    },
    {
      title: 'Jam Operasional',
      value: c?.hoursCount ?? 0,
      meta: 'Jadwal harian (target 14 baris: 7 café + 7 kolam)',
      to: '/admin/kontak',
      icon: Clock,
    },
    {
      title: 'Header Section',
      value: c?.sectionsTotal ?? 0,
      meta: c ? `${c.sectionsInactive} section dinonaktifkan` : '',
      to: '/admin/section',
      icon: LayoutTemplate,
    },
    {
      title: 'Galeri Foto',
      value: c?.galleryTotal ?? 0,
      meta: c ? `${c.galleryActive} foto aktif` : '',
      to: '/admin/galeri',
      icon: Image,
    },
    {
      title: 'Testimoni',
      value: c?.testimonialsTotal ?? 0,
      meta: 'Ulasan pengunjung di website',
      to: '/admin/testimoni',
      icon: MessageSquareQuote,
    },
    {
      title: 'Info Kolam',
      value:
        (c?.poolTicketsCount ?? 0) +
        (c?.poolDepthsCount ?? 0) +
        (c?.poolRulesCount ?? 0) +
        (c?.poolFacilitiesCount ?? 0),
      meta: c
        ? `${c.poolTicketsCount} tiket · ${c.poolDepthsCount} kedalaman · ${c.poolRulesCount} aturan · ${c.poolFacilitiesCount} fasilitas`
        : '',
      to: '/admin/kolam',
      icon: Waves,
    },
    {
      title: 'Fitur CTA',
      value: c?.ctaFeaturesCount ?? 0,
      meta: 'Sorotan layanan acara & katering',
      to: '/admin/section',
      icon: Sparkles,
    },
  ];

  const warnings = [];
  if (c) {
    if (c.galleryActive === 0) {
      warnings.push({
        text: 'Belum ada foto aktif di galeri.',
        to: '/admin/galeri',
        action: 'Kelola Galeri',
      });
    }
    if (c.testimonialsTotal === 0) {
      warnings.push({
        text: 'Belum ada data testimoni pengunjung.',
        to: '/admin/testimoni',
        action: 'Tambah Testimoni',
      });
    }
    if (c.whatsappCount === 0) {
      warnings.push({
        text: 'Belum ada kontak WhatsApp yang terdaftar.',
        to: '/admin/kontak',
        action: 'Atur Kontak',
      });
    }
    if (c.hoursCount === 0) {
      warnings.push({
        text: 'Jam operasional café dan kolam belum diisi.',
        to: '/admin/kontak',
        action: 'Isi Jam Operasional',
      });
    }
    if (c.sectionsInactive > 0) {
      warnings.push({
        text: `Ada ${c.sectionsInactive} section website yang sedang dinonaktifkan.`,
        to: '/admin/section',
        action: 'Cek Section',
      });
    }
    if (c.menusUnavailable > 0) {
      warnings.push({
        text: `Ada ${c.menusUnavailable} menu yang berstatus kosong/habis.`,
        to: '/admin/menu',
        action: 'Lihat Menu',
      });
    }
  }

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Ringkasan seluruh data menu dan konten website Aisya Pool."
        actions={
          <Link
            to="/admin/kontak"
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-2 text-xs font-medium text-foreground hover:bg-accent"
          >
            <MapPin className="h-3.5 w-3.5" />
            Lokasi & Kontak
          </Link>
        }
      />

      {isError && (
        <div className="mb-6 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
          {errorMessage(error)}
        </div>
      )}

      {/* Peringatan ringan */}
      {!isLoading && warnings.length > 0 && (
        <Card className="mb-6 border-amber-200 bg-amber-50/70">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm text-amber-900">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              Perhatian Konten
            </CardTitle>
            <CardDescription className="text-amber-800/80">
              Beberapa bagian masih kosong atau dinonaktifkan.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {warnings.map((w) => (
              <div
                key={w.text}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white/80 px-3 py-2 text-sm"
              >
                <span className="text-foreground">{w.text}</span>
                <Link
                  to={w.to}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                >
                  {w.action}
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Kartu jumlah data */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading
          ? Array.from({ length: 9 }).map((_, idx) => (
              <Card key={idx}>
                <CardHeader className="pb-2">
                  <Skeleton className="h-4 w-32" />
                </CardHeader>
                <CardContent className="space-y-2">
                  <Skeleton className="h-8 w-16" />
                  <Skeleton className="h-3 w-44" />
                </CardContent>
              </Card>
            ))
          : cards.map((card) => {
              const Icon = card.icon;
              return (
                <Link key={card.title} to={card.to} className="group block">
                  <Card className="h-full transition-colors group-hover:border-ring/60">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-muted-foreground">
                        {card.title}
                      </CardTitle>
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-primary">
                        <Icon className="h-4 w-4" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-baseline justify-between">
                        <span className="text-2xl font-bold text-foreground">{card.value}</span>
                        <Badge variant="secondary" className="gap-1 text-[11px] font-medium">
                          Kelola
                          <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                        </Badge>
                      </div>
                      <p className="mt-2 text-xs text-muted-foreground">{card.meta}</p>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
      </div>
    </div>
  );
}
