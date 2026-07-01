'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AdminLayout from '@/components/admin/AdminLayout';
import { Save, CheckCircle } from 'lucide-react';

interface Settings {
  salon_name: string;
  salon_tagline: string;
  salon_phone: string;
  salon_address: string;
  salon_instagram: string;
  salon_telegram: string;
  salon_facebook: string;
  hero_title: string;
  hero_subtitle: string;
  about_text: string;
  working_hours: string;
}

const defaults: Settings = {
  salon_name: '',
  salon_tagline: '',
  salon_phone: '',
  salon_address: '',
  salon_instagram: '',
  salon_telegram: '',
  salon_facebook: '',
  hero_title: '',
  hero_subtitle: '',
  about_text: '',
  working_hours: '',
};

export default function SettingsPage() {
  const router = useRouter();
  const [settings, setSettings] = useState<Settings>({ ...defaults });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch('/api/auth').then(r => r.json()).then(d => {
      if (!d.authenticated) router.push('/admin/login');
    });
    fetch('/api/settings').then(r => r.json()).then(d => {
      setSettings({ ...defaults, ...d.settings });
      setLoading(false);
    });
  }, [router]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    await fetch('/api/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  function Field({ label, field, placeholder, multiline = false }: {
    label: string;
    field: keyof Settings;
    placeholder?: string;
    multiline?: boolean;
  }) {
    return (
      <div>
        <label className="text-sm text-[#888680] block mb-1">{label}</label>
        {multiline ? (
          <textarea
            value={settings[field]}
            onChange={e => setSettings(p => ({ ...p, [field]: e.target.value }))}
            placeholder={placeholder}
            rows={3}
            className="w-full bg-[#1a1918] border border-[#2d2926] rounded-lg px-3 py-2.5 text-sm text-[#f5f0eb] placeholder:text-[#333] focus:outline-none focus:border-[#c9a84c] transition-colors resize-none"
          />
        ) : (
          <input
            value={settings[field]}
            onChange={e => setSettings(p => ({ ...p, [field]: e.target.value }))}
            placeholder={placeholder}
            className="w-full bg-[#1a1918] border border-[#2d2926] rounded-lg px-3 py-2.5 text-sm text-[#f5f0eb] placeholder:text-[#333] focus:outline-none focus:border-[#c9a84c] transition-colors"
          />
        )}
      </div>
    );
  }

  if (loading) return (
    <AdminLayout>
      <div className="flex items-center justify-center h-48">
        <div className="w-7 h-7 border-2 border-[#c9a84c] border-t-transparent rounded-full animate-spin" />
      </div>
    </AdminLayout>
  );

  return (
    <AdminLayout>
      <form onSubmit={save} className="space-y-6 max-w-2xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#f5f0eb] font-['Playfair_Display']">Sozlamalar</h1>
            <p className="text-sm text-[#555] mt-1">Salon ma&apos;lumotlarini tahrirlang</p>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 px-5 py-2 bg-[#c9a84c] hover:bg-[#e8c66d] text-black text-sm font-medium rounded-lg transition-colors disabled:opacity-50"
          >
            {saving ? (
              <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
            ) : saved ? (
              <CheckCircle size={15} />
            ) : (
              <Save size={15} />
            )}
            {saved ? 'Saqlandi!' : 'Saqlash'}
          </button>
        </div>

        <div className="glass rounded-xl border border-[#2d2926] p-5 space-y-4">
          <h2 className="text-sm font-semibold text-[#c9a84c]">Salon haqida</h2>
          <Field label="Salon nomi" field="salon_name" placeholder="Beauty Salon" />
          <Field label="Tavsif (tagline)" field="salon_tagline" placeholder="Go'zallik va nafosatning markazi" />
          <Field label="Telefon raqam" field="salon_phone" placeholder="+998 90 123 45 67" />
          <Field label="Manzil" field="salon_address" placeholder="Toshkent sh., Chilonzor tumani" />
          <Field label="Ish vaqti" field="working_hours" placeholder="Du-Sh: 09:00 - 20:00" />
        </div>

        <div className="glass rounded-xl border border-[#2d2926] p-5 space-y-4">
          <h2 className="text-sm font-semibold text-[#c9a84c]">Bosh sahifa</h2>
          <Field label="Hero sarlavha" field="hero_title" placeholder="Go'zalligingizni kashf eting" />
          <Field label="Hero tavsifi" field="hero_subtitle" placeholder="Kichik matn..." multiline />
          <Field label="Biz haqimizda matni" field="about_text" placeholder="Salonimiz haqida..." multiline />
        </div>

        <div className="glass rounded-xl border border-[#2d2926] p-5 space-y-4">
          <h2 className="text-sm font-semibold text-[#c9a84c]">Ijtimoiy tarmoqlar</h2>
          <Field label="Instagram" field="salon_instagram" placeholder="https://instagram.com/..." />
          <Field label="Telegram" field="salon_telegram" placeholder="https://t.me/..." />
          <Field label="Facebook" field="salon_facebook" placeholder="https://facebook.com/..." />
        </div>

        {saved && (
          <div className="flex items-center gap-2 text-green-400 text-sm bg-green-500/10 border border-green-500/20 rounded-lg px-4 py-3">
            <CheckCircle size={16} />
            Sozlamalar muvaffaqiyatli saqlandi!
          </div>
        )}
      </form>
    </AdminLayout>
  );
}
