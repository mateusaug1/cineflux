import React, { useState } from 'react';
import { AlertTriangle, ArrowLeft, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { LanguageSelector } from '../LanguageSelector';

interface AdminLoginProps {
  onSuccess: () => void;
  onBack: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onSuccess, onBack }) => {
  const { t } = useLanguage();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const configuredPassword = import.meta.env.VITE_ADMIN_PASSWORD as
    | string
    | undefined;
  const isEnvConfigured = Boolean(
    configuredPassword && configuredPassword.trim().length > 0
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEnvConfigured) {
      return;
    }
    if (password === configuredPassword) {
      setError('');
      onSuccess();
    } else {
      setError(t.admin.wrongPassword);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center bg-[#141414] px-4 text-white">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 20%, rgba(229, 9, 20, 0.2), transparent 60%)',
        }}
      />

      <div className="relative z-10 w-full max-w-md rounded-xl border border-white/10 bg-[#181818] p-8 shadow-2xl">
        <div className="mb-6 flex items-center justify-between gap-2">
          <button
            id="admin-login-back-btn"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition hover:text-white cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.admin.backToCineflux}
          </button>
          <LanguageSelector />
        </div>

        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#E50914]/15 text-[#E50914]">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">{t.admin.title}</h1>
            <p className="text-xs text-zinc-400">{t.admin.restricted}</p>
          </div>
        </div>

        {!isEnvConfigured ? (
          <div
            id="admin-env-missing-error"
            className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-5 text-sm text-amber-200"
          >
            <div className="mb-2 flex items-center gap-2 font-bold text-amber-400">
              <AlertTriangle className="h-5 w-5" />
              {t.admin.envMissingTitle}
            </div>
            <p className="leading-relaxed text-zinc-300">
              <code className="rounded bg-black/50 px-1.5 py-0.5 text-amber-300">
                VITE_ADMIN_PASSWORD
              </code>
            </p>
            <ol className="mt-3 list-inside list-decimal space-y-1 text-xs text-zinc-300">
              <li>
                <code className="bg-black/40 px-1">.env.example</code> →{' '}
                <code className="bg-black/40 px-1">.env</code>
              </li>
              <li>
                <code className="bg-black/40 px-1">VITE_ADMIN_PASSWORD=...</code>
              </li>
              <li>Restart dev server</li>
            </ol>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="admin-password-input"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400"
              >
                {t.admin.passwordLabel}
              </label>
              <div className="relative">
                <Lock className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <input
                  id="admin-password-input"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t.admin.passwordPlaceholder}
                  required
                  className="w-full rounded-lg border border-zinc-700 bg-[#141414] py-3 pr-4 pl-10 text-sm text-white placeholder-zinc-500 focus:border-[#E50914] focus:outline-none"
                />
              </div>
            </div>

            {error && (
              <p
                id="admin-login-error"
                className="rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-400"
              >
                {error}
              </p>
            )}

            <button
              id="admin-login-submit-btn"
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#E50914] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#F40612] cursor-pointer"
            >
              <KeyRound className="h-4 w-4" />
              {t.admin.enterPanel}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
