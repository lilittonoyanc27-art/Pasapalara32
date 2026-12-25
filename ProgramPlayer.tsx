import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  ChevronLeft,
  ChevronRight,
  Clock,
  Pause,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { PROGRAMS } from './dataPrograms';
import { SUBTITLES_P3 } from './dataSubtitlesP3';
import { ClickTranslate } from './ClickTranslate';
import { formatTimeSec, speakSpanish } from './storage';
import type { FavoriteItem, SubtitleLine } from './types';

interface YTPlayerInstance {
  cueVideoById?: (opts: { videoId: string; startSeconds?: number }) => void;
  destroy?: () => void;
  getCurrentTime?: () => number;
  getPlayerState?: () => number;
  pauseVideo?: () => void;
  playVideo?: () => void;
  seekTo?: (seconds: number, allowSeekAhead?: boolean) => void;
  setPlaybackRate?: (rate: number) => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        el: HTMLElement | string,
        opts: {
          videoId: string;
          playerVars?: Record<string, number | string>;
          events?: {
            onReady?: (e: { target: YTPlayerInstance }) => void;
            onStateChange?: (e: { data: number }) => void;
          };
        },
      ) => YTPlayerInstance;
      PlayerState?: { PLAYING: number; PAUSED: number; ENDED: number };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<void> | null = null;

function ensureYouTubeApi(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.YT && window.YT.Player) return Promise.resolve();
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (prev) prev();
      resolve();
    };
    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      document.head.appendChild(tag);
    }
    const poll = window.setInterval(() => {
      if (window.YT && window.YT.Player) {
        window.clearInterval(poll);
        resolve();
      }
    }, 250);
  });
  return ytApiPromise;
}

interface ProgramPlayerProps {
  programId: 'p1' | 'p2' | 'p3';
  onSelectProgram: (id: 'p1' | 'p2' | 'p3') => void;
  initialSeekSec?: number | null;
  onConsumedSeek?: () => void;
  subtitleSize: 'sm' | 'md' | 'lg' | 'xl';
  onChangeSubtitleSize: (size: 'sm' | 'md' | 'lg' | 'xl') => void;
  favorites: FavoriteItem[];
  onToggleFavorite: (item: FavoriteItem) => void;
  onTranslationOpened: () => void;
}

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5];

const SUBTITLE_SIZE_CLASSES: Record<'sm' | 'md' | 'lg' | 'xl', string> = {
  sm: 'text-lg sm:text-xl',
  md: 'text-xl sm:text-2xl',
  lg: 'text-2xl sm:text-3xl',
  xl: 'text-3xl sm:text-4xl',
};

