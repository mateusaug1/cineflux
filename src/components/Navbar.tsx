import React, { useEffect, useState } from 'react';
import { Home, Search, Settings, X } from 'lucide-react';

export type CatalogFilter = 'all' | 'movies' | 'series';

interface NavbarProps {
  activeFilter: CatalogFilter;
  onChangeFilter: (filter: CatalogFilter) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onGoLanding: () => void;
  onGoAdmin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeFilter,
  onChangeFilter,
  searchQuery,
  onSearchChange,
  onGoLanding,
  onGoAdmin,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#141414]/95 backdrop-blur-md shadow-lg border-b border-white/5'
          : 'bg-gradient-to-b from-black/85 via-black/45 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-3.5 md:px-10">
        {/* Left: Logo & Nav Links */}
        <div className="flex items-center gap-6 md:gap-10">
          <button
            id="nav-logo-btn"
            onClick={onGoLanding}
            className="font-display text-3xl tracking-wider text-[#E50914] transition hover:opacity-90 md:text-4xl cursor-pointer"
            title="Voltar à tela inicial"
          >
            CINEFLUX
          </button>

          <nav className="hidden items-center gap-5 text-sm font-medium sm:flex">
            <button
              id="nav-filter-all"
              onClick={() => onChangeFilter('all')}
              className={`transition cursor-pointer ${
                activeFilter === 'all'
                  ? 'font-semibold text-white'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Início
            </button>
            <button
              id="nav-filter-movies"
              onClick={() => onChangeFilter('movies')}
              className={`transition cursor-pointer ${
                activeFilter === 'movies'
                  ? 'font-semibold text-white'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Filmes
            </button>
            <button
              id="nav-filter-series"
              onClick={() => onChangeFilter('series')}
              className={`transition cursor-pointer ${
                activeFilter === 'series'
                  ? 'font-semibold text-white'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Séries
            </button>
          </nav>
        </div>

        {/* Right: Search + Home + Admin */}
        <div className="flex items-center gap-3">
          {searchOpen ? (
            <div className="flex items-center gap-2 rounded-md border border-zinc-600 bg-black/80 px-3 py-1.5 backdrop-blur-sm">
              <Search className="h-4 w-4 text-zinc-400" />
              <input
                id="nav-search-input"
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Buscar título ou gênero..."
                className="w-36 bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none sm:w-56"
              />
              <button
                id="nav-search-close"
                onClick={() => {
                  onSearchChange('');
                  setSearchOpen(false);
                }}
                className="text-zinc-400 hover:text-white cursor-pointer"
                aria-label="Limpar busca"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              id="nav-search-open"
              onClick={() => setSearchOpen(true)}
              className="rounded-md p-2 text-zinc-300 transition hover:bg-white/10 hover:text-white cursor-pointer"
              aria-label="Buscar"
              title="Buscar filmes e séries"
            >
              <Search className="h-5 w-5" />
            </button>
          )}

          <button
            id="nav-landing-btn"
            onClick={onGoLanding}
            className="hidden items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:bg-white/15 sm:inline-flex cursor-pointer"
            title="Tela Inicial"
          >
            <Home className="h-3.5 w-3.5" />
            Início
          </button>

          <button
            id="nav-admin-btn"
            onClick={onGoAdmin}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#E50914] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#F40612] sm:text-sm cursor-pointer"
          >
            <Settings className="h-4 w-4" />
            Admin
          </button>
        </div>
      </div>

      {/* Mobile Filter Bar */}
      <div className="flex items-center gap-4 border-t border-white/5 bg-black/50 px-4 py-2 text-xs font-medium sm:hidden">
        <button
          onClick={() => onChangeFilter('all')}
          className={activeFilter === 'all' ? 'text-white font-semibold' : 'text-zinc-400'}
        >
          Início
        </button>
        <button
          onClick={() => onChangeFilter('movies')}
          className={activeFilter === 'movies' ? 'text-white font-semibold' : 'text-zinc-400'}
        >
          Filmes
        </button>
        <button
          onClick={() => onChangeFilter('series')}
          className={activeFilter === 'series' ? 'text-white font-semibold' : 'text-zinc-400'}
        >
          Séries
        </button>
      </div>
    </header>
  );
};
