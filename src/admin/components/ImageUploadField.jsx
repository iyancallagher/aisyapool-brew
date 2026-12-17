import { useEffect, useMemo, useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { ImagePlus, Trash2, UploadCloud } from 'lucide-react';
import { Button } from './ui/button';
import { cn } from '../lib/utils';
import { MAX_IMAGE_SIZE_BYTES, validateImageFile } from '../lib/imageUtils';

/**
 * Field upload foto berbasis react-dropzone yang terintegrasi dengan react-hook-form.
 * Value berbentuk:
 *   `{ file: File | null, previewUrl: string | null, removed: boolean }`
 * atau langsung `File | string | null` (otomatis dinormalisasi).
 */
export default function ImageUploadField({
  value,
  currentUrl,
  onChange,
  disabled = false,
  allowRemove = true,
  label = 'Pilih atau seret foto ke sini',
  helperText = 'JPG, PNG, WebP, atau GIF (maks. 5 MB)',
  aspectClass = 'aspect-video',
}) {
  const [localError, setLocalError] = useState('');

  const selectedFile = value && typeof value === 'object' && 'file' in value ? value.file : value instanceof File ? value : null;
  const isRemoved = Boolean(value && typeof value === 'object' && value.removed);

  const objectUrl = useMemo(
    () => (selectedFile ? URL.createObjectURL(selectedFile) : null),
    [selectedFile]
  );

  useEffect(() => {
    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [objectUrl]);

  const previewSrc = objectUrl || (!isRemoved ? currentUrl : null);

  const onDrop = useCallback(
    (acceptedFiles, fileRejections) => {
      setLocalError('');
      if (fileRejections?.length > 0) {
        const firstErr = fileRejections[0].errors?.[0];
        if (firstErr?.code === 'file-too-large') {
          setLocalError('Ukuran file maksimal 5 MB.');
        } else if (firstErr?.code === 'file-invalid-type') {
          setLocalError('Format file harus JPG, PNG, WebP, atau GIF.');
        } else {
          setLocalError('File tidak valid.');
        }
        return;
      }

      const file = acceptedFiles?.[0];
      if (!file) return;

      try {
        validateImageFile(file);
        onChange({ file, previewUrl: null, removed: false });
      } catch (err) {
        setLocalError(err.message);
      }
    },
    [onChange]
  );

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    disabled,
    multiple: false,
    maxSize: MAX_IMAGE_SIZE_BYTES,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'image/webp': ['.webp'],
      'image/gif': ['.gif'],
    },
    noClick: Boolean(previewSrc),
  });

  const handleRemove = () => {
    setLocalError('');
    onChange({ file: null, previewUrl: null, removed: true });
  };

  return (
    <div className="space-y-2">
      <div
        {...getRootProps()}
        className={cn(
          'relative overflow-hidden rounded-xl border-2 border-dashed border-border bg-muted/30 transition-colors',
          isDragActive && 'border-ring bg-accent',
          !previewSrc && !disabled && 'cursor-pointer hover:border-ring/70 hover:bg-muted/50',
          disabled && 'opacity-60 cursor-not-allowed'
        )}
      >
        <input {...getInputProps()} />

        {previewSrc ? (
          <div className="space-y-2 p-2">
            <div className={cn('relative w-full overflow-hidden rounded-lg bg-muted', aspectClass)}>
              <img
                src={previewSrc}
                alt="Pratinjau foto"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={disabled}
                onClick={open}
              >
                <ImagePlus className="h-4 w-4" />
                Ganti foto
              </Button>
              {allowRemove && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={disabled}
                  onClick={handleRemove}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                  Hapus foto
                </Button>
              )}
              {selectedFile && (
                <span className="text-xs text-muted-foreground truncate max-w-[200px]">
                  {selectedFile.name}
                </span>
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center px-4 py-8 text-center">
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <UploadCloud className="h-5 w-5" />
            </div>
            <p className="text-sm font-medium text-foreground">{label}</p>
            <p className="mt-1 text-xs text-muted-foreground">{helperText}</p>
          </div>
        )}
      </div>

      {localError && <p className="text-xs font-medium text-destructive">{localError}</p>}
    </div>
  );
}
