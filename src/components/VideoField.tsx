import React, { useState } from 'react';
import { driveId, isMp4 } from '../video';

export const VideoField: React.FC<{ id: string; value: string; required?: boolean; onChange: (v: string) => void }> = ({ id, value, required, onChange }) => {
  const [picked, setPicked] = useState<'mp4' | 'drive' | null>(null);
  const type = picked ?? (driveId(value) ? 'drive' : 'mp4');
  const ok = type === 'drive' ? driveId(value) !== null : isMp4(value);
  return (
    <div>
      <div className="mb-2 flex gap-2">
        {(['mp4', 'drive'] as const).map((k) => (
          <button key={k} type="button" onClick={() => setPicked(k)} aria-pressed={type === k}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer ${type === k ? 'bg-white text-black' : 'bg-zinc-800 text-zinc-300'}`}>
            {k === 'mp4' ? 'Link MP4' : 'Google Drive'}
          </button>
        ))}
      </div>
      <input id={id} type="url" required={required} value={value} onChange={(e) => onChange(e.target.value)}
        ref={(el) => el?.setCustomValidity(value && !ok ? 'Link não combina com o tipo escolhido.' : '')}
        placeholder={type === 'mp4' ? 'https://site.com/video.mp4' : 'https://drive.google.com/file/d/…/view'}
        className="w-full rounded-lg border border-zinc-700 bg-black/40 px-3 py-2 text-sm text-white focus:border-red-600 focus:outline-none" />
      {value && !ok && <p className="mt-1 text-xs text-amber-400">{type === 'mp4' ? 'Use um link direto terminado em .mp4.' : 'Use o link de compartilhamento de um arquivo do Drive.'}</p>}
      {type === 'drive' && <p className="mt-1 text-xs text-zinc-400">No Drive, compartilhe como “Qualquer pessoa com o link”.</p>}
    </div>
  );
};
