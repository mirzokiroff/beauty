import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getAdminFromCookie } from '@/lib/auth';

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const admin = await getAdminFromCookie();
  if (!admin) return NextResponse.json({ error: 'Ruxsat yo\'q' }, { status: 401 });

  const { id } = await params;
  const body = await req.json();
  const { title, description, video_url, thumbnail_url, youtube_url, published } = body;

  db().prepare(
    'UPDATE videos SET title=?, description=?, video_url=?, thumbnail_url=?, youtube_url=?, published=? WHERE id=?'
  ).run(title, description || '', video_url || '', thumbnail_url || '', youtube_url || '', published ? 1 : 0, id);

  return NextResponse.json({ success: true });
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const admin = await getAdminFromCookie();
  if (!admin) return NextResponse.json({ error: 'Ruxsat yo\'q' }, { status: 401 });

  const { id } = await params;
  db().prepare('DELETE FROM videos WHERE id = ?').run(id);
  return NextResponse.json({ success: true });
}
