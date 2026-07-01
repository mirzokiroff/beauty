'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminLayout from '@/components/admin/AdminLayout';
import { Plus, Edit2, Trash2, Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';
import { formatDate } from '@/lib/utils';

interface Post {
  id: number;
  title: string;
  content: string;
  image_url: string;
  category: string;
  published: number;
  created_at: string;
}

export default function PostsPage() {
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/auth').then(r => r.json()).then(d => {
      if (!d.authenticated) router.push('/admin/login');
    });
    loadPosts();
  }, [router]);

  async function loadPosts() {
    const res = await fetch('/api/posts?admin=1&limit=100');
    const data = await res.json();
    setPosts(data.posts || []);
    setLoading(false);
  }

  async function togglePublish(post: Post) {
    await fetch(`/api/posts/${post.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...post, published: post.published ? 0 : 1 }),
    });
    loadPosts();
  }

  async function deletePost(id: number) {
    if (!confirm('Bu postni o\'chirmoqchimisiz?')) return;
    await fetch(`/api/posts/${id}`, { method: 'DELETE' });
    loadPosts();
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#f5f0eb] font-['Playfair_Display']">Postlar</h1>
            <p className="text-sm text-[#555] mt-1">{posts.length} ta post</p>
          </div>
          <Link
            href="/admin/posts/new"
            className="flex items-center gap-2 px-4 py-2 bg-[#c9a84c] hover:bg-[#e8c66d] text-black text-sm font-medium rounded-lg transition-colors"
          >
            <Plus size={16} />
            Yangi post
          </Link>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-48">
            <div className="w-7 h-7 border-2 border-[#c9a84c] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : posts.length === 0 ? (
          <div className="glass rounded-xl border border-[#2d2926] p-12 text-center">
            <p className="text-[#555] text-sm mb-4">Hech qanday post yo&apos;q</p>
            <Link href="/admin/posts/new" className="text-[#c9a84c] text-sm hover:underline">
              Birinchi postni yarating →
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
            {posts.map(post => (
              <div
                key={post.id}
                className="glass rounded-xl border border-[#2d2926] p-4 flex items-center gap-4 hover:border-[#c9a84c]/20 transition-colors"
              >
                {post.image_url && (
                  <img
                    src={post.image_url}
                    alt={post.title}
                    className="w-16 h-16 rounded-lg object-cover shrink-0"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      post.published
                        ? 'bg-green-500/15 text-green-400'
                        : 'bg-[#2d2926] text-[#555]'
                    }`}>
                      {post.published ? 'Chop etilgan' : 'Yashirin'}
                    </span>
                    <span className="text-xs text-[#333] bg-[#1a1918] px-2 py-0.5 rounded-full">
                      {post.category}
                    </span>
                  </div>
                  <h3 className="text-sm font-medium text-[#f5f0eb] truncate">{post.title}</h3>
                  <p className="text-xs text-[#555] mt-0.5">{formatDate(post.created_at)}</p>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => togglePublish(post)}
                    className="p-2 text-[#555] hover:text-[#888680] hover:bg-white/5 rounded-lg transition-colors"
                    title={post.published ? 'Yashirish' : 'Nashr qilish'}
                  >
                    {post.published ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                  <Link
                    href={`/admin/posts/edit/${post.id}`}
                    className="p-2 text-[#555] hover:text-[#c9a84c] hover:bg-[#c9a84c]/5 rounded-lg transition-colors"
                  >
                    <Edit2 size={15} />
                  </Link>
                  <button
                    onClick={() => deletePost(post.id)}
                    className="p-2 text-[#555] hover:text-red-400 hover:bg-red-500/5 rounded-lg transition-colors"
                  >
                    <Trash2 size={15} />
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
