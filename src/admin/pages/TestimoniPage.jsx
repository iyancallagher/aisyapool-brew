import { MessageSquareQuote, Star } from 'lucide-react';
import PageHeader from '../layout/PageHeader';
import ListManager from '../components/ListManager';
import { testimonialSchema } from '../lib/schemas';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Switch } from '../components/ui/switch';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../components/ui/form';

const EMOJI_AVATARS = ['😊', '👩', '👨', '👩‍💼', '👨‍💼', '🧑‍🎓', '☕', '🏊'];

export default function TestimoniPage() {
  return (
    <div>
      <PageHeader
        title="Testimoni Pengunjung"
        description="Kelola ulasan pengunjung yang ditampilkan pada carousel Kata Mereka."
      />

      <ListManager
        table="testimonials"
        addButtonLabel="Tambah Testimoni"
        addTitle="Tambah Testimoni"
        editTitle="Ubah Testimoni"
        emptyIcon={MessageSquareQuote}
        emptyTitle="Belum ada testimoni"
        emptyDescription="Tambahkan ulasan terbaik dari pengunjung Aisya Pool."
        schema={testimonialSchema}
        getDeleteLabel={(item) => item?.author_name || 'testimoni ini'}
        getDefaultValues={(item) => ({
          author_name: item?.author_name ?? '',
          avatar: item?.avatar ?? '😊',
          rating: item?.rating ?? 5,
          quote: item?.quote ?? '',
          display_date: item?.display_date ?? '',
          tag: item?.tag ?? '',
          is_active: item?.is_active ?? true,
        })}
        toPayload={(values) => ({
          author_name: values.author_name,
          avatar: values.avatar,
          rating: Number(values.rating),
          quote: values.quote,
          display_date: values.display_date,
          tag: values.tag,
          is_active: values.is_active,
        })}
        renderItemSummary={(item) => (
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-lg">
              {item.avatar}
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-foreground">{item.author_name}</span>
                <span className="inline-flex items-center gap-0.5 text-amber-500">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5"
                      fill={i < item.rating ? 'currentColor' : 'none'}
                    />
                  ))}
                </span>
                {item.tag && <Badge variant="outline">{item.tag}</Badge>}
              </div>
              <p className="text-sm text-foreground/90 italic line-clamp-2">
                &quot;{item.quote}&quot;
              </p>
              {item.display_date && (
                <div className="text-xs text-muted-foreground">{item.display_date}</div>
              )}
            </div>
          </div>
        )}
        renderFormFields={(form) => (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="author_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nama Pengunjung</FormLabel>
                    <FormControl>
                      <Input placeholder="Contoh: Sari Rahayu" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="display_date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tanggal Tampilan</FormLabel>
                    <FormControl>
                      <Input placeholder="Contoh: Agustus 2026" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="avatar"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Avatar (Emoji)</FormLabel>
                    <div className="space-y-2">
                      <FormControl>
                        <Input placeholder="😊" {...field} />
                      </FormControl>
                      <div className="flex flex-wrap gap-1">
                        {EMOJI_AVATARS.map((emoji) => (
                          <Button
                            key={emoji}
                            type="button"
                            variant={field.value === emoji ? 'default' : 'outline'}
                            size="sm"
                            className="h-7 px-2 text-base"
                            onClick={() => field.onChange(emoji)}
                          >
                            {emoji}
                          </Button>
                        ))}
                      </div>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="rating"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Rating (1–5)</FormLabel>
                    <div className="flex items-center gap-1 pt-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => field.onChange(star)}
                          className="rounded-md p-1 text-amber-500 hover:bg-muted cursor-pointer"
                          aria-label={`Beri rating ${star} bintang`}
                        >
                          <Star
                            className="h-6 w-6"
                            fill={star <= Number(field.value) ? 'currentColor' : 'none'}
                          />
                        </button>
                      ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="tag"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tag Kategori (Opsional)</FormLabel>
                  <FormControl>
                    <Input placeholder="Contoh: Café & Kolam" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="quote"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Kutipan Ulasan</FormLabel>
                  <FormControl>
                    <Textarea rows={3} placeholder="Tulis ulasan pengunjung..." {...field} />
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
    </div>
  );
}
