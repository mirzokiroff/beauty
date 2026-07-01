import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin Panel — Beauty Salon',
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
