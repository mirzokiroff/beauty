import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

const SECRET = process.env.JWT_SECRET || 'beauty-salon-super-secret-2024';
const COOKIE = 'bs_admin_token';

export function signToken(payload: object): string {
  return jwt.sign(payload, SECRET, { expiresIn: '7d' });
}

export function verifyToken(token: string): { id: number; email: string } | null {
  try {
    return jwt.verify(token, SECRET) as { id: number; email: string };
  } catch {
    return null;
  }
}

export async function getAdminFromCookie(): Promise<{ id: number; email: string } | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE)?.value;
  if (!token) return null;
  return verifyToken(token);
}

export { COOKIE };
