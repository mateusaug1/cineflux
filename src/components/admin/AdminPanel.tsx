import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  Film,
  LogOut,
  RotateCcw,
  ShieldCheck,
  Tv,
  Upload,
  XCircle,
} from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { useLanguage } from '../../context/LanguageContext';
import { LanguageSelector } from '../LanguageSelector';
import { AdminLogin } from './AdminLogin';
import { PublishBar } from './PublishBar';
import { MoviesManager } from './MoviesManager';
import { SeriesManager } from './SeriesManager';

interface AdminPanelProps {
  onBackToCatalog: () => void;
}

type AdminTab = 'movies' | 'series';

export const AdminPanel: React.FC<AdminPanelProps> = ({ onBackToCatalog }) => {
  const { db, exportJson, importJson, resetToExample } = useCatalog();
  const { t } = useLanguage();
  const [authenticated, setAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('movies');
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!authenticated) {
    return (
      <AdminLogin
        onSuccess={() => setAuthenticated(true)}
        onBack={onBackToCatalog}
      />
    );
  }

  const handleImportChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const result = await importJson(file);
    setFeedback(result);
    e.target.value = '';
  };

  return (
    <div className="min-h-screen bg-[#141414] pb-16 text-white">
      {/* Top Action Bar (with Exportar JSON & Importar JSON) */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#141414]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 py-4 md:flex-row md:items-center md:px-8">
          <div className="flex items-center gap-4">
            <button
              id="admin-back-catalog-btn"
              onClick={onBackToCatalog}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-xs font-semibold text-zinc-200 transition hover:bg-zinc-800 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              {t.admin.catalogBtn}
            </button>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-6 w-6 text-[#E50914]" />
              <div>
                <h1 className="text-lg font-bold text-white leading-tight">
                  {t.admin.title}
                </h1>
                <p className="text-[11px] text-zinc-400">
                  {db.movies.length} {t.home.moviesRow.toLowerCase()} •{' '}
                  {db.series.length} {t.home.seriesRow.toLowerCase()}
                </p>
              </div>
            </div>
          </div>

          {/* JSON Export / Import Actions & Language */}
          <div className="flex flex-wrap items-center gap-2.5">
            <LanguageSelector />

            <input
              ref={fileInputRef}
              id="admin-import-json-input"
              type="file"
              accept=".json,application/json"
              onChange={handleImportChange}
              className="hidden"
            />

            <button
              id="admin-export-json-btn"
              onClick={() => {
                exportJson();
                setFeedback({
                  ok: true,
                  message: t.admin.exportedMsg,
                });
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-[#E50914] px-4 py-2 text-xs font-bold text-white shadow transition hover:bg-[#F40612] cursor-pointer"
            >
              <Download className="h-4 w-4" />
              {t.admin.exportJson}
            </button>

            <button
              id="admin-import-json-btn"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-600 bg-zinc-800 px-4 py-2 text-xs font-bold text-white transition hover:bg-zinc-700 cursor-pointer"
            >
              <Upload className="h-4 w-4" />
              {t.admin.importJson}
            </button>

            <button
              id="admin-reset-example-btn"
              onClick={() => {
                resetToExample();
                setFeedback({
                  ok: true,
                  message: t.admin.resetMsg,
                });
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs font-medium text-zinc-300 transition hover:bg-zinc-800 cursor-pointer"
              title={t.admin.resetExample}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {t.admin.resetExample}
            </button>

            <button
              id="admin-logout-btn"
              onClick={() => setAuthenticated(false)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-900/40 bg-red-950/30 px-3 py-2 text-xs font-medium text-red-400 transition hover:bg-red-900/40 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              {t.admin.logout}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pt-6 md:px-8">
        <PublishBar />
        {/* Feedback Banner */}
        {feedback && (
          <div
            className={`mb-6 flex items-center justify-between rounded-lg border px-4 py-3 text-sm ${
              feedback.ok
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                : 'border-red-500/30 bg-red-500/10 text-red-300'
            }`}
          >
            <span className="flex items-center gap-2">
              {feedback.ok ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : (
                <XCircle className="h-4 w-4" />
              )}
              {feedback.message}
            </span>
            <button
              onClick={() => setFeedback(null)}
              className="text-xs underline opacity-80 hover:opacity-100 cursor-pointer"
            >
              {t.admin.closeFeedback}
            </button>
          </div>
        )}

        {/* Section Tabs: Filmes / Séries */}
        <div className="mb-8 flex gap-3 border-b border-white/10 pb-4">
          <button
            id="admin-tab-movies"
            onClick={() => setActiveTab('movies')}
            className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold transition cursor-pointer ${
              activeTab === 'movies'
                ? 'bg-[#E50914] text-white shadow'
                : 'bg-[#181818] text-zinc-400 hover:bg-zinc-800 hover:text-white'
            }`}
          >
            <Film className="h-4 w-4" />
            {t.admin.moviesTab} ({db.movies.length})
          </button>

          <button
            id="admin-tab-series"
            onClick={() => setActiveTab('series')}
            className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold transition cursor-pointer ${
              activeTab === 'series'
                ? 'bg-[#E50914] text-white shadow'
                : 'bg-[#181818] text-zinc-400 hover:bg-zinc-800 hover:text-white'
            }`}
          >
            <Tv className="h-4 w-4" />
            {t.admin.seriesTab} ({db.series.length})
          </button>
        </div>

        {activeTab === 'movies' ? <MoviesManager /> : <SeriesManager />}
      </main>
    </div>
  );
};
