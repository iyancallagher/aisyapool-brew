import imageCompression from 'browser-image-compression';
import { supabase } from '../../lib/supabase';

export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
export const ALLOWED_IMAGE_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
];

const MIME_TO_EXT = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
};

export function validateImageFile(file) {
  if (!file) {
    throw new Error('File gambar tidak ditemukan.');
  }
  if (!ALLOWED_IMAGE_MIME_TYPES.includes(file.type)) {
    throw new Error('Format file tidak didukung. Gunakan JPG, PNG, WebP, atau GIF.');
  }
  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    throw new Error('Ukuran file maksimal 5 MB.');
  }
}

/**
 * Validasi tipe & ukuran, lalu kompres ke WebP (lebar maks 1600px, kualitas ~0.8).
 * File GIF dilewati agar animasinya tetap utuh.
 */
export async function prepareImageForUpload(file) {
  validateImageFile(file);

  if (file.type === 'image/gif') {
    return { fileToUpload: file, ext: 'gif' };
  }

  const compressed = await imageCompression(file, {
    maxWidthOrHeight: 1600,
    initialQuality: 0.8,
    fileType: 'image/webp',
    useWebWorker: true,
    maxSizeMB: 4.5,
  });

  if (compressed.size > MAX_IMAGE_SIZE_BYTES) {
    throw new Error('Ukuran gambar setelah kompresi masih melebihi 5 MB.');
  }

  const ext = compressed.type === 'image/webp' ? 'webp' : (MIME_TO_EXT[compressed.type] || 'webp');
  return { fileToUpload: compressed, ext };
}

/**
 * Mengunggah foto ke Supabase Storage bucket `bucket` pada folder tertentu.
 * Mengembalikan `{ image_url, image_path }`.
 */
export async function uploadImage(bucket, file, folder = 'uploads') {
  const { fileToUpload, ext } = await prepareImageForUpload(file);
  const cleanFolder = String(folder).replace(/^\/+|\/+$/g, '');
  const filePath = `${cleanFolder}/${Date.now()}-${crypto.randomUUID()}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from(bucket)
    .upload(filePath, fileToUpload, {
      cacheControl: '3600',
      upsert: false,
      contentType: fileToUpload.type || `image/${ext}`,
    });

  if (uploadError) {
    throw uploadError;
  }

  const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);

  return {
    image_url: data.publicUrl,
    image_path: filePath,
  };
}

/**
 * Menghapus file dari bucket hanya jika `path` terisi.
 * Foto lokal awal (mis. `/hero.webp`) memiliki `image_path` kosong/null sehingga dilewati.
 */
export async function removeImage(bucket, path) {
  if (!path || typeof path !== 'string' || path.startsWith('/')) {
    return;
  }
  const { error } = await supabase.storage.from(bucket).remove([path]);
  if (error) {
    throw error;
  }
}
