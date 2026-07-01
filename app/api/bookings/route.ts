import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getAdminFromCookie } from '@/lib/auth';

export async function GET(req: NextRequest) {
  const admin = await getAdminFromCookie();
  if (!admin) return NextResponse.json({ error: 'Ruxsat yo\'q' }, { status: 401 });

  const bookings = db().prepare('SELECT * FROM bookings ORDER BY created_at DESC').all();
  return NextResponse.json({ bookings });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, phone, service, message } = body;

  if (!name || !phone) return NextResponse.json({ error: 'Ism va telefon raqam kiritilishi shart' }, { status: 400 });

  const result = db().prepare(
    'INSERT INTO bookings (name, phone, service, message) VALUES (?, ?, ?, ?)'
  ).run(name, phone, service || '', message || '');

  return NextResponse.json({ success: true, id: result.lastInsertRowid }, { status: 201 });
}
