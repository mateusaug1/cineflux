import React, { useRef, useState } from 'react';
import { ArrowLeft, Maximize, Pause, Play, RotateCcw, RotateCw, Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { ActivePlayback } from '../types/media';
import { driveId } from '../video';

interface Props { playback: ActivePlayback | null; onClose: () => void; onPlaybackError: (reason: string) => void }

const clock = (s: number) => {
  const t = Math.floor(s || 0), h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60;
  return `${h ? `${h}:${String(m).padStart(2, '0')}` : m}:${String(t % 60).padStart(2, '0')}`;
};

export const VideoPlayerModal: React.FC<Props> = (props) =>
  props.playback ? <Player key={props.playback.videoUrl} {...props} playback={props.playback} /> : null;

const Player: React.FC<Props & { playback: ActivePlayback }> = ({ playback, onClose, onPlaybackError }) => {
  const { t } = useLanguage();
  const video = useRef<HTMLVideoElement>(null), box = useRef<HTMLDivElement>(null), timer = useRef(0);
  const [s, set] = useState({ paused: true, time: 0, total: 0, loaded: 0, volume: 1, muted: false, rate: 1, waiting: true });
  const [idle, setIdle] = useState(false);
  const drive = driveId(playback.videoUrl);
  const v = () => video.current!;
  const sync = () => {
    const e = v(), b = e.buffered;
    set((p) => ({ ...p, paused: e.paused, time: e.currentTime, total: e.duration || 0, loaded: b.length ? b.end(b.length - 1) : 0, volume: e.volume, muted: e.muted, rate: e.playbackRate }));
  };
  const wake = () => { setIdle(false); clearTimeout(timer.current); timer.current = window.setTimeout(() => setIdle(true), 2800); };
  const toggle = () => { if (v().paused) v().play(); else v().pause(); wake(); };
  const skip = (n: number) => { v().currentTime += n; wake(); };
  const full = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (box.current?.requestFullscreen) box.current.requestFullscreen();
    else (v() as unknown as { webkitEnterFullscreen?: () => void }).webkitEnterFullscreen?.();
  };
  const key = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') return onClose();
    if (drive || (e.target as HTMLElement).tagName === 'INPUT') return;
    const actions: Record<string, () => void> = {
      ' ': toggle, k: toggle, j: () => skip(-10), l: () => skip(10), ArrowLeft: () => skip(-5), ArrowRight: () => skip(5),
      f: full, m: () => { v().muted = !v().muted; },
    };
    if (actions[e.key]) { e.preventDefault(); actions[e.key](); }
  };
  const hidden = idle && !s.paused;
  const btn = 'rounded-full p-2 hover:bg-white/15 cursor-pointer';
  const pct = (n: number) => `${s.total ? (n / s.total) * 100 : 0}%`;

  const header = (
    <div className="flex items-center gap-3">
      <button onClick={onClose} className={btn} aria-label={t.player.back}><ArrowLeft className="h-6 w-6" /></button>
      <div>
        <h3 className="text-sm font-semibold md:text-lg">{playback.title}</h3>
        {playback.subtitle && <p className="text-xs text-zinc-300">{playback.subtitle}</p>}
      </div>
    </div>
  );

  return (
    <div id="video-player-modal" ref={(el) => { box.current = el; if (el && !el.contains(document.activeElement)) el.focus(); }}
      tabIndex={-1} onKeyDown={key} onPointerMove={wake}
      className={`fixed inset-0 z-[60] flex flex-col bg-black text-white outline-none ${hidden ? 'cursor-none' : ''}`}>
      {drive ? (
        <>
          <div className="p-2">{header}</div>
          <iframe src={`https://drive.google.com/file/d/${drive}/preview`} title={playback.title} className="w-full flex-1" allow="autoplay; fullscreen" allowFullScreen />
        </>
      ) : (
        <>
          <video ref={video} src={playback.videoUrl} poster={playback.posterUrl} autoPlay playsInline className="h-full w-full"
            onClick={toggle} onDoubleClick={full} onTimeUpdate={sync} onProgress={sync} onPlay={() => { sync(); wake(); }} onPause={sync}
            onLoadedMetadata={sync} onVolumeChange={sync} onRateChange={sync}
            onWaiting={() => set((p) => ({ ...p, waiting: true }))} onCanPlay={() => set((p) => ({ ...p, waiting: false }))} onPlaying={() => set((p) => ({ ...p, waiting: false }))}
            onError={() => { onClose(); onPlaybackError(t.player.playbackErrorReason); }} />
          {s.waiting && <div className="pointer-events-none absolute left-1/2 top-1/2 -ml-7 -mt-7 h-14 w-14 animate-spin rounded-full border-4 border-white/20 border-t-white" />}
          <div className={`transition-opacity ${hidden ? 'pointer-events-none opacity-0' : ''}`}>
            <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/80 to-transparent p-3 pb-10">{header}</div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-12">
              <div className="group relative flex h-5 items-center">
                <div className="relative h-1 w-full bg-white/25 group-hover:h-1.5">
                  <div className="absolute h-full bg-white/40" style={{ width: pct(s.loaded) }} />
                  <div className="absolute h-full bg-[#f03]" style={{ width: pct(s.time) }} />
                  <div className="absolute top-1/2 -ml-1.5 -mt-1.5 h-3 w-3 rounded-full bg-[#f03]" style={{ left: pct(s.time) }} />
                </div>
                <input type="range" aria-label="Posição do vídeo" min={0} max={s.total || 0} step="any" value={s.time}
                  onChange={(e) => { v().currentTime = +e.target.value; }} className="absolute inset-0 w-full cursor-pointer opacity-0" />
              </div>
              <div className="flex items-center gap-1">
                <button className={btn} onClick={toggle} aria-label={s.paused ? 'Reproduzir' : 'Pausar'}>{s.paused ? <Play className="fill-current" /> : <Pause className="fill-current" />}</button>
                <button className={btn} onClick={() => skip(-10)} aria-label="Voltar 10 segundos"><RotateCcw className="h-5 w-5" /></button>
                <button className={btn} onClick={() => skip(10)} aria-label="Avançar 10 segundos"><RotateCw className="h-5 w-5" /></button>
                <button className={btn} onClick={() => { v().muted = !v().muted; }} aria-label="Som">{s.muted || !s.volume ? <VolumeX /> : <Volume2 />}</button>
                <input type="range" aria-label="Volume" min={0} max={1} step={0.05} value={s.muted ? 0 : s.volume}
                  onChange={(e) => { v().volume = +e.target.value; v().muted = false; }} className="hidden w-20 accent-white sm:block" />
                <span className="ml-1 text-xs tabular-nums">{clock(s.time)} / {clock(s.total)}</span>
                <button className={`${btn} ml-auto text-sm font-semibold`} aria-label="Velocidade"
                  onClick={() => { v().playbackRate = s.rate >= 2 ? 0.75 : s.rate + 0.25; }}>{s.rate}x</button>
                <button className={btn} onClick={full} aria-label="Tela cheia"><Maximize /></button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
