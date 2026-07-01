import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { db } from '@/lib/db';
import { signToken, verifyToken, COOKIE } from '@/lib/auth';
import { cookies } from 'next/headers';

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();

  const admin = db().prepare('SELECT * FROM admins WHERE email = ?').get(email) as
    | { id: number; email: string; password_hash: string; name: string }
    | undefined;

  if (!admin || !bcrypt.compareSync(password, admin.password_hash)) {
    return NextResponse.json({ error: 'Email yoki parol noto\'g\'ri' }, { status: 401 });
  }

  const token = signToken({ id: admin.id, email: admin.email });
  const res = NextResponse.json({ success: true, name: admin.name });
  res.cookies.set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ success: true });
  res.cookies.delete(COOKIE);
  return res;
}

export async function GET(req: NextRequest) {
  const token = req.cookies.get(COOKIE)?.value;
  if (!token) return NextResponse.json({ authenticated: false });
  const payload = verifyToken(token);
  if (!payload) return NextResponse.json({ authenticated: false });
  const admin = db().prepare('SELECT id, email, name FROM admins WHERE id = ?').get(payload.id) as
    | { id: number; email: string; name: string }
    | undefined;
  if (!admin) return NextResponse.json({ authenticated: false });
  return NextResponse.json({ authenticated: true, admin });
}
