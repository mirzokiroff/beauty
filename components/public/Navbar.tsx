'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Scissors } from 'lucide-react';

const links = [
  { href: '#services', label: 'Xizmatlar' },
  { href: '#gallery', label: 'Galereya' },
  { href: '#posts', label: 'Yangiliklar' },
  { href: '#videos', label: 'Videolar' },
  { href: '#about', label: 'Biz haqimizda' },
  { href: '#contact', label: 'Aloqa' },
];

interface NavbarProps {
  salonName: string;
}

export default function Navbar({ salonName }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  function scrollTo(e: React.MouseEvent, href: string) {
    e.preventDefault();
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0f0e0e]/95 backdrop-blur-md border-b border-[#2d2926]' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-[#c9a84c] rounded-full flex items-center justify-center group-hover:bg-[#e8c66d] transition-colors">
            <Scissors size={16} className="text-black" />
          </div>
          <span className="font-['Playfair_Display'] font-bold text-lg text-[#f5f0eb]">{salonName}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={e => scrollTo(e, l.href)}
              className="text-sm text-[#888680] hover:text-[#c9a84c] transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={e => scrollTo(e, '#contact')}
            className="px-4 py-2 bg-[#c9a84c] hover:bg-[#e8c66d] text-black text-sm font-medium rounded-lg transition-colors"
          >
            Yozilish
          </a>
        </nav>

        <button
          className="md:hidden text-[#888680] hover:text-[#f5f0eb] p-2"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#0f0e0e] border-t border-[#2d2926] px-4 py-4 flex flex-col gap-4">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={e => scrollTo(e, l.href)}
              className="text-sm text-[#888680] hover:text-[#c9a84c] py-1"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={e => scrollTo(e, '#contact')}
            className="w-full py-2 bg-[#c9a84c] text-black text-sm font-medium rounded-lg text-center"
          >
            Yozilish
          </a>
        </div>
      )}
    </header>
  );
}
