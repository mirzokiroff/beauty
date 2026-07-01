'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AdminLayout from '@/components/admin/AdminLayout';
import { Trash2, CheckCircle, Clock, XCircle } from 'lucide-react';
import { formatDate } from '@/lib/utils';

interface Booking {
  id: number;
  name: string;
  phone: string;
  service: string;
  message: string;
  status: 'new' | 'contacted' | 'done' | 'cancelled';
  created_at: string;
}

const statusConfig = {
  new: { label: 'Yangi', color: 'text-yellow-400 bg-yellow-500/15', icon: Clock },
  contacted: { label: "Bog'lanildi", color: 'text-blue-400 bg-blue-500/15', icon: CheckCircle },
  done: { label: 'Bajarildi', color: 'text-green-400 bg-green-500/15', icon: CheckCircle },
  cancelled: { label: 'Bekor qilindi', color: 'text-red-400 bg-red-500/15', icon: XCircle },
};

export default function BookingsPage() {
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    fetch('/api/auth').then(r => r.json()).then(d => {
      if (!d.authenticated) router.push('/admin/login');
    });
    load();
  }, [router]);

  async function load() {
    const res = await fetch('/api/bookings');
    if (!res.ok) return;
    const d = await res.json();
    setBookings(d.bookings || []);
    setLoading(false);
  }

  async function updateStatus(id: number, status: string) {
    await fetch(`/api/bookings/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    load();
  }

  async function remove(id: number) {
    if (!confirm('O\'chirilsinmi?')) return;
    await fetch(`/api/bookings/${id}`, { method: 'DELETE' });
    load();
  }

  const filtered = filter === 'all' ? bookings : bookings.filter(b => b.status === filter);
  const counts = {
    new: bookings.filter(b => b.status === 'new').length,
    contacted: bookings.filter(b => b.status === 'contacted').length,
    done: bookings.filter(b => b.status === 'done').length,
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-[#f5f0eb] font-['Playfair_Display']">Murojaatlar</h1>
          <p className="text-sm text-[#555] mt-1">{bookings.length} ta murojaat</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { key: 'new', label: 'Yangi', count: counts.new, color: '#eab308' },
            { key: 'contacted', label: "Bog'lanildi", count: counts.contacted, color: '#3b82f6' },
            { key: 'done', label: 'Bajarildi', count: counts.done, color: '#22c55e' },
          ].map(s => (
            <div key={s.key} className="glass rounded-xl border border-[#2d2926] p-3 text-center">
              <div className="text-xl font-bold" style={{ color: s.color }}>{s.count}</div>
              <div className="text-xs text-[#555] mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Filter */}
        <div className="flex gap-2 flex-wrap">
          {['all', 'new', 'contacted', 'done', 'cancelled'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${
                filter === f
                  ? 'bg-[#c9a84c] text-black font-medium'
                  : 'border border-[#2d2926] text-[#555] hover:text-[#888680]'
              }`}
            >
              {f === 'all' ? 'Barchasi' : statusConfig[f as keyof typeof statusConfig]?.label || f}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-48">
            <div className="w-7 h-7 border-2 border-[#c9a84c] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="glass rounded-xl border border-[#2d2926] p-12 text-center">
            <p className="text-[#555] text-sm">Murojaatlar yo&apos;q</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(b => {
              const sc = statusConfig[b.status] || statusConfig.new;
              const Icon = sc.icon;
              return (
                <div key={b.id} className="glass rounded-xl border border-[#2d2926] p-4 hover:border-[#c9a84c]/20 transition-colors">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className={`text-xs px-2.5 py-1 rounded-full flex items-center gap-1 ${sc.color}`}>
                          <Icon size={11} />
                          {sc.label}
                        </span>
                        <span className="text-xs text-[#333]">{formatDate(b.created_at)}</span>
                      </div>
                      <h3 className="font-medium text-[#f5f0eb] text-sm">{b.name}</h3>
                      <a href={`tel:${b.phone}`} className="text-[#c9a84c] text-sm hover:underline">{b.phone}</a>
                      {b.service && <p className="text-xs text-[#555] mt-1">Xizmat: {b.service}</p>}
                      {b.message && <p className="text-xs text-[#888680] mt-1 bg-[#1a1918] rounded-lg px-3 py-2">{b.message}</p>}
                    </div>

                    <div className="flex flex-col gap-1 shrink-0">
                      <select
                        value={b.status}
                        onChange={e => updateStatus(b.id, e.target.value)}
                        className="text-xs bg-[#1a1918] border border-[#2d2926] rounded-lg px-2 py-1.5 text-[#888680] focus:outline-none focus:border-[#c9a84c] transition-colors"
                      >
                        <option value="new">Yangi</option>
                        <option value="contacted">Bog&apos;lanildi</option>
                        <option value="done">Bajarildi</option>
                        <option value="cancelled">Bekor</option>
                      </select>
                      <button
                        onClick={() => remove(b.id)}
                        className="p-1.5 text-[#333] hover:text-red-400 hover:bg-red-500/5 rounded-lg transition-colors self-end"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
