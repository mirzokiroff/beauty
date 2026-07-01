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
    ? 'SELECT * FROM services ORDER BY sort_order ASC'
    : 'SELECT * FROM services WHERE published = 1 ORDER BY sort_order ASC';

  const services = db().prepare(query).all();
  return NextResponse.json({ services });
}

export async function POST(req: NextRequest) {
  const admin = await getAdminFromCookie();
  if (!admin) return NextResponse.json({ error: 'Ruxsat yo\'q' }, { status: 401 });

  const body = await req.json();
  const { name, description, price, duration, image_url, sort_order = 0, published = 1 } = body;

  if (!name) return NextResponse.json({ error: 'Nomi kiritilishi shart' }, { status: 400 });

  const result = db().prepare(
    'INSERT INTO services (name, description, price, duration, image_url, sort_order, published) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).run(name, description || '', price || '', duration || '', image_url || '', sort_order, published ? 1 : 0);

  const service = db().prepare('SELECT * FROM services WHERE id = ?').get(result.lastInsertRowid);
  return NextResponse.json({ service }, { status: 201 });
}
