import * as React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { UploadCloud, X, FileIcon, ImageIcon } from 'lucide-react';

export interface FileUploadProps {
  /** Controlled value. */
  value?: File[];
  /** Change handler — receives the full file list. */
  onChange?: (files: File[]) => void;
  /** Native accept attribute, e.g. "image/*,application/pdf". */
  accept?: string;
  /** Allow selecting multiple files. */
  multiple?: boolean;
  /** Max size per file, in MB. Files exceeding the limit are rejected. */
  maxSizeMB?: number;
  /** Helper hint shown under the dropzone title. */
  hint?: React.ReactNode;
  /** Disable interactions. */
  disabled?: boolean;
  className?: string;
}

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * FileUpload — drag-and-drop / click dropzone with a list of selected files
 * and per-item remove. Image files render a small thumbnail preview.
 */
export function FileUpload({
  value,
  onChange,
  accept,
  multiple,
  maxSizeMB,
  hint,
  disabled,
  className,
}: FileUploadProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [internal, setInternal] = React.useState<File[]>([]);
  const [dragOver, setDragOver] = React.useState(false);
  const files = value ?? internal;

  const emit = (next: File[]) => {
    if (value === undefined) setInternal(next);
    onChange?.(next);
  };

  const addFiles = (incoming: FileList | File[]) => {
    const arr = Array.from(incoming);
    const valid = maxSizeMB
      ? arr.filter((f) => f.size <= maxSizeMB * 1024 * 1024)
      : arr;
    emit(multiple ? [...files, ...valid] : valid.slice(0, 1));
  };

  const remove = (idx: number) => {
    const next = files.filter((_, i) => i !== idx);
    emit(next);
  };

  return (
    <div className={cn('space-y-2', className)}>
      <label
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          if (!disabled && e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
        }}
        className={cn(
          'flex flex-col items-center justify-center text-center gap-2 rounded-xl border-2 border-dashed bg-muted/30 px-4 py-8 cursor-pointer transition-colors',
          dragOver && 'border-primary bg-primary/5',
          disabled && 'opacity-50 cursor-not-allowed',
        )}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
          <UploadCloud className="h-5 w-5" />
        </div>
        <div className="space-y-0.5">
          <p className="text-sm font-medium">
            Klik untuk unggah{multiple ? ' beberapa file' : ''}{' '}
            <span className="text-muted-foreground font-normal">atau seret ke sini</span>
          </p>
          {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
          {maxSizeMB && (
            <p className="text-[11px] text-muted-foreground">Maks. {maxSizeMB}MB / file</p>
          )}
        </div>
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={(e) => {
            if (e.target.files?.length) addFiles(e.target.files);
            e.target.value = '';
          }}
        />
      </label>

      {files.length > 0 && (
        <ul className="space-y-1.5">
          {files.map((f, i) => {
            const isImage = f.type.startsWith('image/');
            const url = isImage ? URL.createObjectURL(f) : null;
            return (
              <li
                key={`${f.name}-${i}`}
                className="flex items-center gap-3 rounded-lg border bg-card px-2.5 py-2"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-md bg-muted overflow-hidden shrink-0">
                  {url ? (
                    <img src={url} alt={f.name} className="h-full w-full object-cover" />
                  ) : isImage ? (
                    <ImageIcon className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <FileIcon className="h-4 w-4 text-muted-foreground" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium truncate">{f.name}</p>
                  <p className="text-[11px] text-muted-foreground">{formatSize(f.size)}</p>
                </div>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  className="h-7 w-7 shrink-0"
                  onClick={() => remove(i)}
                  disabled={disabled}
                >
                  <X className="h-3.5 w-3.5" />
                </Button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default FileUpload;