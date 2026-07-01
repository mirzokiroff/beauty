'use client';
import { formatDate } from '@/lib/utils';
import { CalendarDays, Tag } from 'lucide-react';

interface Post {
  id: number;
  title: string;
  content: string;
  image_url: string;
  category: string;
  created_at: string;
}

interface PostsSectionProps {
  posts: Post[];
}

const categoryColors: Record<string, string> = {
  general: '#c9a84c',
  news: '#e8a0b4',
  tips: '#80b4e8',
  promo: '#80e8c4',
};

export default function PostsSection({ posts }: PostsSectionProps) {
  if (!posts.length) return null;

  return (
    <section id="posts" className="py-24 px-4 bg-[#141312]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#c9a84c] text-sm font-medium tracking-widest uppercase">Blog</span>
          <h2 className="font-['Playfair_Display'] text-4xl font-bold text-[#f5f0eb] mt-2 mb-4">
            Yangiliklar & Maqolalar
          </h2>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map(post => (
            <article
              key={post.id}
              className="glass rounded-2xl overflow-hidden border border-[#2d2926] hover:border-[#c9a84c]/30 card-hover group"
            >
              {post.image_url && (
                <div className="h-48 overflow-hidden">
                  <img
                    src={post.image_url}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
              <div className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className="text-xs px-2.5 py-1 rounded-full font-medium"
                    style={{
                      background: `${categoryColors[post.category] || '#c9a84c'}20`,
                      color: categoryColors[post.category] || '#c9a84c',
                    }}
                  >
                    {post.category}
                  </span>
                  <span className="text-xs text-[#555] flex items-center gap-1">
                    <CalendarDays size={11} />
                    {formatDate(post.created_at)}
                  </span>
                </div>
                <h3 className="font-semibold text-[#f5f0eb] text-base mb-2 group-hover:text-[#c9a84c] transition-colors line-clamp-2">
                  {post.title}
                </h3>
                {post.content && (
                  <p className="text-sm text-[#888680] line-clamp-3 leading-relaxed">{post.content}</p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
