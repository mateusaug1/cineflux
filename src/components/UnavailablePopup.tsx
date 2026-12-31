import React from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface UnavailablePopupProps {
  isOpen: boolean;
  title?: string;
  reason?: string;
  onClose: () => void;
}

export const UnavailablePopup: React.FC<UnavailablePopupProps> = ({
  isOpen,
  title,
  reason,
  onClose,
}) => {
  const { t } = useLanguage();

  if (!isOpen) return null;

  return (
    <div
      id="unavailable-popup-overlay"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        id="unavailable-popup-dialog"
        className="relative w-full max-w-md rounded-xl border border-red-500/30 bg-[#1c1c1c] p-6 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          id="unavailable-popup-close"
          onClick={onClose}
          className="absolute top-4 right-4 rounded-full p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white cursor-pointer"
          aria-label={t.unavailable.closeAria}
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#E50914]/15 text-[#E50914]">
          <AlertTriangle className="h-7 w-7" />
        </div>

        <h3 className="text-xl font-bold text-white">
          {title || t.unavailable.defaultTitle}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
          {t.unavailable.message}
        </p>

        {reason && (
          <p className="mt-2 rounded-md border border-zinc-800 bg-black/40 px-3 py-2 text-xs text-zinc-400">
            {reason}
          </p>
        )}

        <button
          id="unavailable-popup-ok"
          onClick={onClose}
          className="mt-6 w-full rounded-md bg-[#E50914] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#F40612] cursor-pointer"
        >
          {t.unavailable.ok}
        </button>
      </div>
    </div>
  );
};
