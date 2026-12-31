import React from 'react';
import { Play } from 'lucide-react';
import type { MediaItem } from '../types/media';

interface Props { title: string; items: MediaItem[]; onSelect: (item: MediaItem) => void }

export const MediaRow: React.FC<Props> = ({ title, items, onSelect }) =>
  items.length === 0 ? null : (
    <section className="mb-10 px-3 md:px-10">
      <h2 className="mb-4 text-xl font-bold">{title}</h2>
      <div className="grid grid-cols-1 gap-x-4 gap-y-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((item) => (
          <button key={item.id} id={`media-card-${item.id}`} onClick={() => onSelect(item)} className="group text-left cursor-pointer">
            <div className="relative aspect-video overflow-hidden rounded-xl bg-zinc-900">
              <img src={item.backdropUrl || item.posterUrl} alt="" loading="lazy" className="h-full w-full object-cover" />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">
                <Play className="h-10 w-10 fill-current" />
              </div>
            </div>
            <h3 className="mt-3 line-clamp-2 font-semibold leading-snug">{item.title}</h3>
            <p className="text-sm text-zinc-400">{item.genre} • {item.year}</p>
          </button>
        ))}
      </div>
    </section>
  );
