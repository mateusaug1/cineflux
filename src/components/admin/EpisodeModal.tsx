import React, { useEffect, useState } from 'react';
import { Save, X } from 'lucide-react';
import type { Episode } from '../../types/media';

interface EpisodeModalProps {
  isOpen: boolean;
  seasonNumber: number;
  initialEpisode?: Episode | null;
  onClose: () => void;
  onSave: (episode: Episode) => void;
}

export const EpisodeModal: React.FC<EpisodeModalProps> = ({
  isOpen,
  seasonNumber,
  initialEpisode,
  onClose,
  onSave,
}) => {
  const [id, setId] = useState('');
  const [title, setTitle] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [active, setActive] = useState(true);

  useEffect(() => {
    if (initialEpisode) {
      setId(initialEpisode.id);
      setTitle(initialEpisode.title);
      setVideoUrl(initialEpisode.videoUrl);
      setThumbnailUrl(initialEpisode.thumbnailUrl);
      setActive(initialEpisode.active);
    } else {
      setId(`S${String(seasonNumber).padStart(2, '0')}E01`);
      setTitle('');
      setVideoUrl('');
      setThumbnailUrl('');
      setActive(true);
    }
  }, [initialEpisode, seasonNumber, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!id.trim() || !title.trim()) return;
    onSave({
      id: id.trim(),
      title: title.trim(),
      videoUrl: videoUrl.trim(),
      thumbnailUrl: thumbnailUrl.trim(),
      active,
    });
    onClose();
  };

  return (
    <div
      id="episode-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        id="episode-modal-dialog"
        className="w-full max-w-lg rounded-xl border border-white/15 bg-[#181818] p-6 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
          <h3 className="text-lg font-bold">
            {initialEpisode ? 'Editar Episódio' : 'Adicionar Episódio'} — Temporada{' '}
            {seasonNumber}
          </h3>
          <button
            onClick={onClose}
            className="rounded-full p-1 text-zinc-400 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-400">
              ID do Episódio *
            </label>
            <input
              id="ep-id-input"
              type="text"
              required
              value={id}
              onChange={(e) => setId(e.target.value)}
              placeholder="Ex: PS-S01E01"
              className="w-full rounded-lg border border-zinc-700 bg-[#141414] px-3 py-2 text-sm font-mono text-white focus:border-[#E50914] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-400">
              Título do Episódio *
            </label>
            <input
              id="ep-title-input"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Ponto de Ruptura"
              className="w-full rounded-lg border border-zinc-700 bg-[#141414] px-3 py-2 text-sm text-white focus:border-[#E50914] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-400">
              URL do Vídeo
            </label>
            <input
              id="ep-video-input"
              type="url"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="https://.../episodio.mp4"
              className="w-full rounded-lg border border-zinc-700 bg-[#141414] px-3 py-2 text-sm text-white focus:border-[#E50914] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-400">
              URL da Imagem (Thumbnail)
            </label>
            <input
              id="ep-thumb-input"
              type="url"
              value={thumbnailUrl}
              onChange={(e) => setThumbnailUrl(e.target.value)}
              placeholder="https://.../thumbnail.jpg"
              className="w-full rounded-lg border border-zinc-700 bg-[#141414] px-3 py-2 text-sm text-white focus:border-[#E50914] focus:outline-none"
            />
          </div>

          {/* Active / Inactive Toggle */}
          <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#141414] p-3.5">
            <div>
              <p className="text-sm font-semibold text-white">
                Status do Episódio
              </p>
              <p className="text-xs text-zinc-400">
                Episódios inativos exibem pop-up de indisponibilidade para o usuário.
              </p>
            </div>
            <button
              id="ep-status-toggle"
              type="button"
              role="switch"
              aria-checked={active}
              onClick={() => setActive((prev) => !prev)}
              className={`relative inline-flex h-7 w-14 flex-shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                active ? 'bg-emerald-600' : 'bg-zinc-700'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                  active ? 'translate-x-8' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          <p className="text-right text-xs font-semibold">
            Estado atual:{' '}
            <span className={active ? 'text-emerald-400' : 'text-red-400'}>
              {active ? 'Ativo' : 'Inativo'}
            </span>
          </p>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-300 hover:bg-zinc-800 cursor-pointer"
            >
              Cancelar
            </button>
            <button
              id="ep-save-btn"
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-[#E50914] px-5 py-2 text-sm font-bold text-white hover:bg-[#F40612] cursor-pointer"
            >
              <Save className="h-4 w-4" />
              Salvar Episódio
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
