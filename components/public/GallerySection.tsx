'use client';
import { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

interface GalleryItem {
  id: number;
  title: string;
  image_url: string;
  category: string;
}

interface GallerySectionProps {
  items: GalleryItem[];
}

export default function GallerySection({ items }: GallerySectionProps) {
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const [filter, setFilter] = useState('all');

  if (!items.length) return null;

  const categories = ['all', ...Array.from(new Set(items.map(i => i.category)))];
  const filtered = filter === 'all' ? items : items.filter(i => i.category === filter);

  return (
    <section id="gallery" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#c9a84c] text-sm font-medium tracking-widest uppercase">Portfolio</span>
          <h2 className="font-['Playfair_Display'] text-4xl font-bold text-[#f5f0eb] mt-2 mb-4">
            Bizning Ishlarimiz
          </h2>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent mx-auto mt-6" />
        </div>

        {categories.length > 2 && (
          <div className="flex gap-2 justify-center flex-wrap mb-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-sm transition-colors ${
                  filter === cat
                    ? 'bg-[#c9a84c] text-black font-medium'
                    : 'border border-[#2d2926] text-[#888680] hover:border-[#c9a84c]/50 hover:text-[#c9a84c]'
                }`}
              >
                {cat === 'all' ? 'Barchasi' : cat}
              </button>
            ))}
          </div>
        )}

        <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4">
          {filtered.map(item => (
            <div
              key={item.id}
              className="break-inside-avoid group relative rounded-xl overflow-hidden cursor-pointer"
              onClick={() => setSelected(item)}
            >
              <img
                src={item.image_url}
                alt={item.title || 'Galereya'}
                className="w-full h-auto block group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                <div className="flex items-center gap-2 text-white text-sm">
                  <ZoomIn size={14} />
                  {item.title && <span>{item.title}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <button
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
            onClick={() => setSelected(null)}
          >
            <X size={20} className="text-white" />
          </button>
          <img
            src={selected.image_url}
            alt={selected.title}
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
            onClick={e => e.stopPropagation()}
          />
          {selected.title && (
            <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/80 text-sm bg-black/50 px-4 py-2 rounded-full">
              {selected.title}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
