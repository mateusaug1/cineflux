import React, { useState } from 'react';
import { Edit2, Film, Plus, Save, Trash2, X } from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import type { Movie } from '../../types/media';

const DEFAULT_AUDIO_OPTIONS = ['Original', 'Português', 'Africâner', 'Dinamarquês'];

const emptyForm = {
  title: '',
  description: '',
  posterUrl: '',
  backdropUrl: '',
  videoUrl: '',
  genre: '',
  year: new Date().getFullYear(),
  rating: '14+',
  duration: '',
  audioTracks: ['Original', 'Português'],
};

export const MoviesManager: React.FC = () => {
  const { db, addMovie, updateMovie, deleteMovie } = useCatalog();
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [customAudio, setCustomAudio] = useState('');

  const allAudioChoices = Array.from(
    new Set([...DEFAULT_AUDIO_OPTIONS, ...form.audioTracks])
  );

  const toggleAudioTrack = (track: string) => {
    setForm((prev) => {
      const exists = prev.audioTracks.includes(track);
      const next = exists
        ? prev.audioTracks.filter((t) => t !== track)
        : [...prev.audioTracks, track];
      return { ...prev, audioTracks: next.length > 0 ? next : ['Original'] };
    });
  };

  const handleAddCustomAudio = () => {
    const trimmed = customAudio.trim();
    if (!trimmed) return;
    if (!form.audioTracks.includes(trimmed)) {
      setForm((prev) => ({
        ...prev,
        audioTracks: [...prev.audioTracks, trimmed],
      }));
    }
    setCustomAudio('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.posterUrl.trim() || !form.videoUrl.trim()) {
      return;
    }

    if (editingId) {
      updateMovie({
        id: editingId,
        ...form,
        year: Number(form.year) || new Date().getFullYear(),
      });
      setEditingId(null);
    } else {
      addMovie({
        ...form,
        year: Number(form.year) || new Date().getFullYear(),
      });
    }
    setForm(emptyForm);
  };

  const handleEdit = (movie: Movie) => {
    setEditingId(movie.id);
    setForm({
      title: movie.title,
      description: movie.description,
      posterUrl: movie.posterUrl,
      backdropUrl: movie.backdropUrl || '',
      videoUrl: movie.videoUrl,
      genre: movie.genre,
      year: movie.year,
      rating: movie.rating || '14+',
      duration: movie.duration || '',
      audioTracks: movie.audioTracks?.length ? movie.audioTracks : ['Original'],
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Movie Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border border-white/10 bg-[#181818] p-6 lg:col-span-5"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <h2 className="flex items-center gap-2 text-lg font-bold text-white">
            <Film className="h-5 w-5 text-[#E50914]" />
            {editingId ? 'Editar Filme' : 'Adicionar Filme'}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={handleCancelEdit}
              className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
              Cancelar
            </button>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-zinc-400">
            Título *
          </label>
          <input
            id="movie-title-input"
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Ex: Horizonte Carmesim"
            className="w-full rounded-lg border border-zinc-700 bg-[#141414] px-3 py-2 text-sm text-white focus:border-[#E50914] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-zinc-400">
            Descrição / Sinopse *
          </label>
          <textarea
            id="movie-desc-input"
            rows={3}
            required
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Sinopse do filme..."
            className="w-full rounded-lg border border-zinc-700 bg-[#141414] px-3 py-2 text-sm text-white focus:border-[#E50914] focus:outline-none"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-400">
              Gênero *
            </label>
            <input
              id="movie-genre-input"
              type="text"
              required
              value={form.genre}
              onChange={(e) => setForm({ ...form, genre: e.target.value })}
              placeholder="Ex: Ação / Sci-Fi"
              className="w-full rounded-lg border border-zinc-700 bg-[#141414] px-3 py-2 text-sm text-white focus:border-[#E50914] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-400">
              Ano *
            </label>
            <input
              id="movie-year-input"
              type="number"
              required
              min={1900}
              max={2100}
              value={form.year}
              onChange={(e) =>
                setForm({ ...form, year: Number(e.target.value) })
              }
              className="w-full rounded-lg border border-zinc-700 bg-[#141414] px-3 py-2 text-sm text-white focus:border-[#E50914] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-zinc-400">
            URL da Imagem (Pôster) *
          </label>
          <input
            id="movie-poster-input"
            type="url"
            required
            value={form.posterUrl}
            onChange={(e) => setForm({ ...form, posterUrl: e.target.value })}
            placeholder="https://..."
            className="w-full rounded-lg border border-zinc-700 bg-[#141414] px-3 py-2 text-sm text-white focus:border-[#E50914] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-zinc-400">
            URL do Vídeo (Stream MP4 / YouTube) *
          </label>
          <input
            id="movie-video-input"
            type="url"
            required
            value={form.videoUrl}
            onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
            placeholder="https://.../video.mp4"
            className="w-full rounded-lg border border-zinc-700 bg-[#141414] px-3 py-2 text-sm text-white focus:border-[#E50914] focus:outline-none"
          />
        </div>

        {/* Audio Tracks */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-zinc-400">
            Faixas de Áudio Disponíveis
          </label>
          <div className="flex flex-wrap gap-2">
            {allAudioChoices.map((track) => {
              const selected = form.audioTracks.includes(track);
              return (
                <button
                  key={track}
                  type="button"
                  onClick={() => toggleAudioTrack(track)}
                  className={`rounded-md px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                    selected
                      ? 'bg-[#E50914] text-white'
                      : 'border border-zinc-700 bg-zinc-900 text-zinc-400 hover:text-white'
                  }`}
                >
                  {track}
                </button>
              );
            })}
          </div>
          <div className="mt-2 flex gap-2">
            <input
              type="text"
              value={customAudio}
              onChange={(e) => setCustomAudio(e.target.value)}
              placeholder="Outro idioma (ex: Espanhol)"
              className="flex-1 rounded-lg border border-zinc-700 bg-[#141414] px-3 py-1.5 text-xs text-white focus:border-[#E50914] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleAddCustomAudio}
              className="rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-zinc-700 cursor-pointer"
            >
              Adicionar
            </button>
          </div>
        </div>

        <button
          id="movie-submit-btn"
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#E50914] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#F40612] cursor-pointer"
        >
          {editingId ? (
            <>
              <Save className="h-4 w-4" />
              Salvar Alterações
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" />
              Cadastrar Filme
            </>
          )}
        </button>
      </form>

      {/* Movies List */}
      <div className="space-y-4 lg:col-span-7">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">
            Filmes Cadastrados ({db.movies.length})
          </h3>
        </div>

        {db.movies.length === 0 ? (
          <div className="rounded-xl border border-dashed border-zinc-700 bg-[#181818] p-10 text-center text-sm text-zinc-400">
            Nenhum filme cadastrado ainda. Use o formulário ao lado para adicionar.
          </div>
        ) : (
          <div className="space-y-3">
            {db.movies.map((movie) => (
              <div
                key={movie.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-[#181818] p-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={movie.posterUrl}
                    alt={movie.title}
                    className="h-20 w-14 flex-shrink-0 rounded object-cover bg-zinc-900"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=200&q=60';
                    }}
                  />
                  <div>
                    <h4 className="font-bold text-white">{movie.title}</h4>
                    <p className="text-xs text-zinc-400">
                      {movie.genre} • {movie.year}
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">
                      Áudios: {movie.audioTracks?.join(', ') || 'Original'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    onClick={() => handleEdit(movie)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:bg-zinc-700 cursor-pointer"
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                    Editar
                  </button>
                  <button
                    onClick={() => deleteMovie(movie.id)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-red-900/40 bg-red-950/40 px-3 py-1.5 text-xs font-medium text-red-400 transition hover:bg-red-900/50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Excluir
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
