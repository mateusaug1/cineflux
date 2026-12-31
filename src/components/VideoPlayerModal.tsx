import React, { useState } from 'react';
import { ArrowLeft, Volume2, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { ActivePlayback } from '../types/media';

interface VideoPlayerModalProps {
  playback: ActivePlayback | null;
  onClose: () => void;
  onPlaybackError: (reason: string) => void;
}

function getEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtube.com')) {
      const v = parsed.searchParams.get('v');
      if (v) return `https://www.youtube.com/embed/${v}?autoplay=1`;
      if (parsed.pathname.startsWith('/embed/')) return url;
    }
    if (parsed.hostname === 'youtu.be') {
      const id = parsed.pathname.slice(1);
      if (id) return `https://www.youtube.com/embed/${id}?autoplay=1`;
    }
    if (parsed.hostname.includes('vimeo.com')) {
      const id = parsed.pathname.split('/').filter(Boolean).pop();
      if (id) return `https://player.vimeo.com/video/${id}?autoplay=1`;
    }
  } catch {
    return null;
  }
  return null;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({
  playback,
  onClose,
  onPlaybackError,
}) => {
  const { t } = useLanguage();
  const [hasError, setHasError] = useState(false);

  if (!playback) return null;

  const embedUrl = getEmbedUrl(playback.videoUrl);

  return (
    <div
      id="video-player-modal"
      className="fixed inset-0 z-[60] flex flex-col bg-black text-white"
    >
      {/* Top Player Controls */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#141414]/90 px-4 py-3 backdrop-blur-md md:px-8">
        <div className="flex items-center gap-3">
          <button
            id="player-back-btn"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-md bg-white/10 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-white/20 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.player.back}
          </button>
          <div>
            <h3 className="text-sm font-bold text-white md:text-base">{playback.title}</h3>
            {playback.subtitle && (
              <p className="text-xs text-zinc-400">{playback.subtitle}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs text-zinc-300 sm:inline-flex">
            <Volume2 className="h-3.5 w-3.5 text-[#E50914]" />
            {t.player.audio}: {playback.audioTrack}
          </span>
          <button
            id="player-close-btn"
            onClick={onClose}
            className="rounded-full p-2 text-zinc-400 transition hover:bg-white/10 hover:text-white cursor-pointer"
            aria-label={t.player.close}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Video Surface */}
      <div className="relative flex flex-1 items-center justify-center bg-black p-2 md:p-6">
        {embedUrl ? (
          <iframe
            src={embedUrl}
            title={playback.title}
            className="h-full w-full max-w-6xl rounded-lg border border-white/10"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <video
            key={playback.videoUrl}
            src={playback.videoUrl}
            poster={playback.posterUrl}
            controls
            autoPlay
            playsInline
            onError={() => {
              if (!hasError) {
                setHasError(true);
                onClose();
                onPlaybackError(t.player.playbackErrorReason);
              }
            }}
            className="max-h-[85vh] w-full max-w-6xl rounded-lg bg-black shadow-2xl outline-none"
          />
        )}
      </div>
    </div>
  );
};
