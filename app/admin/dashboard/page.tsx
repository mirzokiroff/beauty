'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminLayout from '@/components/admin/AdminLayout';
import { FileText, Video, Image, Scissors, Calendar, TrendingUp, Plus } from 'lucide-react';
import Link from 'next/link';

interface Stats {
  posts: number;
  videos: number;
  gallery: number;
  services: number;
  bookings: number;
  newBookings: number;
}

export default function DashboardPage() {
  const router = useRouter();
  const [admin, setAdmin] = useState<{ name: string } | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/auth').then(r => r.json()).then(d => {
      if (!d.authenticated) { router.push('/admin/login'); return; }
      setAdmin(d.admin);
    });

    Promise.all([
      fetch('/api/posts?admin=1').then(r => r.json()),
      fetch('/api/videos?admin=1').then(r => r.json()),
      fetch('/api/gallery?admin=1').then(r => r.json()),
      fetch('/api/services?admin=1').then(r => r.json()),
      fetch('/api/bookings').then(r => r.json()),
    ]).then(([posts, videos, gallery, services, bookings]) => {
      setStats({
        posts: posts.total || posts.posts?.length || 0,
        videos: videos.videos?.length || 0,
        gallery: gallery.items?.length || 0,
        services: services.services?.length || 0,
        bookings: bookings.bookings?.length || 0,
        newBookings: bookings.bookings?.filter((b: { status: string }) => b.status === 'new').length || 0,
      });
      setLoading(false);
    });
  }, [router]);

  const cards = [
    { label: 'Postlar', value: stats?.posts, icon: FileText, href: '/admin/posts', color: '#c9a84c' },
    { label: 'Videolar', value: stats?.videos, icon: Video, href: '/admin/videos', color: '#e8a0b4' },
    { label: 'Galereya', value: stats?.gallery, icon: Image, href: '/admin/gallery', color: '#80b4e8' },
    { label: 'Xizmatlar', value: stats?.services, icon: Scissors, href: '/admin/services', color: '#80e8c4' },
    { label: 'Murojaatlar', value: stats?.bookings, icon: Calendar, href: '/admin/bookings', color: '#e8c480', badge: stats?.newBookings },
  ];

  const quickActions = [
    { label: 'Yangi post', href: '/admin/posts/new', icon: FileText },
    { label: 'Video qo\'shish', href: '/admin/videos', icon: Video },
    { label: 'Rasm qo\'shish', href: '/admin/gallery', icon: Image },
    { label: 'Xizmat qo\'shish', href: '/admin/services', icon: Scissors },
  ];

  if (loading) return (
    <AdminLayout adminName="">
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-[#c9a84c] border-t-transparent rounded-full animate-spin" />
      </div>
    </AdminLayout>
  );

  return (
    <AdminLayout adminName={admin?.name}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-[#f5f0eb] font-['Playfair_Display']">
            Xush kelibsiz, {admin?.name}!
          </h1>
          <p className="text-sm text-[#555] mt-1">Saytingizni bu yerdan boshqarasiz</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {cards.map(card => (
            <Link
              key={card.label}
              href={card.href}
              className="glass rounded-xl p-4 border border-[#2d2926] hover:border-[#c9a84c]/30 transition-colors group"
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ background: `${card.color}18` }}
                >
                  <card.icon size={18} style={{ color: card.color }} />
                </div>
                {card.badge ? (
                  <span className="text-xs bg-[#c9a84c] text-black font-bold px-2 py-0.5 rounded-full">
                    {card.badge} yangi
                  </span>
                ) : null}
              </div>
              <div className="text-2xl font-bold text-[#f5f0eb]">{card.value ?? '—'}</div>
              <div className="text-xs text-[#555] mt-0.5 group-hover:text-[#888680] transition-colors">{card.label}</div>
            </Link>
          ))}
        </div>

        {/* Quick actions */}
        <div className="glass rounded-xl p-5 border border-[#2d2926]">
          <h2 className="text-sm font-semibold text-[#f5f0eb] mb-4 flex items-center gap-2">
            <TrendingUp size={15} className="text-[#c9a84c]" />
            Tezkor amallar
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {quickActions.map(a => (
              <Link
                key={a.label}
                href={a.href}
                className="flex items-center gap-2 px-4 py-3 border border-[#2d2926] rounded-lg text-sm text-[#888680] hover:text-[#c9a84c] hover:border-[#c9a84c]/40 hover:bg-[#c9a84c]/5 transition-all"
              >
                <Plus size={14} />
                <a.icon size={14} />
                {a.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Info box */}
        <div className="glass rounded-xl p-5 border border-[#c9a84c]/20 bg-[#c9a84c]/5">
          <h3 className="text-sm font-semibold text-[#c9a84c] mb-2">Qo&apos;llanma</h3>
          <ul className="text-sm text-[#888680] space-y-1">
            <li>→ <strong className="text-[#f5f0eb]">Postlar</strong> — yangiliklar, aksiyalar va maqolalar</li>
            <li>→ <strong className="text-[#f5f0eb]">Videolar</strong> — YouTube yoki mahalliy videolar</li>
            <li>→ <strong className="text-[#f5f0eb]">Galereya</strong> — ishlaringizning rasmlari</li>
            <li>→ <strong className="text-[#f5f0eb]">Xizmatlar</strong> — narxlar va xizmat turlari</li>
            <li>→ <strong className="text-[#f5f0eb]">Sozlamalar</strong> — salon nomi, aloqa ma&apos;lumotlari</li>
          </ul>
        </div>
      </div>
    </AdminLayout>
  );
}
