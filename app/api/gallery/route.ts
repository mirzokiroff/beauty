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
    ? 'SELECT * FROM gallery ORDER BY created_at DESC'
    : 'SELECT * FROM gallery WHERE published = 1 ORDER BY created_at DESC';

  const items = db().prepare(query).all();
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  const admin = await getAdminFromCookie();
  if (!admin) return NextResponse.json({ error: 'Ruxsat yo\'q' }, { status: 401 });

  const body = await req.json();
  const { title, image_url, category = 'general', published = 1 } = body;

  if (!image_url) return NextResponse.json({ error: 'Rasm yuklanishi shart' }, { status: 400 });

  const result = db().prepare(
    'INSERT INTO gallery (title, image_url, category, published) VALUES (?, ?, ?, ?)'
  ).run(title || '', image_url, category, published ? 1 : 0);

  const item = db().prepare('SELECT * FROM gallery WHERE id = ?').get(result.lastInsertRowid);
  return NextResponse.json({ item }, { status: 201 });
}
