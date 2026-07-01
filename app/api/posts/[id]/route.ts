import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getAdminFromCookie } from '@/lib/auth';

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = db().prepare('SELECT * FROM posts WHERE id = ?').get(id);
  if (!post) return NextResponse.json({ error: 'Topilmadi' }, { status: 404 });
  return NextResponse.json({ post });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const admin = await getAdminFromCookie();
  if (!admin) return NextResponse.json({ error: 'Ruxsat yo\'q' }, { status: 401 });

  const { id } = await params;
  const body = await req.json();
  const { title, content, image_url, category, published } = body;

  db().prepare(
    'UPDATE posts SET title=?, content=?, image_url=?, category=?, published=?, updated_at=datetime(\'now\') WHERE id=?'
  ).run(title, content || '', image_url || '', category || 'general', published ? 1 : 0, id);

  const post = db().prepare('SELECT * FROM posts WHERE id = ?').get(id);
  return NextResponse.json({ post });
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const admin = await getAdminFromCookie();
  if (!admin) return NextResponse.json({ error: 'Ruxsat yo\'q' }, { status: 401 });

  const { id } = await params;
  db().prepare('DELETE FROM posts WHERE id = ?').run(id);
  return NextResponse.json({ success: true });
}
