import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Film, Play, Tv } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { MediaItem } from '../types/media';

interface MediaRowProps {
  title: string;
  items: MediaItem[];
  onSelect: (item: MediaItem) => void;
}

export const MediaRow: React.FC<MediaRowProps> = ({ title, items, onSelect }) => {
  const { t } = useLanguage();
  const rowRef = useRef<HTMLDivElement>(null);

  const scrollBy = (direction: 'left' | 'right') => {
    if (!rowRef.current) return;
    const distance = rowRef.current.clientWidth * 0.8;
    rowRef.current.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  if (items.length === 0) {
    return null;
  }

  return (
    <section className="relative mb-10 px-4 md:px-10">
      <div className="mb-3.5 flex items-center justify-between">
        <h2 className="text-lg font-bold tracking-tight text-white md:text-2xl">{title}</h2>
        <span className="text-xs font-medium text-zinc-400">
          {items.length} {items.length === 1 ? t.home.titleSingular : t.home.titlePlural}
        </span>
      </div>

      <div className="group/row relative">
        {/* Left Scroll Button */}
        <button
          onClick={() => scrollBy('left')}
          aria-label={`Scroll ${title} left`}
          className="absolute top-0 bottom-0 left-0 z-20 hidden w-11 items-center justify-center rounded-r-md bg-black/70 text-white opacity-0 backdrop-blur-sm transition group-hover/row:opacity-100 hover:bg-black/90 md:flex cursor-pointer"
        >
          <ChevronLeft className="h-7 w-7" />
        </button>

        {/* Horizontal Carousel */}
        <div
          ref={rowRef}
          className="scrollbar-hide flex gap-3.5 overflow-x-auto scroll-smooth py-2 md:gap-4"
        >
          {items.map((item) => (
            <button
              key={item.id}
              id={`media-card-${item.id}`}
              onClick={() => onSelect(item)}
              className="group/card relative w-40 flex-shrink-0 overflow-hidden rounded-md bg-[#181818] text-left transition-all duration-300 hover:z-10 hover:scale-105 hover:shadow-[0_12px_32px_rgba(0,0,0,0.85)] sm:w-44 md:w-52 cursor-pointer"
            >
              {/* Poster */}
              <div className="relative aspect-[2/3] w-full overflow-hidden bg-zinc-900">
                <img
                  src={item.posterUrl}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-110"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=60';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-black/30" />

                {/* Type Badge */}
                <span
                  className={`absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider shadow ${
                    item.kind === 'movie'
                      ? 'bg-[#E50914] text-white'
                      : 'bg-zinc-900/90 text-zinc-100 border border-white/20'
                  }`}
                >
                  {item.kind === 'movie' ? (
                    <>
                      <Film className="h-3 w-3" />
                      {t.modal.movieBadge}
                    </>
                  ) : (
                    <>
                      <Tv className="h-3 w-3 text-[#E50914]" />
                      {t.modal.seriesBadge}
                    </>
                  )}
                </span>

                {/* Hover Play Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-200 group-hover/card:opacity-100">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E50914] text-white shadow-lg">
                    <Play className="h-5 w-5 fill-current ml-0.5" />
                  </span>
                </div>
              </div>

              {/* Card Info */}
              <div className="p-3">
                <h3 className="truncate text-sm font-semibold text-white group-hover/card:text-[#E50914] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1 truncate text-xs text-zinc-400">
                  {item.genre} • {item.year}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Right Scroll Button */}
        <button
          onClick={() => scrollBy('right')}
          aria-label={`Rolar ${title} para a direita`}
          className="absolute top-0 right-0 bottom-0 z-20 hidden w-11 items-center justify-center rounded-l-md bg-black/70 text-white opacity-0 backdrop-blur-sm transition group-hover/row:opacity-100 hover:bg-black/90 md:flex cursor-pointer"
        >
          <ChevronRight className="h-7 w-7" />
        </button>
      </div>
    </section>
  );
};
