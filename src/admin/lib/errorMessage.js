/**
 * Memetakan error dari Supabase (PostgREST, Postgres, Auth, Storage, jaringan)
 * menjadi pesan berbahasa Indonesia yang ramah untuk admin.
 */
export function errorMessage(error) {
  if (!error) return 'Terjadi kesalahan yang tidak diketahui.';

  const code = error.code || error?.cause?.code || '';
  const status = error.status || error.statusCode;
  const rawMessage = String(error.message || error.error_description || '');
  const lower = rawMessage.toLowerCase();

  // PostgreSQL / PostgREST codes
  if (code === '42501' || status === 401 || status === 403 || lower.includes('row-level security') || lower.includes('permission denied')) {
    return 'Anda tidak memiliki izin atau sesi login telah berakhir. Silakan login kembali.';
  }
  if (code === '23514' || lower.includes('check constraint')) {
    return 'Data melanggar aturan validasi database. Periksa kembali isian formulir Anda.';
  }
  if (code === '23505' || lower.includes('duplicate key') || lower.includes('already exists')) {
    return 'Data dengan kunci atau nilai unik tersebut sudah ada.';
  }
  if (code === 'PGRST116' || lower.includes('0 rows') || lower.includes('not found')) {
    return 'Data tidak ditemukan atau sudah dihapus.';
  }

  // Network errors
  if (
    lower.includes('failed to fetch') ||
    lower.includes('networkerror') ||
    lower.includes('network request failed') ||
    lower.includes('load failed')
  ) {
    return 'Koneksi jaringan bermasalah. Periksa koneksi internet Anda lalu coba lagi.';
  }

  // Storage errors
  if (lower.includes('payload too large') || lower.includes('exceeded the maximum allowed size')) {
    return 'Ukuran file terlalu besar. Maksimal 5 MB.';
  }
  if (lower.includes('mime type') || lower.includes('not supported')) {
    return 'Format file tidak didukung. Gunakan JPG, PNG, WebP, atau GIF.';
  }
  if (lower.includes('bucket') || lower.includes('storage')) {
    return 'Gagal memproses file di penyimpanan gambar. Silakan coba lagi.';
  }

  // Auth generic safe messages
  if (lower.includes('invalid login credentials')) {
    return 'Email atau kata sandi salah.';
  }
  if (lower.includes('email not confirmed')) {
    return 'Email belum dikonfirmasi.';
  }
  if (lower.includes('password should be at least') || lower.includes('weak password')) {
    return 'Kata sandi baru terlalu lemah (minimal 6 karakter).';
  }
  if (lower.includes('same_password') || lower.includes('different from the old password')) {
    return 'Kata sandi baru harus berbeda dari kata sandi sebelumnya.';
  }

  return rawMessage || 'Terjadi kesalahan pada server. Silakan coba lagi.';
}
