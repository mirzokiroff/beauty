'use client';
import { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

interface Service {
  id: number;
  name: string;
}

interface ContactSectionProps {
  services: Service[];
  phone: string;
}

export default function ContactSection({ services, phone }: ContactSectionProps) {
  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.phone) { setError("Ism va telefon raqam to'ldirilishi shart"); return; }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Xato yuz berdi');
      setSuccess(true);
      setForm({ name: '', phone: '', service: '', message: '' });
    } catch {
      setError('Yuborishda xato. Iltimos qayta urinib ko\'ring.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="py-24 px-4 bg-[#141312]">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-[#c9a84c] text-sm font-medium tracking-widest uppercase">Yozilish</span>
          <h2 className="font-['Playfair_Display'] text-4xl font-bold text-[#f5f0eb] mt-2 mb-4">
            Bizga murojaat qiling
          </h2>
          <p className="text-[#888680]">
            Forma orqali yoziling yoki bizga <span className="text-[#c9a84c]">{phone}</span> raqamiga qo&apos;ng&apos;iroq qiling
          </p>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent mx-auto mt-6" />
        </div>

        <div className="glass rounded-2xl p-8 border border-[#2d2926]">
          {success ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} className="text-green-400" />
              </div>
              <h3 className="text-[#f5f0eb] font-semibold text-xl mb-2">Muvaffaqiyatli yuborildi!</h3>
              <p className="text-[#888680] mb-6">Tez orada siz bilan bog&apos;lanamiz</p>
              <button
                onClick={() => setSuccess(false)}
                className="px-6 py-2 border border-[#c9a84c] text-[#c9a84c] rounded-lg hover:bg-[#c9a84c]/10 transition-colors text-sm"
              >
                Yana yozilish
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-[#888680] block mb-1">Ismingiz *</label>
                  <input
                    value={form.name}
                    onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                    placeholder="Ism Familiya"
                    className="w-full bg-[#1a1918] border border-[#2d2926] rounded-lg px-3 py-2.5 text-sm text-[#f5f0eb] placeholder:text-[#555] focus:outline-none focus:border-[#c9a84c] transition-colors"
                  />
                </div>
                <div>
                  <label className="text-sm text-[#888680] block mb-1">Telefon *</label>
                  <input
                    value={form.phone}
                    onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                    placeholder="+998 90 123 45 67"
                    className="w-full bg-[#1a1918] border border-[#2d2926] rounded-lg px-3 py-2.5 text-sm text-[#f5f0eb] placeholder:text-[#555] focus:outline-none focus:border-[#c9a84c] transition-colors"
                  />
                </div>
              </div>

              {services.length > 0 && (
                <div>
                  <label className="text-sm text-[#888680] block mb-1">Xizmat turi</label>
                  <select
                    value={form.service}
                    onChange={e => setForm(p => ({ ...p, service: e.target.value }))}
                    className="w-full bg-[#1a1918] border border-[#2d2926] rounded-lg px-3 py-2.5 text-sm text-[#f5f0eb] focus:outline-none focus:border-[#c9a84c] transition-colors"
                  >
                    <option value="">Xizmat tanlang</option>
                    {services.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                  </select>
                </div>
              )}

              <div>
                <label className="text-sm text-[#888680] block mb-1">Xabar (ixtiyoriy)</label>
                <textarea
                  value={form.message}
                  onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                  placeholder="Qo'shimcha ma'lumot..."
                  rows={3}
                  className="w-full bg-[#1a1918] border border-[#2d2926] rounded-lg px-3 py-2.5 text-sm text-[#f5f0eb] placeholder:text-[#555] focus:outline-none focus:border-[#c9a84c] transition-colors resize-none"
                />
              </div>

              {error && <p className="text-red-400 text-sm">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-[#c9a84c] hover:bg-[#e8c66d] text-black font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Send size={16} />
                    Yuborish
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
