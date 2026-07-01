'use client';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import AdminLayout from '@/components/admin/AdminLayout';
import ImageUpload from '@/components/ui/ImageUpload';
import { ArrowLeft, Save } from 'lucide-react';
import Link from 'next/link';

const categories = ['general', 'news', 'tips', 'promo'];

export default function EditPostPage() {
  const router = useRouter();
  const { id } = useParams();
  const [form, setForm] = useState({
    title: '',
    content: '',
    image_url: '',
    category: 'general',
    published: true,
  });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`/api/posts/${id}`).then(r => r.json()).then(d => {
      if (d.post) {
        setForm({
          title: d.post.title,
          content: d.post.content || '',
          image_url: d.post.image_url || '',
          category: d.post.category || 'general',
          published: Boolean(d.post.published),
        });
      }
      setFetching(false);
    });
  }, [id]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/posts/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      router.push('/admin/posts');
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Xato yuz berdi');
    } finally {
      setLoading(false);
    }
  }

  if (fetching) return (
    <AdminLayout>
      <div className="flex items-center justify-center h-48">
        <div className="w-7 h-7 border-2 border-[#c9a84c] border-t-transparent rounded-full animate-spin" />
      </div>
    </AdminLayout>
  );

  return (
    <AdminLayout>
      <div className="max-w-2xl space-y-6">
        <div className="flex items-center gap-3">
          <Link href="/admin/posts" className="p-2 text-[#555] hover:text-[#888680] hover:bg-white/5 rounded-lg transition-colors">
            <ArrowLeft size={18} />
          </Link>
          <h1 className="text-xl font-bold text-[#f5f0eb] font-['Playfair_Display']">Postni tahrirlash</h1>
        </div>

        <form onSubmit={submit} className="space-y-5">
          <div className="glass rounded-xl border border-[#2d2926] p-5 space-y-4">
            <div>
              <label className="text-sm text-[#888680] block mb-1">Sarlavha *</label>
              <input
                value={form.title}
                onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
                className="w-full bg-[#1a1918] border border-[#2d2926] rounded-lg px-3 py-2.5 text-sm text-[#f5f0eb] focus:outline-none focus:border-[#c9a84c] transition-colors"
              />
            </div>

            <div>
              <label className="text-sm text-[#888680] block mb-1">Mazmun</label>
              <textarea
                value={form.content}
                onChange={e => setForm(p => ({ ...p, content: e.target.value }))}
                rows={6}
                className="w-full bg-[#1a1918] border border-[#2d2926] rounded-lg px-3 py-2.5 text-sm text-[#f5f0eb] focus:outline-none focus:border-[#c9a84c] transition-colors resize-none"
              />
            </div>

            <div>
              <label className="text-sm text-[#888680] block mb-1">Rasm</label>
              <ImageUpload value={form.image_url} onChange={url => setForm(p => ({ ...p, image_url: url }))} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-[#888680] block mb-1">Kategoriya</label>
                <select
                  value={form.category}
                  onChange={e => setForm(p => ({ ...p, category: e.target.value }))}
                  className="w-full bg-[#1a1918] border border-[#2d2926] rounded-lg px-3 py-2.5 text-sm text-[#f5f0eb] focus:outline-none focus:border-[#c9a84c] transition-colors"
                >
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div className="flex items-end">
                <label className="flex items-center gap-2 cursor-pointer">
                  <div
                    className={`w-10 h-5 rounded-full transition-colors relative ${form.published ? 'bg-[#c9a84c]' : 'bg-[#2d2926]'}`}
                    onClick={() => setForm(p => ({ ...p, published: !p.published }))}
                  >
                    <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform ${form.published ? 'translate-x-5' : 'translate-x-0.5'}`} />
                  </div>
                  <span className="text-sm text-[#888680]">Chop etilsin</span>
                </label>
              </div>
            </div>
          </div>

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 px-6 py-2.5 bg-[#c9a84c] hover:bg-[#e8c66d] text-black font-medium rounded-lg transition-colors disabled:opacity-50 text-sm"
            >
              {loading ? <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" /> : <Save size={15} />}
              Saqlash
            </button>
            <Link href="/admin/posts" className="px-6 py-2.5 border border-[#2d2926] text-[#555] hover:text-[#888680] rounded-lg transition-colors text-sm">
              Bekor qilish
            </Link>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}
