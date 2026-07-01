'use client';
import { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ImageUploadProps {
  value?: string;
  onChange: (url: string) => void;
  className?: string;
}

export default function ImageUpload({ value, onChange, className }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File) {
    setError('');
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      onChange(data.url);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Yuklashda xato');
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {value ? (
        <div className="relative w-full h-48 rounded-lg overflow-hidden border border-[#2d2926]">
          <img src={value} alt="Preview" className="w-full h-full object-cover" />
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute top-2 right-2 p-1 bg-black/70 rounded-full hover:bg-red-600 transition-colors"
          >
            <X size={14} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="w-full h-48 border-2 border-dashed border-[#2d2926] rounded-lg flex flex-col items-center justify-center gap-2 hover:border-[#c9a84c]/50 hover:bg-[#c9a84c]/5 transition-colors disabled:opacity-50 cursor-pointer"
        >
          {uploading ? (
            <div className="w-6 h-6 border-2 border-[#c9a84c] border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <ImageIcon size={32} className="text-[#555]" />
              <span className="text-sm text-[#888680]">Rasm yuklash uchun bosing</span>
              <span className="text-xs text-[#555]">JPG, PNG, WEBP, GIF</span>
            </>
          )}
        </button>
      )}
      {error && <span className="text-xs text-red-400">{error}</span>}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
      />
    </div>
  );
}
