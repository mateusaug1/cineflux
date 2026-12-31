export interface Movie {
  id: string;
  title: string;
  description: string;
  posterUrl: string;
  backdropUrl?: string;
  videoUrl: string;
  genre: string;
  year: number;
  rating?: string;
  duration?: string;
  audioTracks: string[];
}

export interface Episode {
  id: string;
  title: string;
  videoUrl: string;
  thumbnailUrl: string;
  active: boolean;
}

export interface Season {
  seasonNumber: number;
  episodes: Episode[];
}

export interface Series {
  id: string;
  title: string;
  description: string;
  posterUrl: string;
  backdropUrl?: string;
  genre: string;
  year: number;
  rating?: string;
  audioTracks: string[];
  totalSeasons: number;
  seasons: Season[];
}

export interface DatabaseSchema {
  version: string;
  updatedAt: string;
  movies: Movie[];
  series: Series[];
}

export type MediaItem =
  | ({ kind: 'movie' } & Movie)
  | ({ kind: 'series' } & Series);

export type AppView = 'landing' | 'home' | 'admin';

export interface ActivePlayback {
  title: string;
  subtitle?: string;
  videoUrl: string;
  audioTrack: string;
  posterUrl?: string;
}
