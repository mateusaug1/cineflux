import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Edit2,
  Layers,
  Plus,
  Save,
  Trash2,
  Tv,
  X,
  XCircle,
} from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import type { Episode, Series } from '../../types/media';
import { EpisodeModal } from './EpisodeModal';

const emptySeriesForm = {
  title: '',
  description: '',
  posterUrl: '',
  genre: '',
  year: new Date().getFullYear(),
  rating: '14+',
  totalSeasons: 1,
  audioTracks: ['Original', 'Português'],
};

export const SeriesManager: React.FC = () => {
  const {
    db,
    addSeries,
    updateSeries,
    deleteSeries,
    updateSeriesSeasonCount,
    addEpisode,
    updateEpisode,
    toggleEpisodeStatus,
    deleteEpisode,
  } = useCatalog();

  const [form, setForm] = useState(emptySeriesForm);
  const [editingSeriesId, setEditingSeriesId] = useState<string | null>(null);
  const [selectedSeriesId, setSelectedSeriesId] = useState<string | null>(
    db.series[0]?.id ?? null
  );
  const [activeSeasonNum, setActiveSeasonNum] = useState<number>(1);
  const [episodeModal, setEpisodeModal] = useState<{
    open: boolean;
    seasonNumber: number;
    editing: Episode | null;
  }>({ open: false, seasonNumber: 1, editing: null });

  const selectedSeries: Series | undefined = db.series.find(
    (s) => s.id === selectedSeriesId
  );

  useEffect(() => {
    if (!selectedSeries && db.series.length > 0) {
      setSelectedSeriesId(db.series[0].id);
      setActiveSeasonNum(1);
    }
  }, [db.series, selectedSeries]);

  const handleSubmitSeries = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.posterUrl.trim()) return;

    const seasonCount = Math.max(1, Math.min(50, Number(form.totalSeasons) || 1));

    if (editingSeriesId) {
      const existing = db.series.find((s) => s.id === editingSeriesId);
      if (existing) {
        updateSeries({
          ...existing,
          title: form.title.trim(),
          description: form.description.trim(),
          posterUrl: form.posterUrl.trim(),
          genre: form.genre.trim(),
          year: Number(form.year) || new Date().getFullYear(),
          rating: form.rating,
          totalSeasons: seasonCount,
        });
      }
      setEditingSeriesId(null);
    } else {
      addSeries({
        title: form.title.trim(),
        description: form.description.trim(),
        posterUrl: form.posterUrl.trim(),
        genre: form.genre.trim(),
        year: Number(form.year) || new Date().getFullYear(),
        rating: form.rating,
        audioTracks: form.audioTracks,
        totalSeasons: seasonCount,
      });
    }
    setForm(emptySeriesForm);
  };

  const handleEditSeries = (series: Series) => {
    setEditingSeriesId(series.id);
    setForm({
      title: series.title,
      description: series.description,
      posterUrl: series.posterUrl,
      genre: series.genre,
      year: series.year,
      rating: series.rating || '14+',
      totalSeasons: series.totalSeasons,
      audioTracks: series.audioTracks || ['Original', 'Português'],
    });
  };

  const activeSeason = selectedSeries?.seasons.find(
    (s) => s.seasonNumber === activeSeasonNum
  );

  return (
    <div className="space-y-8">
      {/* Top Grid: Create/Edit Series + Series List */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Series Form */}
        <form
          onSubmit={handleSubmitSeries}
          className="space-y-4 rounded-xl border border-white/10 bg-[#181818] p-6 lg:col-span-5"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h2 className="flex items-center gap-2 text-lg font-bold text-white">
              <Tv className="h-5 w-5 text-[#E50914]" />
              {editingSeriesId ? 'Editar Série' : 'Criar Nova Série'}
            </h2>
            {editingSeriesId && (
              <button
                type="button"
                onClick={() => {
                  setEditingSeriesId(null);
                  setForm(emptySeriesForm);
                }}
                className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
                Cancelar
              </button>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-400">
              Título da Série *
            </label>
            <input
              id="series-title-input"
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Ex: Protocolo Sombra"
              className="w-full rounded-lg border border-zinc-700 bg-[#141414] px-3 py-2 text-sm text-white focus:border-[#E50914] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-400">
              Descrição / Sinopse *
            </label>
            <textarea
              id="series-desc-input"
              rows={3}
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Sinopse da série..."
              className="w-full rounded-lg border border-zinc-700 bg-[#141414] px-3 py-2 text-sm text-white focus:border-[#E50914] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-zinc-400">
              URL da Imagem (Pôster) *
            </label>
            <input
              id="series-poster-input"
              type="url"
              required
              value={form.posterUrl}
              onChange={(e) => setForm({ ...form, posterUrl: e.target.value })}
              placeholder="https://..."
              className="w-full rounded-lg border border-zinc-700 bg-[#141414] px-3 py-2 text-sm text-white focus:border-[#E50914] focus:outline-none"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-zinc-400">
                Gênero *
              </label>
              <input
                id="series-genre-input"
                type="text"
                required
                value={form.genre}
                onChange={(e) => setForm({ ...form, genre: e.target.value })}
                placeholder="Ex: Espionagem / Ação"
                className="w-full rounded-lg border border-zinc-700 bg-[#141414] px-3 py-2 text-sm text-white focus:border-[#E50914] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-400">
                Ano
              </label>
              <input
                id="series-year-input"
                type="number"
                value={form.year}
                onChange={(e) =>
                  setForm({ ...form, year: Number(e.target.value) })
                }
                className="w-full rounded-lg border border-zinc-700 bg-[#141414] px-3 py-2 text-sm text-white focus:border-[#E50914] focus:outline-none"
              />
            </div>
          </div>

          {/* Crucial Field: Number of Seasons */}
          <div className="rounded-lg border border-[#E50914]/30 bg-[#E50914]/5 p-3.5">
            <label
              htmlFor="series-seasons-input"
              className="mb-1 block text-xs font-bold uppercase tracking-wider text-zinc-200"
            >
              Número de Temporadas *
            </label>
            <input
              id="series-seasons-input"
              type="number"
              required
              min={1}
              max={50}
              value={form.totalSeasons}
              onChange={(e) =>
                setForm({
                  ...form,
                  totalSeasons: Math.max(1, Number(e.target.value) || 1),
                })
              }
              className="w-full rounded-lg border border-zinc-700 bg-[#141414] px-3 py-2 text-sm font-bold text-white focus:border-[#E50914] focus:outline-none"
            />
            <p className="mt-1.5 text-[11px] text-zinc-400">
              As abas de cada temporada serão geradas automaticamente abaixo para
              cadastro de episódios.
            </p>
          </div>

          <button
            id="series-submit-btn"
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#E50914] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#F40612] cursor-pointer"
          >
            {editingSeriesId ? (
              <>
                <Save className="h-4 w-4" />
                Salvar Série
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                Criar Série
              </>
            )}
          </button>
        </form>

        {/* Series Selector List */}
        <div className="space-y-4 lg:col-span-7">
          <h3 className="text-lg font-bold text-white">
            Séries Cadastradas ({db.series.length})
          </h3>

          {db.series.length === 0 ? (
            <div className="rounded-xl border border-dashed border-zinc-700 bg-[#181818] p-10 text-center text-sm text-zinc-400">
              Nenhuma série cadastrada ainda. Crie uma série ao lado para
              gerenciar temporadas e episódios.
            </div>
          ) : (
            <div className="space-y-3">
              {db.series.map((series) => {
                const isSelected = series.id === selectedSeriesId;
                return (
                  <div
                    key={series.id}
                    className={`flex flex-col justify-between gap-4 rounded-xl border p-4 transition sm:flex-row sm:items-center ${
                      isSelected
                        ? 'border-[#E50914] bg-[#201617]'
                        : 'border-white/10 bg-[#181818] hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={series.posterUrl}
                        alt={series.title}
                        className="h-20 w-14 flex-shrink-0 rounded object-cover bg-zinc-900"
                      />
                      <div>
                        <h4 className="font-bold text-white">{series.title}</h4>
                        <p className="text-xs text-zinc-400">
                          {series.genre} • {series.totalSeasons}{' '}
                          {series.totalSeasons === 1 ? 'Temporada' : 'Temporadas'}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 self-end sm:self-center">
                      <button
                        id={`select-series-${series.id}`}
                        onClick={() => {
                          setSelectedSeriesId(series.id);
                          setActiveSeasonNum(1);
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                          isSelected
                            ? 'bg-[#E50914] text-white'
                            : 'border border-zinc-700 bg-zinc-800 text-zinc-200 hover:bg-zinc-700'
                        }`}
                      >
                        <Layers className="h-3.5 w-3.5" />
                        Temporadas
                      </button>
                      <button
                        onClick={() => handleEditSeries(series)}
                        className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-700 cursor-pointer"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                        Editar
                      </button>
                      <button
                        onClick={() => deleteSeries(series.id)}
                        className="inline-flex items-center gap-1.5 rounded-md border border-red-900/40 bg-red-950/40 px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-900/50 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Excluir
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Dynamic Seasons & Episodes Manager */}
      {selectedSeries && (
        <section
          id="seasons-episodes-manager"
          className="rounded-xl border border-white/10 bg-[#181818] p-6"
        >
          <div className="mb-5 flex flex-col justify-between gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E50914]">
                Gerenciamento de Temporadas e Episódios
              </p>
              <h3 className="text-xl font-bold text-white">
                {selectedSeries.title}
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <label
                htmlFor="quick-season-count"
                className="text-xs font-medium text-zinc-400"
              >
                Total de Temporadas:
              </label>
              <input
                id="quick-season-count"
                type="number"
                min={1}
                max={50}
                value={selectedSeries.totalSeasons}
                onChange={(e) => {
                  const val = Math.max(1, Math.min(50, Number(e.target.value) || 1));
                  updateSeriesSeasonCount(selectedSeries.id, val);
                  if (activeSeasonNum > val) setActiveSeasonNum(val);
                }}
                className="w-20 rounded-md border border-zinc-700 bg-[#141414] px-2.5 py-1.5 text-center text-sm font-bold text-white focus:border-[#E50914] focus:outline-none"
              />
            </div>
          </div>

          {/* Dynamic Season Tabs */}
          <div className="mb-6 flex flex-wrap gap-2">
            {selectedSeries.seasons.map((season) => {
              const isCurrent = season.seasonNumber === activeSeasonNum;
              return (
                <button
                  key={season.seasonNumber}
                  id={`admin-season-tab-${season.seasonNumber}`}
                  onClick={() => setActiveSeasonNum(season.seasonNumber)}
                  className={`rounded-lg px-4 py-2 text-xs font-bold transition cursor-pointer ${
                    isCurrent
                      ? 'bg-[#E50914] text-white shadow'
                      : 'border border-zinc-700 bg-[#141414] text-zinc-300 hover:border-zinc-500 hover:text-white'
                  }`}
                >
                  Temporada {season.seasonNumber} ({season.episodes.length})
                </button>
              );
            })}
          </div>

          {/* Active Season Content */}
          {activeSeason && (
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h4 className="text-base font-bold text-white">
                  Episódios — Temporada {activeSeason.seasonNumber}
                </h4>
                <button
                  id="add-episode-btn"
                  onClick={() =>
                    setEpisodeModal({
                      open: true,
                      seasonNumber: activeSeason.seasonNumber,
                      editing: null,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-[#E50914] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#F40612] cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  Adicionar Episódio
                </button>
              </div>

              {activeSeason.episodes.length === 0 ? (
                <div className="rounded-lg border border-dashed border-zinc-700 bg-[#141414] p-8 text-center text-sm text-zinc-400">
                  Nenhum episódio cadastrado na Temporada{' '}
                  {activeSeason.seasonNumber}. Clique em &ldquo;Adicionar
                  Episódio&rdquo;.
                </div>
              ) : (
                <div className="space-y-3">
                  {activeSeason.episodes.map((ep) => (
                    <div
                      key={ep.id}
                      className="flex flex-col justify-between gap-4 rounded-lg border border-white/10 bg-[#141414] p-3.5 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-center gap-3.5">
                        <img
                          src={ep.thumbnailUrl || selectedSeries.posterUrl}
                          alt={ep.title}
                          className="h-14 w-24 flex-shrink-0 rounded object-cover bg-zinc-900"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src =
                              selectedSeries.posterUrl;
                          }}
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="rounded bg-zinc-800 px-2 py-0.5 font-mono text-xs font-semibold text-zinc-300">
                              {ep.id}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                                ep.active
                                  ? 'bg-emerald-500/15 text-emerald-400'
                                  : 'bg-red-500/15 text-red-400'
                              }`}
                            >
                              {ep.active ? (
                                <>
                                  <CheckCircle2 className="h-3 w-3" />
                                  Ativo
                                </>
                              ) : (
                                <>
                                  <XCircle className="h-3 w-3" />
                                  Inativo
                                </>
                              )}
                            </span>
                          </div>
                          <p className="mt-1 text-sm font-semibold text-white">
                            {ep.title}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 self-end sm:self-center">
                        <button
                          id={`toggle-ep-${ep.id}`}
                          onClick={() =>
                            toggleEpisodeStatus(
                              selectedSeries.id,
                              activeSeason.seasonNumber,
                              ep.id
                            )
                          }
                          className={`rounded-md px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                            ep.active
                              ? 'border border-amber-500/30 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20'
                              : 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'
                          }`}
                        >
                          {ep.active ? 'Desativar' : 'Ativar'}
                        </button>
                        <button
                          onClick={() =>
                            setEpisodeModal({
                              open: true,
                              seasonNumber: activeSeason.seasonNumber,
                              editing: ep,
                            })
                          }
                          className="inline-flex items-center gap-1 rounded-md border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-700 cursor-pointer"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                          Editar
                        </button>
                        <button
                          onClick={() =>
                            deleteEpisode(
                              selectedSeries.id,
                              activeSeason.seasonNumber,
                              ep.id
                            )
                          }
                          className="inline-flex items-center gap-1 rounded-md border border-red-900/40 bg-red-950/40 px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-900/50 cursor-pointer"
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
          )}
        </section>
      )}

      {/* Episode Add/Edit Modal */}
      {selectedSeries && (
        <EpisodeModal
          isOpen={episodeModal.open}
          seasonNumber={episodeModal.seasonNumber}
          initialEpisode={episodeModal.editing}
          onClose={() =>
            setEpisodeModal({ open: false, seasonNumber: 1, editing: null })
          }
          onSave={(ep) => {
            if (episodeModal.editing) {
              updateEpisode(
                selectedSeries.id,
                episodeModal.seasonNumber,
                episodeModal.editing.id,
                ep
              );
            } else {
              addEpisode(selectedSeries.id, episodeModal.seasonNumber, ep);
            }
          }}
        />
      )}
    </div>
  );
};
