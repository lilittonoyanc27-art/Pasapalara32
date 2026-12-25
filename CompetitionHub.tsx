import React, { useMemo, useState } from 'react';
import {
  Award,
  Check,
  Flame,
  History,
  Medal,
  RotateCcw,
  Settings,
  Trophy,
  User,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ACHIEVEMENTS } from './storage';
import { ClickTranslate } from './ClickTranslate';
import type { UserProgress } from './types';

interface CompetitionHubProps {
  progress: UserProgress;
  onUpdatePlayerName: (name: string) => void;
  onUpdateSettings: (patch: Partial<UserProgress['settings']>) => void;
  onResetProgress: () => void;
  onTranslationOpened: () => void;
}

export const CompetitionHub: React.FC<CompetitionHubProps> = ({
  progress,
  onUpdatePlayerName,
  onUpdateSettings,
  onResetProgress,
  onTranslationOpened,
}) => {
  const [nameInput, setNameInput] = useState(progress.playerName);
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  // Personal best score per game
  const bestByGame = useMemo(() => {
    const map = new Map<string, { title: string; bestScore: number; bestCorrect: number; plays: number }>();
    progress.records.forEach((r) => {
      const prev = map.get(r.gameTitle);
      if (!prev) {
        map.set(r.gameTitle, { title: r.gameTitle, bestScore: r.score, bestCorrect: r.correct, plays: 1 });
      } else {
        map.set(r.gameTitle, {
          title: r.gameTitle,
          bestScore: Math.max(prev.bestScore, r.score),
          bestCorrect: Math.max(prev.bestCorrect, r.correct),
          plays: prev.plays + 1,
        });
      }
    });
    return Array.from(map.values()).sort((a, b) => b.bestScore - a.bestScore);
  }, [progress.records]);

  // Local multi-player leaderboard aggregated from saved records
  const leaderboard = useMemo(() => {
    const map = new Map<string, { name: string; totalPoints: number; wins: number; games: number; bestStreak: number }>();
    progress.records.forEach((r) => {
      const prev = map.get(r.playerName) || { name: r.playerName, totalPoints: 0, wins: 0, games: 0, bestStreak: 0 };
      map.set(r.playerName, {
        name: r.playerName,
        totalPoints: prev.totalPoints + r.score,
        wins: prev.wins + (r.won ? 1 : 0),
        games: prev.games + 1,
        bestStreak: Math.max(prev.bestStreak, r.streak),
      });
    });
    if (map.size === 0) {
      map.set(progress.playerName, {
        name: progress.playerName,
        totalPoints: progress.totalPoints,
        wins: progress.cpuWins,
        games: progress.gamesPlayed,
        bestStreak: progress.bestStreak,
      });
    }
    return Array.from(map.values()).sort((a, b) => b.totalPoints - a.totalPoints);
  }, [progress]);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) return;
    onUpdatePlayerName(trimmed);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  return (
    <div className="space-y-6">
      {/* Player Profile & KPI Summary */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-[#0d2a68] via-[#091f4d] to-[#28165e] border border-sky-400/30 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono text-amber-300 uppercase tracking-wider">
              Competición, récords y progreso guardado localmente
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white mt-1 flex items-center gap-2.5">
              <Trophy className="w-7 h-7 text-amber-400" />
              <span>Sala de Récords y Logros</span>
            </h2>
          </div>

          <form onSubmit={handleSaveName} className="flex items-center gap-2">
            <div className="relative">
              <User className="w-4 h-4 text-sky-300 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Tu nombre"
                className="pl-9 pr-3 py-2 rounded-xl bg-[#051332] border border-sky-400/30 text-sm text-white focus:outline-none focus:border-amber-400"
              />
            </div>
            <button type="submit" className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm cursor-pointer">
              {savedNotice ? <Check className="w-4 h-4" /> : 'Guardar'}
            </button>
          </form>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { label: 'Puntos totales', value: progress.totalPoints.toLocaleString('es-ES'), accent: 'text-amber-300' },
            { label: 'Mejor racha', value: `x${progress.bestStreak}`, accent: 'text-sky-300' },
            { label: 'Aciertos', value: progress.totalCorrect.toLocaleString('es-ES'), accent: 'text-emerald-400' },
            { label: 'Roscos hechos', value: progress.roscosCompleted.toString(), accent: 'text-white' },
            { label: 'Victorias vs CPU', value: progress.cpuWins.toString(), accent: 'text-amber-300' },
            { label: 'Logros', value: `${progress.unlockedAchievements.length}/${ACHIEVEMENTS.length}`, accent: 'text-sky-300' },
          ].map((kpi) => (
            <div key={kpi.label} className="p-4 rounded-xl bg-[#051435]/85 border border-sky-400/20">
              <div className="text-[11px] text-slate-400">{kpi.label}</div>
              <div className={`font-display font-extrabold text-2xl tabular-nums mt-1 ${kpi.accent}`}>{kpi.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements Showcase */}
      <div className="p-6 rounded-2xl bg-[#081c48]/90 border border-sky-400/25 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-bold text-white text-xl flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" /> Logros desbloqueables
          </h3>
          <span className="font-mono text-xs text-sky-300">
            {progress.unlockedAchievements.length} de {ACHIEVEMENTS.length} conseguidos
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = progress.unlockedAchievements.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={`p-4 rounded-2xl border transition-all ${
                  unlocked
                    ? 'bg-gradient-to-br from-[#123682]/85 to-[#2b1a69]/85 border-amber-400/60'
                    : 'bg-[#051435]/70 border-sky-400/15 opacity-70'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className={`text-xs font-mono font-bold ${unlocked ? 'text-amber-300' : 'text-slate-400'}`}>
                    {ach.tier} · {unlocked ? 'Desbloqueado' : 'Pendiente'}
                  </span>
                  <Medal className={`w-4 h-4 ${unlocked ? 'text-amber-400' : 'text-slate-500'}`} />
                </div>
                <ClickTranslate es={ach.title} hy={ach.hyTitle} onOpen={onTranslationOpened} className="font-display font-bold text-white text-base" />
                <ClickTranslate es={ach.description} hy={ach.hyDescription} onOpen={onTranslationOpened} className="text-xs text-slate-300 mt-1" />
              </div>
            );
          })}
        </div>
      </div>

      {/* Leaderboard & Personal Best by Game */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Local Leaderboard */}
        <div className="p-6 rounded-2xl bg-[#081c48]/90 border border-sky-400/25 space-y-4">
          <h3 className="font-display font-bold text-white text-lg flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-400" /> Tabla de líderes local
          </h3>
          <div className="space-y-2">
            {leaderboard.map((row, idx) => (
              <div
                key={row.name}
                className="p-3.5 rounded-xl bg-[#051435] border border-sky-400/20 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-lg bg-amber-400/20 text-amber-300 font-mono font-bold text-sm flex items-center justify-center">
                    #{idx + 1}
                  </span>
                  <div>
                    <div className="font-bold text-white text-sm">{row.name}</div>
                    <div className="text-xs text-slate-400 tabular-nums">
                      {row.games} partidas · Racha x{row.bestStreak}
                    </div>
                  </div>
                </div>
                <div className="font-mono font-bold text-amber-300 tabular-nums">
                  {row.totalPoints.toLocaleString('es-ES')} pts
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Personal Records per Game */}
        <div className="p-6 rounded-2xl bg-[#081c48]/90 border border-sky-400/25 space-y-4">
          <h3 className="font-display font-bold text-white text-lg flex items-center gap-2">
            <Trophy className="w-5 h-5 text-sky-400" /> Récords personales por prueba
          </h3>
          {bestByGame.length === 0 ? (
            <div className="text-sm text-slate-400 py-4">
              Completa cualquier Rosco, juego intelectual o receta para registrar tus récords aquí.
            </div>
          ) : (
            <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
              {bestByGame.map((b) => (
                <div key={b.title} className="p-3 rounded-xl bg-[#051435] border border-sky-400/15 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-semibold text-white text-sm truncate">{b.title}</div>
                    <div className="text-xs text-slate-400 tabular-nums">
                      {b.plays} partida(s) · Máx. aciertos: {b.bestCorrect}
                    </div>
                  </div>
                  <span className="font-mono font-bold text-amber-300 text-sm shrink-0 tabular-nums">
                    {b.bestScore} pts
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Results History */}
      <div className="p-6 rounded-2xl bg-[#081c48]/90 border border-sky-400/25 space-y-4">
        <h3 className="font-display font-bold text-white text-lg flex items-center gap-2">
          <History className="w-5 h-5 text-sky-400" /> Historial de resultados recientes
        </h3>
        {progress.records.length === 0 ? (
          <div className="text-sm text-slate-400">Todavía no hay partidas registradas en el historial.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-xs text-sky-300 border-b border-sky-400/20">
                  <th className="py-2 pr-3">Prueba</th>
                  <th className="py-2 pr-3">Jugador</th>
                  <th className="py-2 pr-3">Modo</th>
                  <th className="py-2 pr-3">Aciertos / Fallos</th>
                  <th className="py-2 pr-3">Puntos</th>
                  <th className="py-2">Fecha</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sky-400/10 tabular-nums">
                {progress.records.slice(0, 20).map((r) => (
                  <tr key={r.id} className="text-slate-200">
                    <td className="py-2.5 pr-3 font-medium text-white">{r.gameTitle}</td>
                    <td className="py-2.5 pr-3">{r.playerName}</td>
                    <td className="py-2.5 pr-3 text-xs text-sky-300">
                      {r.mode === 'solo' ? '1 Jugador' : r.mode === 'two_players' ? `vs ${r.opponentName}` : r.opponentName || 'vs CPU'}
                    </td>
                    <td className="py-2.5 pr-3">
                      <span className="text-emerald-400 font-semibold">{r.correct}</span> /{' '}
                      <span className="text-rose-400">{r.wrong}</span>
                    </td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-amber-300">{r.score}</td>
                    <td className="py-2.5 text-xs text-slate-400">
                      {new Date(r.dateIso).toLocaleDateString('es-ES')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Settings & Safe In-App Reset */}
      <div className="p-6 rounded-2xl bg-[#081c48]/90 border border-sky-400/25 space-y-4">
        <h3 className="font-display font-bold text-white text-lg flex items-center gap-2">
          <Settings className="w-5 h-5 text-sky-400" /> Ajustes de la aplicación
        </h3>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onUpdateSettings({ soundEnabled: !progress.settings.soundEnabled })}
            className={`px-4 py-2.5 rounded-xl border text-sm font-semibold inline-flex items-center gap-2 cursor-pointer ${
              progress.settings.soundEnabled
                ? 'bg-sky-500/20 border-sky-400/50 text-white'
                : 'bg-white/5 border-white/15 text-slate-400'
            }`}
          >
            {progress.settings.soundEnabled ? <Volume2 className="w-4 h-4 text-sky-300" /> : <VolumeX className="w-4 h-4" />}
            <span>Efectos de sonido: {progress.settings.soundEnabled ? 'Activados' : 'Silenciados'}</span>
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="px-4 py-2.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/30 border border-rose-400/35 text-rose-200 text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> Reiniciar progreso local
            </button>
          ) : (
            <div className="flex items-center gap-2 p-2 rounded-xl bg-rose-950/75 border border-rose-400/50">
              <span className="text-xs text-rose-100 px-2">¿Borrar récords y logros?</span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="px-3 py-1.5 rounded-lg bg-rose-500 text-white text-xs font-bold cursor-pointer"
              >
                Sí, reiniciar
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1.5 rounded-lg bg-white/10 text-white text-xs cursor-pointer"
              >
                Cancelar
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
