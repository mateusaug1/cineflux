import React from 'react';
import { ArrowRight, Film, Play, ShieldCheck, Tv } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { LanguageSelector } from './LanguageSelector';

interface LandingPageProps {
  onEnterCatalog: () => void;
  onEnterAdmin: () => void;
  movieCount: number;
  seriesCount: number;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onEnterCatalog,
  onEnterAdmin,
  movieCount,
  seriesCount,
}) => {
  const { t } = useLanguage();

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#141414] text-white flex flex-col justify-between">
      {/* Cinematic red/black gradient background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 15%, rgba(229, 9, 20, 0.28) 0%, rgba(120, 5, 12, 0.14) 38%, rgba(20, 20, 20, 0.96) 78%, #141414 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1800&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          mixBlendMode: 'luminosity',
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/65 to-[#141414]/85" />

      {/* Top Navigation */}
      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 md:px-12">
        <div className="flex items-center gap-2.5">
          <span className="font-display text-4xl tracking-wider text-[#E50914] drop-shadow-[0_2px_12px_rgba(229,9,20,0.45)] md:text-5xl">
            CINEFLUX
          </span>
        </div>

        <div className="flex items-center gap-3">
          <LanguageSelector />
          <button
            id="landing-admin-top-btn"
            onClick={onEnterAdmin}
            className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-black/50 px-4 py-2 text-sm font-medium text-zinc-200 backdrop-blur-md transition hover:border-[#E50914] hover:bg-[#E50914]/15 hover:text-white cursor-pointer"
          >
            <ShieldCheck className="h-4 w-4 text-[#E50914]" />
            {t.landing.adminBtn}
          </button>
        </div>
      </header>

      {/* Center Hero Content */}
      <main className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 py-12 text-center">
        <h1 className="font-display text-6xl leading-none tracking-wide text-white drop-shadow-lg sm:text-7xl md:text-8xl">
          {t.landing.headlineStart}{' '}
          <span className="text-[#E50914]">{t.landing.headlineAccent}</span>
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg md:text-xl">
          {t.landing.subtitle}
        </p>

        {/* Primary CTA */}
        <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row">
          <button
            id="landing-enter-btn"
            onClick={onEnterCatalog}
            className="group inline-flex items-center gap-3 rounded-md bg-[#E50914] px-8 py-4 text-lg font-bold text-white shadow-[0_0_30px_rgba(229,9,20,0.45)] transition-all duration-200 hover:scale-[1.03] hover:bg-[#F40612] active:scale-[0.99] cursor-pointer"
          >
            <Play className="h-5 w-5 fill-current" />
            {t.landing.enterCatalog}
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>

          <button
            id="landing-admin-cta-btn"
            onClick={onEnterAdmin}
            className="inline-flex items-center gap-2 rounded-md border border-zinc-700 bg-zinc-900/80 px-6 py-4 text-base font-semibold text-zinc-200 backdrop-blur-sm transition hover:border-zinc-500 hover:bg-zinc-800 hover:text-white cursor-pointer"
          >
            <ShieldCheck className="h-5 w-5 text-[#E50914]" />
            {t.landing.adminPanel}
          </button>
        </div>

        {/* Quick Catalog Stats */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-zinc-400">
          <div className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-4 py-2">
            <Film className="h-4 w-4 text-[#E50914]" />
            <span>
              <strong className="text-white">{movieCount}</strong> {t.landing.moviesCount}
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-4 py-2">
            <Tv className="h-4 w-4 text-[#E50914]" />
            <span>
              <strong className="text-white">{seriesCount}</strong> {t.landing.seriesCount}
            </span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 border-t border-white/10 px-6 py-6 text-xs text-zinc-500 sm:flex-row md:px-12">
        <p>{t.landing.footerText}</p>
        <button
          id="landing-admin-footer-btn"
          onClick={onEnterAdmin}
          className="text-zinc-400 underline-offset-4 transition hover:text-white hover:underline cursor-pointer"
        >
          {t.landing.adminAccess}
        </button>
      </footer>
    </div>
  );
};
