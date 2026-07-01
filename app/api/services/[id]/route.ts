import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getAdminFromCookie } from '@/lib/auth';

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const admin = await getAdminFromCookie();
  if (!admin) return NextResponse.json({ error: 'Ruxsat yo\'q' }, { status: 401 });

  const { id } = await params;
  const body = await req.json();
  const { name, description, price, duration, image_url, sort_order, published } = body;

  db().prepare(
    'UPDATE services SET name=?, description=?, price=?, duration=?, image_url=?, sort_order=?, published=? WHERE id=?'
  ).run(name, description || '', price || '', duration || '', image_url || '', sort_order || 0, published ? 1 : 0, id);

  return NextResponse.json({ success: true });
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const admin = await getAdminFromCookie();
  if (!admin) return NextResponse.json({ error: 'Ruxsat yo\'q' }, { status: 401 });

  const { id } = await params;
  db().prepare('DELETE FROM services WHERE id = ?').run(id);
  return NextResponse.json({ success: true });
}
