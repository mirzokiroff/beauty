import { db } from '@/lib/db';
import Navbar from '@/components/public/Navbar';
import Hero from '@/components/public/Hero';
import ServicesSection from '@/components/public/ServicesSection';
import PostsSection from '@/components/public/PostsSection';
import GallerySection from '@/components/public/GallerySection';
import VideosSection from '@/components/public/VideosSection';
import AboutSection from '@/components/public/AboutSection';
import ContactSection from '@/components/public/ContactSection';
import Footer from '@/components/public/Footer';

export const dynamic = 'force-dynamic';

function getSettings(): Record<string, string> {
  const rows = db().prepare('SELECT key, value FROM settings').all() as { key: string; value: string }[];
  const s: Record<string, string> = {};
  for (const r of rows) s[r.key] = r.value;
  return s;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = any;

export default function HomePage() {
  const s = getSettings();
  const services = db().prepare('SELECT * FROM services WHERE published=1 ORDER BY sort_order ASC').all() as Row[];
  const posts = db().prepare('SELECT * FROM posts WHERE published=1 ORDER BY created_at DESC LIMIT 6').all() as Row[];
  const gallery = db().prepare('SELECT * FROM gallery WHERE published=1 ORDER BY created_at DESC LIMIT 20').all() as Row[];
  const videos = db().prepare('SELECT * FROM videos WHERE published=1 ORDER BY created_at DESC LIMIT 6').all() as Row[];

  return (
    <main className="min-h-screen">
      <Navbar salonName={s.salon_name || 'Beauty Salon'} />
      <Hero
        title={s.hero_title || "Go'zalligingizni kashf eting"}
        subtitle={s.hero_subtitle || ''}
      />
      <ServicesSection services={services} />
      <GallerySection items={gallery} />
      <PostsSection posts={posts} />
      <VideosSection videos={videos} />
      <AboutSection
        text={s.about_text || ''}
        phone={s.salon_phone || ''}
        address={s.salon_address || ''}
        workingHours={s.working_hours || ''}
        instagram={s.salon_instagram}
        telegram={s.salon_telegram}
        facebook={s.salon_facebook}
      />
      <ContactSection services={services} phone={s.salon_phone || ''} />
      <Footer
        salonName={s.salon_name || 'Beauty Salon'}
        phone={s.salon_phone || ''}
        address={s.salon_address || ''}
        instagram={s.salon_instagram}
        telegram={s.salon_telegram}
        facebook={s.salon_facebook}
      />
    </main>
  );
}
