'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Scissors, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      router.push('/admin/dashboard');
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Kirish xatosi');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0f0e0e] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-gradient-to-br from-[#c9a84c]/5 via-transparent to-[#e8a0b4]/5 pointer-events-none" />

      <div className="relative w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-[#c9a84c] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Scissors size={26} className="text-black" />
          </div>
          <h1 className="font-['Playfair_Display'] text-2xl font-bold text-[#f5f0eb]">Admin Panel</h1>
          <p className="text-sm text-[#555] mt-1">Beauty Salon boshqaruv tizimi</p>
        </div>

        <form onSubmit={submit} className="glass rounded-2xl p-6 border border-[#2d2926] space-y-4">
          <div>
            <label className="text-sm text-[#888680] block mb-1">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
              placeholder="admin@beauty.uz"
              className="w-full bg-[#1a1918] border border-[#2d2926] rounded-lg px-3 py-2.5 text-sm text-[#f5f0eb] placeholder:text-[#333] focus:outline-none focus:border-[#c9a84c] transition-colors"
              autoComplete="email"
            />
          </div>

          <div>
            <label className="text-sm text-[#888680] block mb-1">Parol</label>
            <div className="relative">
              <input
                type={showPwd ? 'text' : 'password'}
                value={form.password}
                onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                placeholder="••••••••"
                className="w-full bg-[#1a1918] border border-[#2d2926] rounded-lg px-3 py-2.5 pr-10 text-sm text-[#f5f0eb] placeholder:text-[#333] focus:outline-none focus:border-[#c9a84c] transition-colors"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPwd(!showPwd)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#555] hover:text-[#888] transition-colors"
              >
                {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#c9a84c] hover:bg-[#e8c66d] text-black font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading && <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />}
            Kirish
          </button>

          <p className="text-center text-xs text-[#333] pt-1">
            Default: admin@beauty.uz / admin123
          </p>
        </form>

        <div className="text-center mt-4">
          <a href="/" className="text-xs text-[#333] hover:text-[#555] transition-colors">← Saytga qaytish</a>
        </div>
      </div>
    </div>
  );
}
