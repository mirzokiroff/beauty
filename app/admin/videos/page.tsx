'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AdminLayout from '@/components/admin/AdminLayout';
import ImageUpload from '@/components/ui/ImageUpload';
import { Plus, Trash2, X, Eye, EyeOff, Play } from 'lucide-react';
import { extractYouTubeId } from '@/lib/utils';

interface Video {
  id: number;
  title: string;
  description: string;
  video_url: string;
  thumbnail_url: string;
  youtube_url: string;
  published: number;
}

const empty = { title: '', description: '', video_url: '', thumbnail_url: '', youtube_url: '', published: true };

export default function VideosPage() {
  const router = useRouter();
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ ...empty });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/auth').then(r => r.json()).then(d => {
      if (!d.authenticated) router.push('/admin/login');
    });
    load();
  }, [router]);

  async function load() {
    const res = await fetch('/api/videos?admin=1');
    const d = await res.json();
    setVideos(d.videos || []);
    setLoading(false);
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title) { setError('Sarlavha shart'); return; }
    setSaving(true);
    setError('');
    try {
      const res = await fetch('/api/videos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Xato');
      setForm({ ...empty });
      setShowForm(false);
      load();
    } catch {
      setError('Xato yuz berdi');
    } finally {
      setSaving(false);
    }
  }

  async function remove(id: number) {
    if (!confirm('O\'chirilsinmi?')) return;
    await fetch(`/api/videos/${id}`, { method: 'DELETE' });
    load();
  }

  async function toggle(v: Video) {
    await fetch(`/api/videos/${v.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...v, published: v.published ? 0 : 1 }),
    });
    load();
  }

  function getThumb(v: Video) {
    if (v.thumbnail_url) return v.thumbnail_url;
    if (v.youtube_url) {
      const id = extractYouTubeId(v.youtube_url);
      if (id) return `https://img.youtube.com/vi/${id}/mqdefault.jpg`;
    }
    return '';
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#f5f0eb] font-['Playfair_Display']">Videolar</h1>
            <p className="text-sm text-[#555] mt-1">{videos.length} ta video</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-4 py-2 bg-[#c9a84c] hover:bg-[#e8c66d] text-black text-sm font-medium rounded-lg transition-colors"
          >
            {showForm ? <X size={15} /> : <Plus size={15} />}
            {showForm ? 'Yopish' : 'Video qo\'shish'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={save} className="glass rounded-xl border border-[#c9a84c]/20 p-5 space-y-4">
            <h2 className="text-sm font-semibold text-[#c9a84c]">Yangi video</h2>

            <div>
              <label className="text-sm text-[#888680] block mb-1">Sarlavha *</label>
              <input value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
                placeholder="Video sarlavhasi"
                className="w-full bg-[#1a1918] border border-[#2d2926] rounded-lg px-3 py-2.5 text-sm text-[#f5f0eb] placeholder:text-[#333] focus:outline-none focus:border-[#c9a84c] transition-colors" />
            </div>

            <div>
              <label className="text-sm text-[#888680] block mb-1">Tavsif</label>
              <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                rows={2}
                className="w-full bg-[#1a1918] border border-[#2d2926] rounded-lg px-3 py-2.5 text-sm text-[#f5f0eb] placeholder:text-[#333] focus:outline-none focus:border-[#c9a84c] transition-colors resize-none" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-[#888680] block mb-1">YouTube URL</label>
                <input value={form.youtube_url} onChange={e => setForm(p => ({ ...p, youtube_url: e.target.value }))}
                  placeholder="https://youtube.com/watch?v=..."
                  className="w-full bg-[#1a1918] border border-[#2d2926] rounded-lg px-3 py-2.5 text-sm text-[#f5f0eb] placeholder:text-[#333] focus:outline-none focus:border-[#c9a84c] transition-colors" />
              </div>
              <div>
                <label className="text-sm text-[#888680] block mb-1">Thumbnail rasm</label>
                <ImageUpload value={form.thumbnail_url} onChange={url => setForm(p => ({ ...p, thumbnail_url: url }))} className="h-32" />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <div
                  className={`w-10 h-5 rounded-full relative transition-colors ${form.published ? 'bg-[#c9a84c]' : 'bg-[#2d2926]'}`}
                  onClick={() => setForm(p => ({ ...p, published: !p.published }))}
                >
                  <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform ${form.published ? 'translate-x-5' : 'translate-x-0.5'}`} />
                </div>
                <span className="text-sm text-[#888680]">Chop etilsin</span>
              </label>
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <div className="flex gap-3">
              <button type="submit" disabled={saving}
                className="flex items-center gap-2 px-5 py-2 bg-[#c9a84c] hover:bg-[#e8c66d] text-black text-sm font-medium rounded-lg transition-colors disabled:opacity-50">
                {saving && <span className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />}
                Saqlash
              </button>
              <button type="button" onClick={() => setShowForm(false)}
                className="px-5 py-2 border border-[#2d2926] text-[#555] hover:text-[#888680] rounded-lg text-sm">
                Bekor
              </button>
            </div>
          </form>
        )}

        {loading ? (
          <div className="flex items-center justify-center h-48">
            <div className="w-7 h-7 border-2 border-[#c9a84c] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : videos.length === 0 ? (
          <div className="glass rounded-xl border border-[#2d2926] p-12 text-center">
            <p className="text-[#555] text-sm">Hech qanday video yo&apos;q</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {videos.map(v => (
              <div key={v.id} className="glass rounded-xl border border-[#2d2926] overflow-hidden group">
                <div className="relative h-40 bg-[#1a1918]">
                  {getThumb(v) ? (
                    <img src={getThumb(v)} alt={v.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <Play size={32} className="text-[#333]" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button onClick={() => toggle(v)}
                      className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors text-white">
                      {v.published ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                    <button onClick={() => remove(v.id)}
                      className="p-2 bg-red-500/20 hover:bg-red-500/40 rounded-full transition-colors text-red-400">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <div className="p-3">
                  <h3 className="text-sm font-medium text-[#f5f0eb] truncate">{v.title}</h3>
                  {v.description && <p className="text-xs text-[#555] mt-0.5 truncate">{v.description}</p>}
                  <span className={`text-xs mt-1 inline-block px-2 py-0.5 rounded-full ${v.published ? 'bg-green-500/15 text-green-400' : 'bg-[#2d2926] text-[#555]'}`}>
                    {v.published ? 'Chop etilgan' : 'Yashirin'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
