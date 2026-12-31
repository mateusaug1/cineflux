import React, { useMemo, useState } from 'react';
import { Info, Play, Sparkles } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import type { ActivePlayback, MediaItem } from '../types/media';
import { MediaDetailModal } from './MediaDetailModal';
import { MediaRow } from './MediaRow';
import { Navbar, type CatalogFilter } from './Navbar';
import { UnavailablePopup } from './UnavailablePopup';
import { VideoPlayerModal } from './VideoPlayerModal';

interface HomeCatalogProps {
  onGoLanding: () => void;
  onGoAdmin: () => void;
}

export const HomeCatalog: React.FC<HomeCatalogProps> = ({
  onGoLanding,
  onGoAdmin,
}) => {
  const { db } = useCatalog();
  const [filter, setFilter] = useState<CatalogFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);
  const [playback, setPlayback] = useState<ActivePlayback | null>(null);
  const [unavailable, setUnavailable] = useState<{
    open: boolean;
    title: string;
    reason: string;
  }>({ open: false, title: '', reason: '' });

  const movieItems: MediaItem[] = useMemo(
    () => db.movies.map((m) => ({ ...m, kind: 'movie' as const })),
    [db.movies]
  );

  const seriesItems: MediaItem[] = useMemo(
    () => db.series.map((s) => ({ ...s, kind: 'series' as const })),
    [db.series]
  );

  const query = searchQuery.trim().toLowerCase();

  const filteredMovies = useMemo(() => {
    if (!query) return movieItems;
    return movieItems.filter(
      (m) =>
        m.title.toLowerCase().includes(query) ||
        m.genre.toLowerCase().includes(query)
    );
  }, [movieItems, query]);

  const filteredSeries = useMemo(() => {
    if (!query) return seriesItems;
    return seriesItems.filter(
      (s) =>
        s.title.toLowerCase().includes(query) ||
        s.genre.toLowerCase().includes(query)
    );
  }, [seriesItems, query]);

  const featuredItem: MediaItem | null =
    movieItems[0] || seriesItems[0] || null;

  const triggerUnavailable = (title: string, reason: string) => {
    setUnavailable({ open: true, title, reason });
  };

  const handleHeroPlay = () => {
    if (!featuredItem) return;
    if (featuredItem.kind === 'movie') {
      if (!featuredItem.videoUrl?.trim()) {
        triggerUnavailable(
          `${featuredItem.title} — Indisponível`,
          'Nenhuma URL de vídeo válida foi cadastrada.'
        );
        return;
      }
      setPlayback({
        title: featuredItem.title,
        subtitle: `${featuredItem.genre} • ${featuredItem.year}`,
        videoUrl: featuredItem.videoUrl,
        audioTrack: featuredItem.audioTracks?.[0] || 'Original',
        posterUrl: featuredItem.backdropUrl || featuredItem.posterUrl,
      });
    } else {
      setSelectedItem(featuredItem);
    }
  };

  return (
    <div className="min-h-screen bg-[#141414] pb-16 text-white">
      <Navbar
        activeFilter={filter}
        onChangeFilter={setFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onGoLanding={onGoLanding}
        onGoAdmin={onGoAdmin}
      />

      {/* Hero Banner (shown when not searching) */}
      {featuredItem && !query && (
        <section className="relative mb-8 flex min-h-[72vh] w-full items-end overflow-hidden pt-20">
          <img
            src={featuredItem.backdropUrl || featuredItem.posterUrl}
            alt={featuredItem.title}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-black/50" />

          <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 pb-12 md:px-10 md:pb-16">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded bg-[#E50914]/90 px-2.5 py-1 text-xs font-bold uppercase tracking-widest text-white">
                <Sparkles className="h-3.5 w-3.5" />
                Destaque CineFlux
              </div>

              <h1 className="font-display text-5xl leading-none tracking-wide text-white drop-shadow-lg sm:text-6xl md:text-7xl">
                {featuredItem.title}
              </h1>

              <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-200 sm:text-base md:text-lg">
                {featuredItem.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  id="hero-watch-btn"
                  onClick={handleHeroPlay}
                  className="inline-flex items-center gap-2.5 rounded-md bg-[#E50914] px-7 py-3 text-base font-bold text-white shadow-lg transition hover:bg-[#F40612] cursor-pointer"
                >
                  <Play className="h-5 w-5 fill-current" />
                  Assistir
                </button>
                <button
                  id="hero-info-btn"
                  onClick={() => setSelectedItem(featuredItem)}
                  className="inline-flex items-center gap-2 rounded-md bg-white/20 px-6 py-3 text-base font-semibold text-white backdrop-blur-md transition hover:bg-white/30 cursor-pointer"
                >
                  <Info className="h-5 w-5" />
                  Mais Informações
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Spacer if searching */}
      {query && <div className="pt-24" />}

      {/* Catalog Carousels */}
      <main className="relative z-10 mx-auto max-w-[1600px]">
        {(filter === 'all' || filter === 'movies') && (
          <MediaRow
            title="Filmes"
            items={filteredMovies}
            onSelect={setSelectedItem}
          />
        )}

        {(filter === 'all' || filter === 'series') && (
          <MediaRow
            title="Séries"
            items={filteredSeries}
            onSelect={setSelectedItem}
          />
        )}

        {filteredMovies.length === 0 && filteredSeries.length === 0 && (
          <div className="mx-4 rounded-xl border border-zinc-800 bg-[#181818] p-12 text-center md:mx-10">
            <p className="text-lg font-semibold text-zinc-200">
              Nenhum título encontrado para &ldquo;{searchQuery}&rdquo;.
            </p>
            <p className="mt-1 text-sm text-zinc-400">
              Tente outro termo ou adicione novos títulos no Painel Admin.
            </p>
          </div>
        )}
      </main>

      {/* Detail Modal */}
      <MediaDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onPlay={(pb) => setPlayback(pb)}
        onUnavailable={triggerUnavailable}
      />

      {/* Video Player */}
      <VideoPlayerModal
        playback={playback}
        onClose={() => setPlayback(null)}
        onPlaybackError={(reason) =>
          triggerUnavailable('Erro na Reprodução', reason)
        }
      />

      {/* Unavailable Error Pop-up */}
      <UnavailablePopup
        isOpen={unavailable.open}
        title={unavailable.title}
        reason={unavailable.reason}
        onClose={() => setUnavailable({ open: false, title: '', reason: '' })}
      />
    </div>
  );
};
