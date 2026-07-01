import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getAdminFromCookie } from '@/lib/auth';

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const admin = await getAdminFromCookie();
  if (!admin) return NextResponse.json({ error: 'Ruxsat yo\'q' }, { status: 401 });

  const { id } = await params;
  db().prepare('DELETE FROM gallery WHERE id = ?').run(id);
  return NextResponse.json({ success: true });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const admin = await getAdminFromCookie();
  if (!admin) return NextResponse.json({ error: 'Ruxsat yo\'q' }, { status: 401 });

  const { id } = await params;
  const body = await req.json();
  const { title, category, published } = body;

  db().prepare('UPDATE gallery SET title=?, category=?, published=? WHERE id=?')
    .run(title || '', category || 'general', published ? 1 : 0, id);

  return NextResponse.json({ success: true });
}
