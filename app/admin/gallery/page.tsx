'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AdminLayout from '@/components/admin/AdminLayout';
import { Plus, Trash2, X, Eye, EyeOff } from 'lucide-react';

interface GalleryItem {
  id: number;
  title: string;
  image_url: string;
  category: string;
  published: number;
}

export default function GalleryPage() {
  const router = useRouter();
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({ title: '', category: 'general' });
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/auth').then(r => r.json()).then(d => {
      if (!d.authenticated) router.push('/admin/login');
    });
    load();
  }, [router]);

  async function load() {
    const res = await fetch('/api/gallery?admin=1');
    const d = await res.json();
    setItems(d.items || []);
    setLoading(false);
  }

  async function upload(files: FileList) {
    setUploading(true);
    setError('');
    try {
      for (const file of Array.from(files)) {
        const fd = new FormData();
        fd.append('file', file);
        const uploadRes = await fetch('/api/upload', { method: 'POST', body: fd });
        const uploadData = await uploadRes.json();
        if (!uploadRes.ok) throw new Error(uploadData.error);

        await fetch('/api/gallery', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title: form.title, image_url: uploadData.url, category: form.category }),
        });
      }
      load();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Yuklashda xato');
    } finally {
      setUploading(false);
    }
  }

  async function remove(id: number) {
    if (!confirm('O\'chirilsinmi?')) return;
    await fetch(`/api/gallery/${id}`, { method: 'DELETE' });
    load();
  }

  async function toggle(item: GalleryItem) {
    await fetch(`/api/gallery/${item.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...item, published: item.published ? 0 : 1 }),
    });
    load();
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#f5f0eb] font-['Playfair_Display']">Galereya</h1>
            <p className="text-sm text-[#555] mt-1">{items.length} ta rasm</p>
          </div>
        </div>

        {/* Upload area */}
        <div className="glass rounded-xl border border-[#2d2926] p-5 space-y-4">
          <h2 className="text-sm font-semibold text-[#c9a84c]">Rasm yuklash</h2>
          <div className="grid grid-cols-2 gap-3 mb-3">
            <div>
              <label className="text-xs text-[#888680] block mb-1">Nom (ixtiyoriy)</label>
              <input
                value={form.title}
                onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
                placeholder="Rasm nomi"
                className="w-full bg-[#1a1918] border border-[#2d2926] rounded-lg px-3 py-2 text-sm text-[#f5f0eb] placeholder:text-[#333] focus:outline-none focus:border-[#c9a84c] transition-colors"
              />
            </div>
            <div>
              <label className="text-xs text-[#888680] block mb-1">Kategoriya</label>
              <input
                value={form.category}
                onChange={e => setForm(p => ({ ...p, category: e.target.value }))}
                placeholder="general"
                className="w-full bg-[#1a1918] border border-[#2d2926] rounded-lg px-3 py-2 text-sm text-[#f5f0eb] placeholder:text-[#333] focus:outline-none focus:border-[#c9a84c] transition-colors"
              />
            </div>
          </div>

          <label className={`block w-full h-32 border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors ${uploading ? 'opacity-50 cursor-not-allowed' : 'border-[#2d2926] hover:border-[#c9a84c]/50 hover:bg-[#c9a84c]/3'}`}>
            {uploading ? (
              <div className="w-6 h-6 border-2 border-[#c9a84c] border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Plus size={24} className="text-[#333]" />
                <span className="text-sm text-[#555]">Rasm tanlash (bir nechta bo&apos;lishi mumkin)</span>
                <span className="text-xs text-[#333]">JPG, PNG, WEBP, GIF</span>
              </>
            )}
            <input
              type="file"
              multiple
              accept="image/*"
              className="hidden"
              disabled={uploading}
              onChange={e => { if (e.target.files?.length) upload(e.target.files); }}
            />
          </label>
          {error && <p className="text-red-400 text-sm">{error}</p>}
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-48">
            <div className="w-7 h-7 border-2 border-[#c9a84c] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : items.length === 0 ? (
          <div className="glass rounded-xl border border-[#2d2926] p-12 text-center">
            <p className="text-[#555] text-sm">Galereya bo&apos;sh</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {items.map(item => (
              <div key={item.id} className="group relative rounded-xl overflow-hidden border border-[#2d2926] aspect-square">
                <img
                  src={item.image_url}
                  alt={item.title || 'Gallery'}
                  className="w-full h-full object-cover"
                />
                {!item.published && (
                  <div className="absolute top-1 left-1 bg-black/70 text-xs text-[#555] px-1.5 py-0.5 rounded">yashirin</div>
                )}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button
                    onClick={() => toggle(item)}
                    className="p-1.5 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
                  >
                    {item.published ? <EyeOff size={13} /> : <Eye size={13} />}
                  </button>
                  <button
                    onClick={() => remove(item.id)}
                    className="p-1.5 bg-red-500/20 hover:bg-red-500/50 rounded-full text-red-400 transition-colors"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
                {item.title && (
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-xs text-white truncate">{item.title}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
