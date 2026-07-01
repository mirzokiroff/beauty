import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getAdminFromCookie } from '@/lib/auth';

export async function GET() {
  const rows = db().prepare('SELECT key, value FROM settings').all() as { key: string; value: string }[];
  const settings: Record<string, string> = {};
  for (const row of rows) settings[row.key] = row.value;
  return NextResponse.json({ settings });
}

export async function PUT(req: NextRequest) {
  const admin = await getAdminFromCookie();
  if (!admin) return NextResponse.json({ error: 'Ruxsat yo\'q' }, { status: 401 });

  const body = await req.json();
  const update = db().prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)');
  const updateMany = db().transaction((entries: [string, string][]) => {
    for (const [key, value] of entries) update.run(key, value);
  });

  updateMany(Object.entries(body));
  return NextResponse.json({ success: true });
}
