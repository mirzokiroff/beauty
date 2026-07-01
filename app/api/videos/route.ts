import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getAdminFromCookie } from '@/lib/auth';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const adminOnly = searchParams.get('admin') === '1';

  if (adminOnly) {
    const admin = await getAdminFromCookie();
    if (!admin) return NextResponse.json({ error: 'Ruxsat yo\'q' }, { status: 401 });
  }

  const query = adminOnly
    ? 'SELECT * FROM videos ORDER BY created_at DESC'
    : 'SELECT * FROM videos WHERE published = 1 ORDER BY created_at DESC';

  const videos = db().prepare(query).all();
  return NextResponse.json({ videos });
}

export async function POST(req: NextRequest) {
  const admin = await getAdminFromCookie();
  if (!admin) return NextResponse.json({ error: 'Ruxsat yo\'q' }, { status: 401 });

  const body = await req.json();
  const { title, description, video_url, thumbnail_url, youtube_url, published = 1 } = body;

  if (!title) return NextResponse.json({ error: 'Sarlavha kiritilishi shart' }, { status: 400 });

  const result = db().prepare(
    'INSERT INTO videos (title, description, video_url, thumbnail_url, youtube_url, published) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(title, description || '', video_url || '', thumbnail_url || '', youtube_url || '', published ? 1 : 0);

  const video = db().prepare('SELECT * FROM videos WHERE id = ?').get(result.lastInsertRowid);
  return NextResponse.json({ video }, { status: 201 });
}
