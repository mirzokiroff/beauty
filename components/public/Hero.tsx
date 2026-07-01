'use client';

interface HeroProps {
  title: string;
  subtitle: string;
}

export default function Hero({ title, subtitle }: HeroProps) {
  function scrollTo(id: string) {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f0e0e] via-[#1a1612] to-[#0f0e0e]" />

      {/* Decorative circles */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-[#c9a84c]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 rounded-full bg-[#e8a0b4]/5 blur-3xl pointer-events-none" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(#c9a84c 1px, transparent 1px), linear-gradient(90deg, #c9a84c 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#c9a84c]/30 bg-[#c9a84c]/10 text-[#c9a84c] text-sm mb-8 fade-in-up">
          <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c] animate-pulse" />
          Professional Beauty Salon
        </div>

        <h1
          className="font-['Playfair_Display'] text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6 fade-in-up"
          style={{ animationDelay: '0.1s' }}
        >
          <span className="text-[#f5f0eb]">{title.split(' ').slice(0, -1).join(' ')}</span>
          {' '}
          <span className="gradient-text">{title.split(' ').slice(-1)[0]}</span>
        </h1>

        <p
          className="text-lg sm:text-xl text-[#888680] max-w-2xl mx-auto mb-10 leading-relaxed fade-in-up"
          style={{ animationDelay: '0.2s' }}
        >
          {subtitle}
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center fade-in-up"
          style={{ animationDelay: '0.3s' }}
        >
          <button
            onClick={() => scrollTo('#contact')}
            className="px-8 py-3.5 bg-[#c9a84c] hover:bg-[#e8c66d] text-black font-semibold rounded-lg transition-colors text-base"
          >
            Yozilish
          </button>
          <button
            onClick={() => scrollTo('#services')}
            className="px-8 py-3.5 border border-[#c9a84c]/40 hover:border-[#c9a84c] text-[#f5f0eb] rounded-lg transition-colors text-base hover:bg-[#c9a84c]/5"
          >
            Xizmatlar →
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-[#c9a84c]" />
          <span className="text-xs text-[#888680] rotate-0">scroll</span>
        </div>
      </div>
    </section>
  );
}
