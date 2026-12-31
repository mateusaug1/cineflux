import React from 'react';
import { Globe } from 'lucide-react';
import {
  LANGUAGE_LABELS,
  useLanguage,
  type SupportedLang,
} from '../context/LanguageContext';

export const LanguageSelector: React.FC = () => {
  const { lang, isSystemDefault, setLanguage, resetToSystemLanguage, t } =
    useLanguage();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    if (val === 'system') {
      resetToSystemLanguage();
    } else {
      setLanguage(val as SupportedLang);
    }
  };

  return (
    <div className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-black/60 px-2.5 py-1.5 text-xs text-zinc-200 backdrop-blur-sm">
      <Globe className="h-3.5 w-3.5 text-[#E50914] flex-shrink-0" />
      <select
        id="language-selector"
        aria-label={t.lang.label}
        value={isSystemDefault ? 'system' : lang}
        onChange={handleChange}
        className="bg-transparent text-xs font-medium text-white focus:outline-none cursor-pointer"
      >
        <option value="system" className="bg-[#181818] text-white">
          {t.lang.systemDefault} ({LANGUAGE_LABELS[lang].code})
        </option>
        {(Object.keys(LANGUAGE_LABELS) as SupportedLang[]).map((code) => (
          <option key={code} value={code} className="bg-[#181818] text-white">
            {LANGUAGE_LABELS[code].name} ({LANGUAGE_LABELS[code].code})
          </option>
        ))}
      </select>
    </div>
  );
};
