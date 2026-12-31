import React, { createContext, useContext, useEffect, useState } from 'react';

export type SupportedLang = 'pt' | 'en' | 'et' | 'es';

const LANG_STORAGE_KEY = 'cineflux_lang_v1';

export const LANGUAGE_LABELS: Record<SupportedLang, { code: string; name: string }> = {
  pt: { code: 'PT', name: 'Português' },
  en: { code: 'EN', name: 'English' },
  et: { code: 'ET', name: 'Eesti' },
  es: { code: 'ES', name: 'Español' },
};

export function detectSystemLanguage(): SupportedLang {
  if (typeof navigator === 'undefined') return 'pt';
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const raw of langs) {
    const prefix = raw?.toLowerCase().split('-')[0];
    if (prefix === 'pt' || prefix === 'en' || prefix === 'et' || prefix === 'es') {
      return prefix;
    }
  }
  return 'pt';
}

const translations = {
  pt: {
    landing: {
      adminBtn: 'Admin',
      headlineStart: 'CINEMA SEM',
      headlineAccent: 'LIMITES',
      subtitle:
        'Explore filmes, séries e temporadas completas com múltiplas faixas de áudio, reprodução instantânea e catálogo gerenciado localmente.',
      enterCatalog: 'Entrar no Catálogo',
      adminPanel: 'Painel Admin',
      moviesCount: 'Filmes disponíveis',
      seriesCount: 'Séries no catálogo',
      footerText: 'CineFlux Streaming • Catálogo local com persistência JSON',
      adminAccess: 'Acesso Administrativo',
    },
    nav: {
      home: 'Início',
      movies: 'Filmes',
      series: 'Séries',
      searchPlaceholder: 'Buscar título ou gênero...',
      searchAria: 'Buscar',
      clearSearch: 'Limpar busca',
      admin: 'Admin',
      backToLanding: 'Voltar à tela inicial',
    },
    home: {
      featuredBadge: 'Destaque CineFlux',
      watch: 'Assistir',
      moreInfo: 'Mais Informações',
      moviesRow: 'Filmes',
      seriesRow: 'Séries',
      titleSingular: 'título',
      titlePlural: 'títulos',
      noSearchResults: 'Nenhum título encontrado para',
      noSearchHint: 'Tente outro termo ou adicione novos títulos no Painel Admin.',
      emptyCatalogTitle: 'Seu catálogo está vazio',
      emptyCatalogDesc:
        'Ainda não há filmes ou séries cadastrados. Acesse o Painel Admin para adicionar títulos ou importar um arquivo db.json.',
      goToAdmin: 'Ir para o Painel Admin',
    },
    modal: {
      movieBadge: 'Filme',
      seriesBadge: 'Série',
      watch: 'Assistir',
      duration: 'Duração',
      seasonSingular: 'Temporada',
      seasonPlural: 'Temporadas',
      synopsis: 'Sinopse',
      audioTracks: 'Faixa de Áudio / Dublagem',
      episodes: 'Episódios',
      unavailableBadge: 'Indisponível',
      selectedAudio: 'Áudio selecionado',
      noEpisodesSeason: 'Nenhum episódio cadastrado para a Temporada',
      unavailableTitle: 'Episódio Indisponível',
      movieUnavailableTitle: 'Indisponível',
      movieUnavailableReason: 'Nenhuma URL de vídeo válida foi cadastrada para este filme.',
      episodeInactiveReason: 'está marcado como Inativo no momento.',
      episodeInvalidReason: 'possui URL ou ID inválido para reprodução.',
      noEpisodesTitle: 'Nenhum Episódio Disponível',
      noEpisodesSeasonReason: 'ainda não possui episódios cadastrados.',
    },
    player: {
      back: 'Voltar',
      audio: 'Áudio',
      close: 'Fechar player',
      playbackErrorTitle: 'Erro na Reprodução',
      playbackErrorReason:
        'Não foi possível carregar o fluxo de vídeo a partir da URL informada.',
    },
    unavailable: {
      defaultTitle: 'Conteúdo Indisponível',
      message: 'Este episódio ou título está indisponível no momento.',
      ok: 'Entendi',
      closeAria: 'Fechar aviso',
    },
    admin: {
      title: 'CineFlux Admin',
      restricted: 'Acesso restrito ao gerenciamento do catálogo',
      backToCineflux: 'Voltar para o CineFlux',
      catalogBtn: 'Catálogo',
      exportJson: 'Exportar JSON',
      importJson: 'Importar JSON',
      resetExample: 'Restaurar Exemplo',
      logout: 'Sair',
      moviesTab: 'Filmes',
      seriesTab: 'Séries e Temporadas',
      envMissingTitle: 'Variável de ambiente não configurada',
      wrongPassword: 'Senha incorreta. Verifique sua variável VITE_ADMIN_PASSWORD no .env.',
      passwordLabel: 'Senha de Administrador',
      passwordPlaceholder: 'Digite a senha configurada no .env',
      enterPanel: 'Entrar no Painel',
      exportedMsg: 'Arquivo db.json exportado com sucesso!',
      resetMsg: 'Catálogo restaurado para os dados iniciais (db.example.json).',
      closeFeedback: 'Fechar',
    },
    lang: {
      label: 'Idioma',
      systemDefault: 'Padrão do sistema',
    },
  },
  en: {
    landing: {
      adminBtn: 'Admin',
      headlineStart: 'CINEMA WITHOUT',
      headlineAccent: 'LIMITS',
      subtitle:
        'Explore movies, series, and full seasons with multiple audio tracks, instant playback, and a locally managed catalog.',
      enterCatalog: 'Enter Catalog',
      adminPanel: 'Admin Panel',
      moviesCount: 'Movies available',
      seriesCount: 'Series in catalog',
      footerText: 'CineFlux Streaming • Local catalog with JSON persistence',
      adminAccess: 'Admin Access',
    },
    nav: {
      home: 'Home',
      movies: 'Movies',
      series: 'Series',
      searchPlaceholder: 'Search title or genre...',
      searchAria: 'Search',
      clearSearch: 'Clear search',
      admin: 'Admin',
      backToLanding: 'Back to landing page',
    },
    home: {
      featuredBadge: 'CineFlux Featured',
      watch: 'Watch',
      moreInfo: 'More Info',
      moviesRow: 'Movies',
      seriesRow: 'Series',
      titleSingular: 'title',
      titlePlural: 'titles',
      noSearchResults: 'No titles found for',
      noSearchHint: 'Try another search term or add new titles in the Admin Panel.',
      emptyCatalogTitle: 'Your catalog is empty',
      emptyCatalogDesc:
        'There are no movies or series registered yet. Open the Admin Panel to add titles or import a db.json file.',
      goToAdmin: 'Go to Admin Panel',
    },
    modal: {
      movieBadge: 'Movie',
      seriesBadge: 'Series',
      watch: 'Watch',
      duration: 'Duration',
      seasonSingular: 'Season',
      seasonPlural: 'Seasons',
      synopsis: 'Synopsis',
      audioTracks: 'Audio Track / Dubbing',
      episodes: 'Episodes',
      unavailableBadge: 'Unavailable',
      selectedAudio: 'Selected audio',
      noEpisodesSeason: 'No episodes registered for Season',
      unavailableTitle: 'Episode Unavailable',
      movieUnavailableTitle: 'Unavailable',
      movieUnavailableReason: 'No valid video URL is registered for this movie.',
      episodeInactiveReason: 'is currently marked as Inactive.',
      episodeInvalidReason: 'has an invalid URL or ID for playback.',
      noEpisodesTitle: 'No Episodes Available',
      noEpisodesSeasonReason: 'does not have any episodes registered yet.',
    },
    player: {
      back: 'Back',
      audio: 'Audio',
      close: 'Close player',
      playbackErrorTitle: 'Playback Error',
      playbackErrorReason: 'Could not load the video stream from the provided URL.',
    },
    unavailable: {
      defaultTitle: 'Content Unavailable',
      message: 'This episode or title is currently unavailable.',
      ok: 'Got it',
      closeAria: 'Close notice',
    },
    admin: {
      title: 'CineFlux Admin',
      restricted: 'Restricted access to catalog management',
      backToCineflux: 'Back to CineFlux',
      catalogBtn: 'Catalog',
      exportJson: 'Export JSON',
      importJson: 'Import JSON',
      resetExample: 'Restore Example',
      logout: 'Sign Out',
      moviesTab: 'Movies',
      seriesTab: 'Series & Seasons',
      envMissingTitle: 'Environment variable not configured',
      wrongPassword: 'Incorrect password. Check VITE_ADMIN_PASSWORD in your .env file.',
      passwordLabel: 'Admin Password',
      passwordPlaceholder: 'Enter the password from .env',
      enterPanel: 'Enter Panel',
      exportedMsg: 'db.json exported successfully!',
      resetMsg: 'Catalog restored to initial example data (db.example.json).',
      closeFeedback: 'Close',
    },
    lang: {
      label: 'Language',
      systemDefault: 'System default',
    },
  },
  et: {
    landing: {
      adminBtn: 'Admin',
      headlineStart: 'KINO ILMA',
      headlineAccent: 'PIIRIDETA',
      subtitle:
        'Avasta filme, sarju ja täishooaegu mitme heliraja, kohese taasesituse ja kohaliku kataloogiga.',
      enterCatalog: 'Sisene kataloogi',
      adminPanel: 'Adminpaneel',
      moviesCount: 'Filmi saadaval',
      seriesCount: 'Sarja kataloogis',
      footerText: 'CineFlux Streaming • Kohalik kataloog JSON-salvestusega',
      adminAccess: 'Administraatori ligipääs',
    },
    nav: {
      home: 'Avaleht',
      movies: 'Filmid',
      series: 'Sarjad',
      searchPlaceholder: 'Otsi pealkirja või žanri...',
      searchAria: 'Otsi',
      clearSearch: 'Tühjenda otsing',
      admin: 'Admin',
      backToLanding: 'Tagasi avalehele',
    },
    home: {
      featuredBadge: 'CineFlux Esiletõstetud',
      watch: 'Vaata',
      moreInfo: 'Lisainfo',
      moviesRow: 'Filmid',
      seriesRow: 'Sarjad',
      titleSingular: 'pealkiri',
      titlePlural: 'pealkirja',
      noSearchResults: 'Ühtegi tulemust ei leitud otsingule',
      noSearchHint: 'Proovi teist otsingusõna või lisa uusi pealkirju adminpaneelis.',
      emptyCatalogTitle: 'Sinu kataloog on tühi',
      emptyCatalogDesc:
        'Ühtegi filmi ega sarja pole veel lisatud. Ava adminpaneel, et lisada sisu või importida db.json fail.',
      goToAdmin: 'Mine adminpaneeli',
    },
    modal: {
      movieBadge: 'Film',
      seriesBadge: 'Sari',
      watch: 'Vaata',
      duration: 'Kestus',
      seasonSingular: 'Hooaeg',
      seasonPlural: 'Hooaega',
      synopsis: 'Sünopsis',
      audioTracks: 'Heliriba / Dubleerimine',
      episodes: 'Osad',
      unavailableBadge: 'Pole saadaval',
      selectedAudio: 'Valitud heli',
      noEpisodesSeason: 'Sellel hooajal pole veel osi lisatud:',
      unavailableTitle: 'Osa pole saadaval',
      movieUnavailableTitle: 'Pole saadaval',
      movieUnavailableReason: 'Selle filmi jaoks pole kehtivat video URL-i lisatud.',
      episodeInactiveReason: 'on hetkel märgitud mitteaktiivseks.',
      episodeInvalidReason: 'sisaldab vigast URL-i või ID-d.',
      noEpisodesTitle: 'Osid pole saadaval',
      noEpisodesSeasonReason: 'ei sisalda veel ühtegi osa.',
    },
    player: {
      back: 'Tagasi',
      audio: 'Heli',
      close: 'Sulge mängija',
      playbackErrorTitle: 'Taasesituse viga',
      playbackErrorReason: 'Videovoogu ei õnnestunud määratud URL-ilt laadida.',
    },
    unavailable: {
      defaultTitle: 'Sisu pole saadaval',
      message: 'See osa või pealkiri pole hetkel saadaval.',
      ok: 'Sain aru',
      closeAria: 'Sulge teade',
    },
    admin: {
      title: 'CineFlux Admin',
      restricted: 'Piiratud ligipääs kataloogi haldusele',
      backToCineflux: 'Tagasi CineFluxi',
      catalogBtn: 'Kataloog',
      exportJson: 'Ekspordi JSON',
      importJson: 'Impordi JSON',
      resetExample: 'Taasta näidis',
      logout: 'Logi välja',
      moviesTab: 'Filmid',
      seriesTab: 'Sarjad ja hooajad',
      envMissingTitle: 'Keskkonnamuutuja pole seadistatud',
      wrongPassword: 'Vale parool. Kontrolli .env failis muutujat VITE_ADMIN_PASSWORD.',
      passwordLabel: 'Administraatori parool',
      passwordPlaceholder: 'Sisesta .env parool',
      enterPanel: 'Sisene paneeli',
      exportedMsg: 'Fail db.json edukalt eksporditud!',
      resetMsg: 'Kataloog taastati algandmetele (db.example.json).',
      closeFeedback: 'Sulge',
    },
    lang: {
      label: 'Keel',
      systemDefault: 'Süsteemi vaikekeel',
    },
  },
  es: {
    landing: {
      adminBtn: 'Admin',
      headlineStart: 'CINE SIN',
      headlineAccent: 'LÍMITES',
      subtitle:
        'Explora películas, series y temporadas completas con múltiples pistas de audio, reproducción instantánea y catálogo local.',
      enterCatalog: 'Entrar al Catálogo',
      adminPanel: 'Panel Admin',
      moviesCount: 'Películas disponibles',
      seriesCount: 'Series en catálogo',
      footerText: 'CineFlux Streaming • Catálogo local con persistencia JSON',
      adminAccess: 'Acceso Administrativo',
    },
    nav: {
      home: 'Inicio',
      movies: 'Películas',
      series: 'Series',
      searchPlaceholder: 'Buscar título o género...',
      searchAria: 'Buscar',
      clearSearch: 'Limpiar búsqueda',
      admin: 'Admin',
      backToLanding: 'Volver al inicio',
    },
    home: {
      featuredBadge: 'Destacado CineFlux',
      watch: 'Ver ahora',
      moreInfo: 'Más Información',
      moviesRow: 'Películas',
      seriesRow: 'Series',
      titleSingular: 'título',
      titlePlural: 'títulos',
      noSearchResults: 'No se encontraron títulos para',
      noSearchHint: 'Prueba con otro término o agrega títulos en el Panel Admin.',
      emptyCatalogTitle: 'Tu catálogo está vacío',
      emptyCatalogDesc:
        'Aún no hay películas ni series registradas. Ve al Panel Admin para agregar títulos o importar un archivo db.json.',
      goToAdmin: 'Ir al Panel Admin',
    },
    modal: {
      movieBadge: 'Película',
      seriesBadge: 'Serie',
      watch: 'Ver ahora',
      duration: 'Duración',
      seasonSingular: 'Temporada',
      seasonPlural: 'Temporadas',
      synopsis: 'Sinopsis',
      audioTracks: 'Pista de Audio / Doblaje',
      episodes: 'Episodios',
      unavailableBadge: 'No disponible',
      selectedAudio: 'Audio seleccionado',
      noEpisodesSeason: 'No hay episodios registrados para la Temporada',
      unavailableTitle: 'Episodio No Disponible',
      movieUnavailableTitle: 'No Disponible',
      movieUnavailableReason: 'No se registró ninguna URL de video válida para esta película.',
      episodeInactiveReason: 'está marcado como Inactivo en este momento.',
      episodeInvalidReason: 'tiene una URL o ID inválido para reproducir.',
      noEpisodesTitle: 'Sin Episodios Disponibles',
      noEpisodesSeasonReason: 'aún no tiene episodios registrados.',
    },
    player: {
      back: 'Volver',
      audio: 'Audio',
      close: 'Cerrar reproductor',
      playbackErrorTitle: 'Error de Reproducción',
      playbackErrorReason: 'No se pudo cargar el video desde la URL proporcionada.',
    },
    unavailable: {
      defaultTitle: 'Contenido No Disponible',
      message: 'Este episodio o título no está disponible en este momento.',
      ok: 'Entendido',
      closeAria: 'Cerrar aviso',
    },
    admin: {
      title: 'CineFlux Admin',
      restricted: 'Acceso restringido a la gestión del catálogo',
      backToCineflux: 'Volver a CineFlux',
      catalogBtn: 'Catálogo',
      exportJson: 'Exportar JSON',
      importJson: 'Importar JSON',
      resetExample: 'Restaurar Ejemplo',
      logout: 'Salir',
      moviesTab: 'Películas',
      seriesTab: 'Series y Temporadas',
      envMissingTitle: 'Variable de entorno no configurada',
      wrongPassword: 'Contraseña incorrecta. Verifica VITE_ADMIN_PASSWORD en tu archivo .env.',
      passwordLabel: 'Contraseña de Administrador',
      passwordPlaceholder: 'Ingresa la contraseña del .env',
      enterPanel: 'Entrar al Panel',
      exportedMsg: '¡Archivo db.json exportado con éxito!',
      resetMsg: 'Catálogo restaurado a los datos iniciales (db.example.json).',
      closeFeedback: 'Cerrar',
    },
    lang: {
      label: 'Idioma',
      systemDefault: 'Predeterminado del sistema',
    },
  },
} as const;

export type TranslationDict = (typeof translations)[SupportedLang];

interface LanguageContextValue {
  lang: SupportedLang;
  isSystemDefault: boolean;
  setLanguage: (lang: SupportedLang) => void;
  resetToSystemLanguage: () => void;
  t: TranslationDict;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [storedLang, setStoredLang] = useState<SupportedLang | null>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'pt' || saved === 'en' || saved === 'et' || saved === 'es') {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return null;
  });

  const [systemLang, setSystemLang] = useState<SupportedLang>(() =>
    detectSystemLanguage()
  );

  useEffect(() => {
    const onLangChange = () => setSystemLang(detectSystemLanguage());
    window.addEventListener('languagechange', onLangChange);
    return () => window.removeEventListener('languagechange', onLangChange);
  }, []);

  const lang: SupportedLang = storedLang ?? systemLang;
  const isSystemDefault = storedLang === null;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLanguage = (next: SupportedLang) => {
    setStoredLang(next);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // ignore
    }
  };

  const resetToSystemLanguage = () => {
    setStoredLang(null);
    try {
      localStorage.removeItem(LANG_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        isSystemDefault,
        setLanguage,
        resetToSystemLanguage,
        t: translations[lang],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
