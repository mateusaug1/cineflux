import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  Film,
  Languages,
  Play,
  Tag,
  Tv,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { ActivePlayback, Episode, MediaItem } from '../types/media';

interface MediaDetailModalProps {
  item: MediaItem | null;
  onClose: () => void;
  onPlay: (playback: ActivePlayback) => void;
  onUnavailable: (title: string, reason: string) => void;
}

export const MediaDetailModal: React.FC<MediaDetailModalProps> = ({
  item,
  onClose,
  onPlay,
  onUnavailable,
}) => {
  const { t } = useLanguage();
  const [selectedAudio, setSelectedAudio] = useState<string>('Original');
  const [selectedSeason, setSelectedSeason] = useState<number>(1);

  useEffect(() => {
    if (item) {
      setSelectedAudio(item.audioTracks?.[0] || 'Original');
      setSelectedSeason(1);
    }
  }, [item]);

  if (!item) return null;

  const audioOptions =
    item.audioTracks && item.audioTracks.length > 0
      ? item.audioTracks
      : ['Original', 'Português'];

  const handlePlayMovie = () => {
    if (item.kind !== 'movie') return;
    if (!item.videoUrl || !item.videoUrl.trim()) {
      onUnavailable(
        `${item.title} — ${t.modal.movieUnavailableTitle}`,
        t.modal.movieUnavailableReason
      );
      return;
    }
    onPlay({
      title: item.title,
      subtitle: `${item.genre} • ${item.year}`,
      videoUrl: item.videoUrl,
      audioTrack: selectedAudio,
      posterUrl: item.backdropUrl || item.posterUrl,
    });
  };

  const handlePlayEpisode = (episode: Episode, seasonNumber: number) => {
    if (!episode.active) {
      onUnavailable(
        t.modal.unavailableTitle,
        `"${episode.title}" (${episode.id || 'N/A'}) ${t.modal.episodeInactiveReason}`
      );
      return;
    }
    if (!episode.id?.trim() || !episode.videoUrl?.trim()) {
      onUnavailable(
        t.modal.unavailableTitle,
        `"${episode.title}" ${t.modal.episodeInvalidReason}`
      );
      return;
    }
    onPlay({
      title: item.title,
      subtitle: `T${seasonNumber} • ${episode.id} — ${episode.title}`,
      videoUrl: episode.videoUrl,
      audioTrack: selectedAudio,
      posterUrl: episode.thumbnailUrl || item.backdropUrl || item.posterUrl,
    });
  };

  const handleHeroPlaySeries = () => {
    if (item.kind !== 'series') return;
    const currentSeason =
      item.seasons.find((s) => s.seasonNumber === selectedSeason) || item.seasons[0];
    const firstAvailable =
      currentSeason?.episodes.find((ep) => ep.active && ep.videoUrl?.trim()) ||
      currentSeason?.episodes[0];

    if (!firstAvailable) {
      onUnavailable(
        t.modal.noEpisodesTitle,
        `${t.modal.seasonSingular} ${selectedSeason} (${item.title}) ${t.modal.noEpisodesSeasonReason}`
      );
      return;
    }
    handlePlayEpisode(firstAvailable, currentSeason.seasonNumber);
  };

  const activeSeasonData =
    item.kind === 'series'
      ? item.seasons.find((s) => s.seasonNumber === selectedSeason) || item.seasons[0]
      : null;

  return (
    <div
      id="media-detail-overlay"
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 p-3 pt-10 pb-12 backdrop-blur-sm sm:p-6 md:pt-14"
      onClick={onClose}
    >
      <div
        id="media-detail-modal"
        className="relative w-full max-w-4xl overflow-hidden rounded-xl border border-white/10 bg-[#181818] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="modal-close-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#141414]/85 text-white transition hover:bg-[#E50914] cursor-pointer"
          aria-label={t.player.close}
        >
          <X className="h-5 w-5" />
        </button>

        {/* Backdrop Header */}
        <div className="relative h-64 w-full overflow-hidden sm:h-80 md:h-96">
          <img
            src={item.backdropUrl || item.posterUrl}
            alt={item.title}
            className="h-full w-full object-cover"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = item.posterUrl;
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/40 to-black/30" />

          <div className="absolute right-6 bottom-6 left-6 md:right-10 md:left-10">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded bg-[#E50914] px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider">
                {item.kind === 'movie' ? (
                  <>
                    <Film className="h-3.5 w-3.5" />
                    {t.modal.movieBadge}
                  </>
                ) : (
                  <>
                    <Tv className="h-3.5 w-3.5" />
                    {t.modal.seriesBadge}
                  </>
                )}
              </span>
              {item.rating && (
                <span className="rounded border border-zinc-500 bg-black/60 px-2 py-0.5 text-xs font-semibold text-zinc-200">
                  {item.rating}
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-300">
                <Calendar className="h-3.5 w-3.5 text-zinc-400" />
                {item.year}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-300">
                <Tag className="h-3.5 w-3.5 text-zinc-400" />
                {item.genre}
              </span>
            </div>

            <h2 className="font-display text-4xl tracking-wide text-white drop-shadow sm:text-5xl">
              {item.title}
            </h2>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                id="modal-watch-btn"
                onClick={
                  item.kind === 'movie' ? handlePlayMovie : handleHeroPlaySeries
                }
                className="inline-flex items-center gap-2.5 rounded-md bg-[#E50914] px-7 py-3 text-base font-bold text-white shadow-lg transition hover:bg-[#F40612] cursor-pointer"
              >
                <Play className="h-5 w-5 fill-current" />
                {t.modal.watch}
              </button>
              {item.kind === 'movie' && item.duration && (
                <span className="text-sm font-medium text-zinc-300">
                  {t.modal.duration}: {item.duration}
                </span>
              )}
              {item.kind === 'series' && (
                <span className="text-sm font-medium text-zinc-300">
                  {item.totalSeasons}{' '}
                  {item.totalSeasons === 1 ? t.modal.seasonSingular : t.modal.seasonPlural}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Body Content */}
        <div className="space-y-6 p-6 md:p-10">
          {/* Synopsis */}
          <div>
            <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              {t.modal.synopsis}
            </h3>
            <p className="text-sm leading-relaxed text-zinc-200 sm:text-base">
              {item.description}
            </p>
          </div>

          {/* Audio Track / Dubbing Selector */}
          <div className="rounded-lg border border-white/10 bg-[#141414] p-4">
            <div className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-white">
              <Languages className="h-4 w-4 text-[#E50914]" />
              {t.modal.audioTracks}
            </div>
            <div className="flex flex-wrap gap-2">
              {audioOptions.map((track) => {
                const active = selectedAudio === track;
                return (
                  <button
                    key={track}
                    onClick={() => setSelectedAudio(track)}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm cursor-pointer ${
                      active
                        ? 'bg-[#E50914] text-white shadow'
                        : 'border border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500 hover:text-white'
                    }`}
                  >
                    {track}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Seasons & Episodes (for Series) */}
          {item.kind === 'series' && (
            <div className="border-t border-white/10 pt-6">
              <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <h3 className="text-lg font-bold text-white">{t.modal.episodes}</h3>

                {/* Season Selector Tabs */}
                <div className="flex flex-wrap gap-2">
                  {item.seasons.map((season) => (
                    <button
                      key={season.seasonNumber}
                      id={`modal-season-tab-${season.seasonNumber}`}
                      onClick={() => setSelectedSeason(season.seasonNumber)}
                      className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                        selectedSeason === season.seasonNumber
                          ? 'bg-white text-black'
                          : 'border border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500'
                      }`}
                    >
                      {t.modal.seasonSingular} {season.seasonNumber}
                    </button>
                  ))}
                </div>
              </div>

              {/* Episodes List */}
              {activeSeasonData && activeSeasonData.episodes.length > 0 ? (
                <div className="space-y-3">
                  {activeSeasonData.episodes.map((ep, idx) => (
                    <button
                      key={`${ep.id}-${idx}`}
                      id={`modal-episode-${ep.id}`}
                      onClick={() =>
                        handlePlayEpisode(ep, activeSeasonData.seasonNumber)
                      }
                      className={`group flex w-full flex-col gap-3 rounded-lg border p-3 text-left transition sm:flex-row sm:items-center cursor-pointer ${
                        ep.active
                          ? 'border-white/10 bg-[#202020] hover:border-[#E50914]/70 hover:bg-[#262626]'
                          : 'border-red-900/30 bg-[#1a1414] opacity-80 hover:border-red-600/60'
                      }`}
                    >
                      {/* Thumbnail */}
                      <div className="relative h-24 w-full flex-shrink-0 overflow-hidden rounded bg-zinc-900 sm:w-40">
                        <img
                          src={ep.thumbnailUrl || item.backdropUrl || item.posterUrl}
                          alt={ep.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src = item.posterUrl;
                          }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition group-hover:opacity-100">
                          {ep.active ? (
                            <Play className="h-8 w-8 fill-white text-white" />
                          ) : (
                            <AlertCircle className="h-8 w-8 text-[#E50914]" />
                          )}
                        </div>
                      </div>

                      {/* Episode Info */}
                      <div className="flex flex-1 flex-col justify-between gap-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-mono font-semibold text-zinc-400">
                            {idx + 1}. {ep.id}
                          </span>
                          {!ep.active && (
                            <span className="inline-flex items-center gap-1 rounded bg-red-500/15 px-2 py-0.5 text-[11px] font-semibold text-red-400 border border-red-500/30">
                              <AlertCircle className="h-3 w-3" />
                              {t.modal.unavailableBadge}
                            </span>
                          )}
                        </div>
                        <h4 className="text-sm font-semibold text-white group-hover:text-[#E50914] transition-colors sm:text-base">
                          {ep.title}
                        </h4>
                        <p className="text-xs text-zinc-400">
                          {t.modal.selectedAudio}: {selectedAudio}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="rounded-lg border border-dashed border-zinc-700 bg-black/30 p-6 text-center text-sm text-zinc-400">
                  {t.modal.noEpisodesSeason}{' '}
                  {activeSeasonData?.seasonNumber ?? selectedSeason}.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
