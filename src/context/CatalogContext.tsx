import React, { createContext, useContext, useEffect, useState } from 'react';
import exampleDb from '../../db.example.json';
import { fetchCatalog } from '../sync';
import type { DatabaseSchema, Episode, Movie, Season, Series } from '../types/media';

const STORAGE_KEY = 'cineflux_db_v1';

interface CatalogContextValue {
  db: DatabaseSchema;
  addMovie: (movie: Omit<Movie, 'id'>) => void;
  updateMovie: (movie: Movie) => void;
  deleteMovie: (id: string) => void;
  addSeries: (series: Omit<Series, 'id' | 'seasons'> & { totalSeasons: number }) => void;
  updateSeries: (series: Series) => void;
  deleteSeries: (id: string) => void;
  updateSeriesSeasonCount: (seriesId: string, totalSeasons: number) => void;
  addEpisode: (seriesId: string, seasonNumber: number, episode: Episode) => void;
  updateEpisode: (
    seriesId: string,
    seasonNumber: number,
    originalEpisodeId: string,
    updated: Episode
  ) => void;
  toggleEpisodeStatus: (seriesId: string, seasonNumber: number, episodeId: string) => void;
  deleteEpisode: (seriesId: string, seasonNumber: number, episodeId: string) => void;
  exportJson: () => void;
  importJson: (file: File) => Promise<{ ok: boolean; message: string }>;
  resetToExample: () => void;
}

const CatalogContext = createContext<CatalogContextValue | null>(null);

function normalizeSeasons(existing: Season[], targetCount: number): Season[] {
  const safeCount = Math.max(1, Math.min(50, Math.floor(targetCount || 1)));
  const result: Season[] = [];
  for (let i = 1; i <= safeCount; i++) {
    const found = existing.find((s) => s.seasonNumber === i);
    result.push(found ? found : { seasonNumber: i, episodes: [] });
  }
  return result;
}

function loadInitialDb(): DatabaseSchema {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as DatabaseSchema;
      if (parsed && Array.isArray(parsed.movies) && Array.isArray(parsed.series)) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Falha ao ler LocalStorage, usando db.example.json:', err);
  }
  return exampleDb as DatabaseSchema;
}

