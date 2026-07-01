import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getAdminFromCookie } from '@/lib/auth';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const adminOnly = searchParams.get('admin') === '1';
  const category = searchParams.get('category');
  const limit = parseInt(searchParams.get('limit') || '20');
  const offset = parseInt(searchParams.get('offset') || '0');

  if (adminOnly) {
    const admin = await getAdminFromCookie();
    if (!admin) return NextResponse.json({ error: 'Ruxsat yo\'q' }, { status: 401 });
  }

  let query = 'SELECT * FROM posts';
  const params: (string | number)[] = [];
  const conditions: string[] = [];

  if (!adminOnly) conditions.push('published = 1');
  if (category) { conditions.push('category = ?'); params.push(category); }
  if (conditions.length) query += ' WHERE ' + conditions.join(' AND ');
  query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
  params.push(limit, offset);

  const posts = db().prepare(query).all(...params);
  const total = (db().prepare('SELECT COUNT(*) as c FROM posts' + (conditions.length ? ' WHERE ' + conditions.join(' AND ') : '')).get(...params.slice(0, -2)) as { c: number }).c;

  return NextResponse.json({ posts, total });
}

export async function POST(req: NextRequest) {
  const admin = await getAdminFromCookie();
  if (!admin) return NextResponse.json({ error: 'Ruxsat yo\'q' }, { status: 401 });

  const body = await req.json();
  const { title, content, image_url, category = 'general', published = 1 } = body;

  if (!title) return NextResponse.json({ error: 'Sarlavha kiritilishi shart' }, { status: 400 });

  const result = db().prepare(
    'INSERT INTO posts (title, content, image_url, category, published) VALUES (?, ?, ?, ?, ?)'
  ).run(title, content || '', image_url || '', category, published ? 1 : 0);

  const post = db().prepare('SELECT * FROM posts WHERE id = ?').get(result.lastInsertRowid);
  return NextResponse.json({ post }, { status: 201 });
}
