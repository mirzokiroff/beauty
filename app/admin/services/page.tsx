'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AdminLayout from '@/components/admin/AdminLayout';
import ImageUpload from '@/components/ui/ImageUpload';
import { Plus, Trash2, Edit2, X, Save, Eye, EyeOff } from 'lucide-react';

interface Service {
  id: number;
  name: string;
  description: string;
  price: string;
  duration: string;
  image_url: string;
  sort_order: number;
  published: number;
}

const emptyForm = { name: '', description: '', price: '', duration: '', image_url: '', sort_order: 0, published: true };

export default function ServicesPage() {
  const router = useRouter();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<number | null>(null);
  const [form, setForm] = useState({ ...emptyForm });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/auth').then(r => r.json()).then(d => {
      if (!d.authenticated) router.push('/admin/login');
    });
    load();
  }, [router]);

  async function load() {
    const res = await fetch('/api/services?admin=1');
    const d = await res.json();
    setServices(d.services || []);
    setLoading(false);
  }

  function startEdit(s: Service) {
    setEditing(s.id);
    setForm({ name: s.name, description: s.description || '', price: s.price || '', duration: s.duration || '', image_url: s.image_url || '', sort_order: s.sort_order, published: Boolean(s.published) });
    setShowForm(true);
    setError('');
  }

  function resetForm() {
    setEditing(null);
    setForm({ ...emptyForm });
    setShowForm(false);
    setError('');
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name) { setError('Nomi shart'); return; }
    setSaving(true);
    setError('');
    try {
      const url = editing ? `/api/services/${editing}` : '/api/services';
      const method = editing ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Xato');
      resetForm();
      load();
    } catch {
      setError('Xato yuz berdi');
    } finally {
      setSaving(false);
    }
  }

  async function remove(id: number) {
    if (!confirm('O\'chirilsinmi?')) return;
    await fetch(`/api/services/${id}`, { method: 'DELETE' });
    load();
  }

  async function toggle(s: Service) {
    await fetch(`/api/services/${s.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...s, published: s.published ? 0 : 1 }),
    });
    load();
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#f5f0eb] font-['Playfair_Display']">Xizmatlar</h1>
            <p className="text-sm text-[#555] mt-1">{services.length} ta xizmat</p>
          </div>
          <button
            onClick={() => { resetForm(); setShowForm(!showForm); }}
            className="flex items-center gap-2 px-4 py-2 bg-[#c9a84c] hover:bg-[#e8c66d] text-black text-sm font-medium rounded-lg transition-colors"
          >
            {showForm && !editing ? <X size={15} /> : <Plus size={15} />}
            Xizmat qo&apos;shish
          </button>
        </div>

        {showForm && (
          <form onSubmit={save} className="glass rounded-xl border border-[#c9a84c]/20 p-5 space-y-4">
            <h2 className="text-sm font-semibold text-[#c9a84c]">
              {editing ? 'Xizmatni tahrirlash' : 'Yangi xizmat'}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="text-sm text-[#888680] block mb-1">Nomi *</label>
                <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                  className="w-full bg-[#1a1918] border border-[#2d2926] rounded-lg px-3 py-2.5 text-sm text-[#f5f0eb] focus:outline-none focus:border-[#c9a84c] transition-colors" />
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm text-[#888680] block mb-1">Tavsif</label>
                <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                  rows={2}
                  className="w-full bg-[#1a1918] border border-[#2d2926] rounded-lg px-3 py-2.5 text-sm text-[#f5f0eb] focus:outline-none focus:border-[#c9a84c] transition-colors resize-none" />
              </div>
              <div>
                <label className="text-sm text-[#888680] block mb-1">Narx</label>
                <input value={form.price} onChange={e => setForm(p => ({ ...p, price: e.target.value }))}
                  placeholder="80,000 so'm"
                  className="w-full bg-[#1a1918] border border-[#2d2926] rounded-lg px-3 py-2.5 text-sm text-[#f5f0eb] placeholder:text-[#333] focus:outline-none focus:border-[#c9a84c] transition-colors" />
              </div>
              <div>
                <label className="text-sm text-[#888680] block mb-1">Davomiyligi</label>
                <input value={form.duration} onChange={e => setForm(p => ({ ...p, duration: e.target.value }))}
                  placeholder="60 daqiqa"
                  className="w-full bg-[#1a1918] border border-[#2d2926] rounded-lg px-3 py-2.5 text-sm text-[#f5f0eb] placeholder:text-[#333] focus:outline-none focus:border-[#c9a84c] transition-colors" />
              </div>
              <div>
                <label className="text-sm text-[#888680] block mb-1">Tartib raqami</label>
                <input type="number" value={form.sort_order} onChange={e => setForm(p => ({ ...p, sort_order: parseInt(e.target.value) || 0 }))}
                  className="w-full bg-[#1a1918] border border-[#2d2926] rounded-lg px-3 py-2.5 text-sm text-[#f5f0eb] focus:outline-none focus:border-[#c9a84c] transition-colors" />
              </div>
              <div className="flex items-end">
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
              <div className="sm:col-span-2">
                <label className="text-sm text-[#888680] block mb-1">Rasm (ixtiyoriy)</label>
                <ImageUpload value={form.image_url} onChange={url => setForm(p => ({ ...p, image_url: url }))} />
              </div>
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}
            <div className="flex gap-3">
              <button type="submit" disabled={saving}
                className="flex items-center gap-2 px-5 py-2 bg-[#c9a84c] hover:bg-[#e8c66d] text-black text-sm font-medium rounded-lg disabled:opacity-50">
                {saving ? <span className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" /> : <Save size={13} />}
                Saqlash
              </button>
              <button type="button" onClick={resetForm}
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
        ) : (
          <div className="space-y-2">
            {services.map(s => (
              <div key={s.id} className="glass rounded-xl border border-[#2d2926] p-4 flex items-center gap-4 hover:border-[#c9a84c]/20 transition-colors">
                {s.image_url ? (
                  <img src={s.image_url} alt={s.name} className="w-14 h-14 rounded-lg object-cover shrink-0" />
                ) : (
                  <div className="w-14 h-14 rounded-lg bg-[#c9a84c]/10 flex items-center justify-center shrink-0">
                    <span className="text-xl font-bold text-[#c9a84c]">{s.name[0]}</span>
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${s.published ? 'bg-green-500/15 text-green-400' : 'bg-[#2d2926] text-[#555]'}`}>
                      {s.published ? 'Chop etilgan' : 'Yashirin'}
                    </span>
                    {s.sort_order > 0 && <span className="text-xs text-[#333]">#{s.sort_order}</span>}
                  </div>
                  <h3 className="text-sm font-medium text-[#f5f0eb]">{s.name}</h3>
                  {(s.price || s.duration) && (
                    <div className="flex gap-3 mt-0.5">
                      {s.price && <span className="text-xs text-[#c9a84c]">{s.price}</span>}
                      {s.duration && <span className="text-xs text-[#555]">{s.duration}</span>}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button onClick={() => toggle(s)} className="p-2 text-[#555] hover:text-[#888680] hover:bg-white/5 rounded-lg transition-colors">
                    {s.published ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                  <button onClick={() => startEdit(s)} className="p-2 text-[#555] hover:text-[#c9a84c] hover:bg-[#c9a84c]/5 rounded-lg transition-colors">
                    <Edit2 size={14} />
                  </button>
                  <button onClick={() => remove(s.id)} className="p-2 text-[#555] hover:text-red-400 hover:bg-red-500/5 rounded-lg transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