export const CatalogProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [db, setDb] = useState<DatabaseSchema>(() => loadInitialDb());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch (err) {
      console.error('Erro ao salvar catálogo no LocalStorage:', err);
    }
  }, [db]);

  // Traz o catálogo publicado, sem apagar um rascunho local mais novo
  useEffect(() => {
    fetchCatalog().then((remote) => {
      if (remote) setDb((local) => (remote.updatedAt > local.updatedAt ? remote : local));
    });
  }, []);

  const touchDb = (updater: (prev: DatabaseSchema) => DatabaseSchema) => {
    setDb((prev) => {
      const next = updater(prev);
      return {
        ...next,
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const addMovie = (movie: Omit<Movie, 'id'>) => {
    const id = `mov-${Date.now().toString(36)}`;
    touchDb((prev) => ({
      ...prev,
      movies: [{ ...movie, id }, ...prev.movies],
    }));
  };

  const updateMovie = (updated: Movie) => {
    touchDb((prev) => ({
      ...prev,
      movies: prev.movies.map((m) => (m.id === updated.id ? updated : m)),
    }));
  };

  const deleteMovie = (id: string) => {
    touchDb((prev) => ({
      ...prev,
      movies: prev.movies.filter((m) => m.id !== id),
    }));
  };

  const addSeries = (seriesInput: Omit<Series, 'id' | 'seasons'> & { totalSeasons: number }) => {
    const id = `ser-${Date.now().toString(36)}`;
    const seasons = normalizeSeasons([], seriesInput.totalSeasons);
    const newSeries: Series = {
      ...seriesInput,
      id,
      totalSeasons: seasons.length,
      seasons,
    };
    touchDb((prev) => ({
      ...prev,
      series: [newSeries, ...prev.series],
    }));
  };

  const updateSeries = (updated: Series) => {
    touchDb((prev) => ({
      ...prev,
      series: prev.series.map((s) =>
        s.id === updated.id
          ? {
              ...updated,
              seasons: normalizeSeasons(updated.seasons, updated.totalSeasons),
            }
          : s
      ),
    }));
  };

  const deleteSeries = (id: string) => {
    touchDb((prev) => ({
      ...prev,
      series: prev.series.filter((s) => s.id !== id),
    }));
  };

  const updateSeriesSeasonCount = (seriesId: string, totalSeasons: number) => {
    touchDb((prev) => ({
      ...prev,
      series: prev.series.map((s) => {
        if (s.id !== seriesId) return s;
        const normalized = normalizeSeasons(s.seasons, totalSeasons);
        return {
          ...s,
          totalSeasons: normalized.length,
          seasons: normalized,
        };
      }),
    }));
  };

  const addEpisode = (seriesId: string, seasonNumber: number, episode: Episode) => {
    touchDb((prev) => ({
      ...prev,
      series: prev.series.map((s) => {
        if (s.id !== seriesId) return s;
        return {
          ...s,
          seasons: s.seasons.map((season) => {
            if (season.seasonNumber !== seasonNumber) return season;
            return {
              ...season,
              episodes: [...season.episodes, episode],
            };
          }),
        };
      }),
    }));
  };

  const updateEpisode = (
    seriesId: string,
    seasonNumber: number,
    originalEpisodeId: string,
    updated: Episode
  ) => {
    touchDb((prev) => ({
      ...prev,
      series: prev.series.map((s) => {
        if (s.id !== seriesId) return s;
        return {
          ...s,
          seasons: s.seasons.map((season) => {
            if (season.seasonNumber !== seasonNumber) return season;
            return {
              ...season,
              episodes: season.episodes.map((ep) =>
                ep.id === originalEpisodeId ? updated : ep
              ),
            };
          }),
        };
      }),
    }));
  };

  const toggleEpisodeStatus = (seriesId: string, seasonNumber: number, episodeId: string) => {
    touchDb((prev) => ({
      ...prev,
      series: prev.series.map((s) => {
        if (s.id !== seriesId) return s;
        return {
          ...s,
          seasons: s.seasons.map((season) => {
            if (season.seasonNumber !== seasonNumber) return season;
            return {
              ...season,
              episodes: season.episodes.map((ep) =>
                ep.id === episodeId ? { ...ep, active: !ep.active } : ep
              ),
            };
          }),
        };
      }),
    }));
  };

  const deleteEpisode = (seriesId: string, seasonNumber: number, episodeId: string) => {
    touchDb((prev) => ({
      ...prev,
      series: prev.series.map((s) => {
        if (s.id !== seriesId) return s;
        return {
          ...s,
          seasons: s.seasons.map((season) => {
            if (season.seasonNumber !== seasonNumber) return season;
            return {
              ...season,
              episodes: season.episodes.filter((ep) => ep.id !== episodeId),
            };
          }),
        };
      }),
    }));
  };

  const exportJson = () => {
    const payload = JSON.stringify(db, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'db.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const importJson = async (file: File): Promise<{ ok: boolean; message: string }> => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<DatabaseSchema>;
      if (!parsed || !Array.isArray(parsed.movies) || !Array.isArray(parsed.series)) {
        return {
          ok: false,
          message:
            'Arquivo JSON inválido. O arquivo deve conter os arrays "movies" e "series".',
        };
      }

      const normalizedSeries: Series[] = parsed.series.map((s) => {
        const count = s.totalSeasons || s.seasons?.length || 1;
        return {
          ...s,
          totalSeasons: count,
          seasons: normalizeSeasons(s.seasons || [], count),
        };
      });

      const nextDb: DatabaseSchema = {
        version: parsed.version || '1.0.0',
        updatedAt: new Date().toISOString(),
        movies: parsed.movies,
        series: normalizedSeries,
      };

      setDb(nextDb);
      return {
        ok: true,
        message: `Importado com sucesso: ${nextDb.movies.length} filme(s) e ${nextDb.series.length} série(s).`,
      };
    } catch (err) {
      return {
        ok: false,
        message:
          err instanceof Error
            ? `Erro ao ler JSON: ${err.message}`
            : 'Erro desconhecido ao importar o arquivo JSON.',
      };
    }
  };

  const resetToExample = () => {
    setDb(exampleDb as DatabaseSchema);
  };

  return (
    <CatalogContext.Provider
      value={{
        db,
        addMovie,
        updateMovie,
        deleteMovie,
        addSeries,
        updateSeries,
        deleteSeries,
        updateSeriesSeasonCount,
        addEpisode,
        updateEpisode,
        toggleEpisodeStatus,
        deleteEpisode,
        exportJson,
        importJson,
        resetToExample,
      }}
    >
      {children}
    </CatalogContext.Provider>
  );
};

export function useCatalog(): CatalogContextValue {
  const ctx = useContext(CatalogContext);
  if (!ctx) {
    throw new Error('useCatalog deve ser usado dentro de CatalogProvider');
  }
  return ctx;
}