export const ProgramPlayer: React.FC<ProgramPlayerProps> = ({
  programId,
  onSelectProgram,
  initialSeekSec,
  onConsumedSeek,
  subtitleSize,
  onChangeSubtitleSize,
  favorites,
  onToggleFavorite,
  onTranslationOpened,
}) => {
  const program = useMemo(() => PROGRAMS[0], []);

  const subtitles: SubtitleLine[] = SUBTITLES_P3;

  const playerMountRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const transcriptContainerRef = useRef<HTMLDivElement | null>(null);
  const activeRowRef = useRef<HTMLDivElement | null>(null);

  const [playerReady, setPlayerReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [autoScroll, setAutoScroll] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSegment, setActiveSegment] = useState<string>('Todos');
  const [openLineIds, setOpenLineIds] = useState<Record<string, boolean>>({});
  const [stageTranslationOpen, setStageTranslationOpen] = useState(false);

  // Reset UI filters when switching program
  useEffect(() => {
    setActiveSegment('Todos');
    setSearchQuery('');
    setOpenLineIds({});
    setStageTranslationOpen(false);
    setCurrentTime(0);
    setIsPlaying(false);
  }, [programId]);

  // Mount YouTube IFrame Player
  useEffect(() => {
    let cancelled = false;
    setPlayerReady(false);

    ensureYouTubeApi().then(() => {
      if (cancelled || !playerMountRef.current || !window.YT?.Player) return;

      if (playerRef.current?.destroy) {
        try {
          playerRef.current.destroy();
        } catch {
          // ignore
        }
        playerRef.current = null;
      }

      playerMountRef.current.innerHTML = '';
      const host = document.createElement('div');
      host.className = 'w-full h-full';
      playerMountRef.current.appendChild(host);

      const player = new window.YT.Player(host, {
        videoId: program.youtubeId,
        playerVars: {
          autoplay: 0,
          rel: 0,
          modestbranding: 1,
          cc_load_policy: 0,
          playsinline: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: (ev) => {
            if (cancelled) return;
            playerRef.current = ev.target;
            setPlayerReady(true);
            try {
              ev.target.setPlaybackRate?.(playbackRate);
            } catch {
              // ignore
            }
            if (initialSeekSec != null && initialSeekSec > 0) {
              ev.target.cueVideoById?.({ videoId: program.youtubeId, startSeconds: initialSeekSec });
              setCurrentTime(initialSeekSec);
              onConsumedSeek?.();
            } else if (initialSeekSec === 0) {
              onConsumedSeek?.();
            }
          },
          onStateChange: (ev) => {
            if (cancelled) return;
            setIsPlaying(ev.data === 1);
          },
        },
      });
      playerRef.current = player;
    });

    return () => {
      cancelled = true;
      if (playerRef.current?.destroy) {
        try {
          playerRef.current.destroy();
        } catch {
          // ignore
        }
        playerRef.current = null;
      }
    };
  }, [program.youtubeId]);

  // Handle external seek requests without auto-starting playback
  useEffect(() => {
    if (playerReady && initialSeekSec != null) {
      if (initialSeekSec > 0) {
        if (isPlaying) {
          playerRef.current?.seekTo?.(initialSeekSec, true);
        } else {
          playerRef.current?.cueVideoById?.({ videoId: program.youtubeId, startSeconds: initialSeekSec });
        }
        setCurrentTime(initialSeekSec);
      }
      onConsumedSeek?.();
    }
  }, [playerReady, initialSeekSec, onConsumedSeek, isPlaying, program.youtubeId]);

  // Sync currentTime every 250ms
  useEffect(() => {
    const id = window.setInterval(() => {
      const p = playerRef.current;
      if (!p?.getCurrentTime) return;
      try {
        const t = p.getCurrentTime();
        if (typeof t === 'number' && !Number.isNaN(t)) {
          setCurrentTime(t);
        }
      } catch {
        // ignore
      }
    }, 250);
    return () => window.clearInterval(id);
  }, []);

  // Active subtitle index based on current video second
  const activeSubtitleIndex = useMemo(() => {
    if (!subtitles.length) return -1;
    let lo = 0;
    let hi = subtitles.length - 1;
    let ans = 0;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (subtitles[mid].startSec <= currentTime + 0.15) {
        ans = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    return ans;
  }, [subtitles, currentTime]);

  const activeLine = activeSubtitleIndex >= 0 ? subtitles[activeSubtitleIndex] : null;

  // Smooth auto-scroll inside transcript container
  useEffect(() => {
    if (!autoScroll || !isPlaying || searchQuery.trim() !== '') return;
    if (activeRowRef.current && transcriptContainerRef.current) {
      const container = transcriptContainerRef.current;
      const row = activeRowRef.current;
      const targetTop = row.offsetTop - container.offsetTop - container.clientHeight / 3;
      container.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
    }
  }, [activeSubtitleIndex, autoScroll, isPlaying, searchQuery]);

  const availableSegments = useMemo(() => {
    const set = new Set<string>();
    subtitles.forEach((s) => {
      if (s.segment) set.add(s.segment);
    });
    return ['Todos', ...Array.from(set)];
  }, [subtitles]);

  const filteredSubtitles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return subtitles.filter((line) => {
      if (activeSegment !== 'Todos' && line.segment !== activeSegment) return false;
      if (!q) return true;
      return (
        line.es.toLowerCase().includes(q) ||
        line.hy.toLowerCase().includes(q) ||
        line.timecode.includes(q) ||
        line.segment.toLowerCase().includes(q)
      );
    });
  }, [subtitles, activeSegment, searchQuery]);

  const togglePlayPause = () => {
    try {
      if (isPlaying) {
        playerRef.current?.pauseVideo?.();
      } else {
        playerRef.current?.playVideo?.();
      }
    } catch {
      // ignore
    }
  };

  const seekToTime = (sec: number) => {
    setCurrentTime(sec);
    try {
      if (isPlaying) {
        playerRef.current?.seekTo?.(sec, true);
      } else {
        playerRef.current?.cueVideoById?.({ videoId: program.youtubeId, startSeconds: sec });
      }
    } catch {
      // ignore
    }
  };

  const handleSpeedChange = (rate: number) => {
    setPlaybackRate(rate);
    try {
      playerRef.current?.setPlaybackRate?.(rate);
    } catch {
      // ignore
    }
  };

  const handleStagePhraseClick = () => {
    const next = !stageTranslationOpen;
    setStageTranslationOpen(next);
    if (next) {
      onTranslationOpened();
    }
  };

  const handleLinePhraseClick = (lineId: string) => {
    const next = !openLineIds[lineId];
    setOpenLineIds((prev) => ({ ...prev, [lineId]: next }));
    if (next) {
      onTranslationOpened();
    }
  };

  const favoriteIds = useMemo(() => new Set(favorites.map((f) => f.id)), [favorites]);

  const jumpSubtitle = (delta: number) => {
    const nextIdx = Math.max(0, Math.min(subtitles.length - 1, activeSubtitleIndex + delta));
    const target = subtitles[nextIdx];
    if (target) {
      seekToTime(target.startSec);
    }
  };

  return (
    <div className="space-y-6">
      {/* Featured Broadcast Banner (Programa 3) */}
      <div className="studio-hero-stage p-5 sm:p-6 rounded-3xl flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-3 text-sm font-mono">
            <span className="text-sky-300">{program.dateLabel}</span>
            <span className="text-amber-300 font-bold">{program.jackpot}</span>
            <span className="inline-flex items-center gap-1 text-amber-200 font-semibold">
              <Sparkles className="w-4 h-4" /> Programa completo HD
            </span>
          </div>
          <h2 className="font-display font-extrabold text-white text-2xl sm:text-3xl leading-snug">
            {program.title}
          </h2>
          <p className="text-base text-slate-200">{program.subtitle}</p>
        </div>
        <div className="text-sm font-mono text-sky-200 tabular-nums shrink-0 px-4 py-2.5 rounded-2xl bg-[#04102b]/75 border border-sky-300/20">
          {subtitles.length.toLocaleString('es-ES')} líneas sincronizadas
        </div>
      </div>

      {/* Main Studio Theater + Interactive Transcript */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left Column: Video + Synchronized Live Subtitle Stage + Controls */}
        <div className="xl:col-span-7 space-y-5">
          <div className="studio-card rounded-3xl overflow-hidden shadow-2xl shadow-black/50">
            {/* 16:9 YouTube IFrame Container */}
            <div className="relative aspect-video w-full bg-black">
              <div ref={playerMountRef} className="w-full h-full" />
            </div>

            {/* Live Synchronized Subtitle Stage */}
            <div className="p-5 sm:p-6 bg-gradient-to-b from-[#081d4c]/95 to-[#051332] border-t border-sky-400/20">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5 text-sm text-sky-300">
                <div className="flex items-center gap-2 font-mono tabular-nums">
                  <Clock className="w-4 h-4 text-amber-400" />
                  <span className="font-semibold">{formatTimeSec(currentTime)}</span>
                  {activeLine && (
                    <>
                      <span className="text-sky-500">·</span>
                      <span className="text-slate-200 font-sans">{activeLine.segment}</span>
                      <span className="text-sky-500">·</span>
                      <span className="text-slate-400">
                        Línea {activeLine.index} / {subtitles.length}
                      </span>
                    </>
                  )}
                </div>
                <span className="text-sky-200/85">
                  Haz clic en la frase para ver el armenio sin pausar
                </span>
              </div>

              {activeLine ? (
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={handleStagePhraseClick}
                      className={`flex-1 text-left font-medium text-white leading-snug rounded-2xl p-4 sm:p-5 bg-[#0c2966]/90 hover:bg-[#133a8a] border border-sky-300/30 hover:border-amber-300/65 transition-all cursor-pointer ${SUBTITLE_SIZE_CLASSES[subtitleSize]}`}
                    >
                      <span>{activeLine.es}</span>
                      {activeLine.unclear && (
                        <span className="ml-2 text-sm font-mono text-amber-300">[ininteligible]</span>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => speakSpanish(activeLine.es, Math.min(1, playbackRate))}
                      title="Escuchar pronunciación lenta"
                      className="p-3.5 rounded-2xl bg-sky-500/15 hover:bg-sky-500/30 text-sky-200 border border-sky-400/25 cursor-pointer transition-colors"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>

                  {stageTranslationOpen && (
                    <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-indigo-950/95 via-[#181c54]/95 to-amber-950/40 border border-amber-300/45 text-amber-100 font-armenian text-lg sm:text-xl leading-relaxed animate-reveal">
                      {activeLine.hy}
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-5 rounded-2xl bg-[#0b2358]/60 text-slate-200 text-base">
                  Pulsa reproducir o haz clic en cualquier código de tiempo para empezar.
                </div>
              )}

              {/* Playback Controls Bar */}
              <div className="mt-5 pt-4 border-t border-sky-400/15 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => jumpSubtitle(-1)}
                    className="p-2.5 rounded-xl bg-white/8 hover:bg-white/15 text-slate-200 border border-white/15 cursor-pointer transition-colors"
                    title="Frase anterior"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={togglePlayPause}
                    className="studio-gold-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-display font-extrabold text-base cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                    <span>{isPlaying ? 'Pausar' : 'Reproducir'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => activeLine && seekToTime(activeLine.startSec)}
                    className="p-2.5 rounded-xl bg-white/8 hover:bg-white/15 text-slate-200 border border-white/15 cursor-pointer transition-colors"
                    title="Repetir frase actual"
                  >
                    <RotateCcw className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => jumpSubtitle(1)}
                    className="p-2.5 rounded-xl bg-white/8 hover:bg-white/15 text-slate-200 border border-white/15 cursor-pointer transition-colors"
                    title="Frase siguiente"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Speed & Subtitle Size */}
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <div className="flex items-center gap-1 bg-[#04102b] p-1 rounded-xl border border-sky-400/20">
                    <span className="px-2 text-slate-400">Velocidad</span>
                    {SPEEDS.map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => handleSpeedChange(r)}
                        className={`px-2.5 py-1 rounded-lg font-mono cursor-pointer transition-colors ${
                          playbackRate === r
                            ? 'bg-amber-400 text-slate-950 font-bold'
                            : 'text-slate-200 hover:bg-white/10'
                        }`}
                      >
                        {r}x
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 bg-[#04102b] p-1 rounded-xl border border-sky-400/20">
                    <span className="px-2 text-slate-400">Texto</span>
                    {(['sm', 'md', 'lg', 'xl'] as const).map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => onChangeSubtitleSize(sz)}
                        className={`px-2.5 py-1 rounded-lg uppercase font-semibold cursor-pointer transition-colors ${
                          subtitleSize === sz
                            ? 'bg-sky-400 text-slate-950'
                            : 'text-slate-200 hover:bg-white/10'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Program Details Card (with Click-to-Translate) */}
          <div className="studio-card p-6 rounded-3xl space-y-3.5">
            <ClickTranslate
              es={program.title}
              hy={program.hyTitle}
              onOpen={onTranslationOpened}
              className="font-display font-bold text-xl sm:text-2xl text-white"
            />
            <ClickTranslate
              es={program.esDescription}
              hy={program.hyDescription}
              onOpen={onTranslationOpened}
              className="text-base text-slate-200 leading-relaxed"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-sky-400/15 text-sm text-slate-200">
              <div>
                <span className="text-sky-300 font-semibold block mb-0.5">Concursantes</span>
                <span>{program.contestants}</span>
              </div>
              <div>
                <span className="text-sky-300 font-semibold block mb-0.5">Invitados</span>
                <span>{program.guests}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Full Interactive Transcript */}
        <div className="xl:col-span-5 studio-card rounded-3xl flex flex-col overflow-hidden shadow-2xl">
          <div className="p-5 border-b border-sky-400/20 space-y-3.5 bg-[#051332]/90">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="font-display font-bold text-white text-xl">
                  Transcripción completa
                </h2>
                <p className="text-sm text-slate-300 tabular-nums mt-0.5">
                  {filteredSubtitles.length.toLocaleString('es-ES')} de {subtitles.length.toLocaleString('es-ES')} réplicas · Clic en hora para saltar
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAutoScroll((v) => !v)}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold border cursor-pointer transition-colors ${
                  autoScroll
                    ? 'bg-sky-500/20 border-sky-400/50 text-sky-200'
                    : 'bg-white/5 border-white/15 text-slate-300'
                }`}
              >
                {autoScroll ? 'Seguimiento activo' : 'Seguimiento libre'}
              </button>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-sky-300 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar frase en español, armenio o minuto (ej. 35:10)..."
                className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#0a2154] border border-sky-400/25 text-base text-white placeholder:text-slate-400 focus:outline-none focus:border-amber-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Segment Filter Bar */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {availableSegments.map((seg) => (
                <button
                  key={seg}
                  type="button"
                  onClick={() => setActiveSegment(seg)}
                  className={`shrink-0 px-3 py-1.5 rounded-xl text-sm font-medium cursor-pointer transition-colors ${
                    activeSegment === seg
                      ? 'bg-amber-400 text-slate-950 font-bold'
                      : 'bg-white/8 text-slate-200 hover:bg-white/15'
                  }`}
                >
                  {seg}
                </button>
              ))}
            </div>
          </div>

          {/* Scrollable Transcript List */}
          <div
            ref={transcriptContainerRef}
            className="h-[560px] xl:h-[700px] overflow-y-auto divide-y divide-sky-400/10"
          >
            {filteredSubtitles.length === 0 ? (
              <div className="p-8 text-center text-slate-400 text-base">
                No se encontraron frases con ese filtro.
              </div>
            ) : (
              filteredSubtitles.map((line) => {
                const isActive = activeLine?.id === line.id;
                const isOpen = !!openLineIds[line.id];
                const isFav = favoriteIds.has(line.id);
                return (
                  <div
                    key={line.id}
                    ref={isActive ? activeRowRef : undefined}
                    className={`p-4 transition-colors [content-visibility:auto] ${
                      isActive
                        ? 'bg-gradient-to-r from-sky-500/20 via-indigo-600/20 to-transparent'
                        : 'hover:bg-white/[0.035]'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {/* Timecode seek button */}
                      <button
                        type="button"
                        onClick={() => seekToTime(line.startSec)}
                        title="Ir a este segundo del vídeo"
                        className={`shrink-0 mt-0.5 px-2.5 py-1.5 rounded-lg font-mono text-sm tabular-nums cursor-pointer transition-colors ${
                          isActive
                            ? 'bg-amber-400 text-slate-950 font-bold'
                            : 'bg-sky-500/15 text-sky-300 hover:bg-sky-400 hover:text-slate-950'
                        }`}
                      >
                        {line.timecode}
                      </button>

                      {/* Clickable Spanish line -> pauses video & shows Armenian directly underneath */}
                      <div className="flex-1 min-w-0">
                        <button
                          type="button"
                          onClick={() => handleLinePhraseClick(line.id)}
                          className="w-full text-left text-base sm:text-lg text-slate-100 hover:text-sky-200 leading-relaxed cursor-pointer transition-colors"
                        >
                          <span>{line.es}</span>
                          {line.unclear && (
                            <span className="ml-2 text-xs font-mono text-amber-300">
                              [ininteligible]
                            </span>
                          )}
                        </button>

                        {isOpen && (
                          <div className="mt-2.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#051332] to-amber-950/35 border border-amber-400/40 text-amber-100 font-armenian text-base leading-relaxed animate-reveal">
                            {line.hy}
                          </div>
                        )}
                      </div>

                      {/* Bookmark button */}
                      <button
                        type="button"
                        onClick={() =>
                          onToggleFavorite({
                            id: line.id,
                            type: 'subtitle',
                            es: line.es,
                            hy: line.hy,
                            meta: `${program.title.split('—')[0].trim()} · ${line.timecode}`,
                            programId,
                            startSec: line.startSec,
                          })
                        }
                        title={isFav ? 'Quitar de favoritos' : 'Guardar en favoritos'}
                        className={`shrink-0 p-2 rounded-lg cursor-pointer transition-colors ${
                          isFav
                            ? 'text-amber-400 hover:bg-amber-400/15'
                            : 'text-slate-500 hover:text-sky-300 hover:bg-white/10'
                        }`}
                      >
                        {isFav ? <BookmarkCheck className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
