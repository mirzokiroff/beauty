'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import {
  LayoutDashboard, FileText, Video, Image, Scissors,
  Settings, LogOut, Menu, X, ExternalLink, BookOpen, Calendar
} from 'lucide-react';

const nav = [
  { href: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/admin/posts', icon: FileText, label: 'Postlar' },
  { href: '/admin/videos', icon: Video, label: 'Videolar' },
  { href: '/admin/gallery', icon: Image, label: 'Galereya' },
  { href: '/admin/services', icon: Scissors, label: 'Xizmatlar' },
  { href: '/admin/bookings', icon: Calendar, label: 'Murojaatlar' },
  { href: '/admin/settings', icon: Settings, label: 'Sozlamalar' },
];

interface AdminLayoutProps {
  children: React.ReactNode;
  adminName?: string;
}

export default function AdminLayout({ children, adminName }: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch('/api/auth', { method: 'DELETE' });
    router.push('/admin/login');
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-[#2d2926]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#c9a84c] rounded-lg flex items-center justify-center shrink-0">
            <Scissors size={16} className="text-black" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-[#f5f0eb] truncate">Beauty Salon</div>
            <div className="text-xs text-[#555]">Admin Panel</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {nav.map(item => {
          const active = pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                active
                  ? 'bg-[#c9a84c]/15 text-[#c9a84c] font-medium'
                  : 'text-[#888680] hover:text-[#f5f0eb] hover:bg-white/5'
              }`}
            >
              <item.icon size={17} />
              {item.label}
              {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#c9a84c]" />}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-[#2d2926] space-y-1">
        <a
          href="/"
          target="_blank"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-[#555] hover:text-[#888680] hover:bg-white/5 transition-colors"
        >
          <ExternalLink size={15} />
          Saytni ko&apos;rish
        </a>
        <div className="px-3 py-2 text-xs text-[#333]">
          {adminName || 'Admin'}
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-[#555] hover:text-red-400 hover:bg-red-500/5 transition-colors"
        >
          <LogOut size={15} />
          Chiqish
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0f0e0e] flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-56 shrink-0 flex-col bg-[#141312] border-r border-[#2d2926] fixed inset-y-0 left-0 z-30">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div className="fixed inset-0 bg-black/60" onClick={() => setSidebarOpen(false)} />
          <aside className="relative w-56 bg-[#141312] border-r border-[#2d2926] flex flex-col">
            <button
              className="absolute top-3 right-3 p-1.5 text-[#555] hover:text-[#f5f0eb]"
              onClick={() => setSidebarOpen(false)}
            >
              <X size={18} />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 lg:ml-56 flex flex-col min-h-screen">
        {/* Mobile header */}
        <div className="lg:hidden bg-[#141312] border-b border-[#2d2926] px-4 h-14 flex items-center gap-3 sticky top-0 z-20">
          <button onClick={() => setSidebarOpen(true)} className="text-[#888680] hover:text-[#f5f0eb] p-1">
            <Menu size={20} />
          </button>
          <span className="font-semibold text-[#f5f0eb] text-sm">Admin Panel</span>
        </div>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
