import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bot,
  CheckCircle2,
  Clock,
  Crown,
  Eye,
  EyeOff,
  Flame,
  Infinity as InfinityIcon,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Search,
  SkipForward,
  Sparkles,
  Trophy,
  User,
  Users,
  Volume2,
  XCircle,
} from 'lucide-react';
import { ORIGINAL_ROSCOS } from './dataRoscoOriginal';
import { PROGRAMA3_ROSCOS } from './dataRoscoP3';
import { THEMATIC_ROSCOS_A } from './dataRoscoThemesA';
import { THEMATIC_ROSCOS_B } from './dataRoscoThemesB';
import { ClickTranslate } from './ClickTranslate';
import { createRecord, formatTimeSec, matchesSpanishAnswer, playTone, speakSpanish } from './storage';
import type { CompetitionMode, CpuDifficulty, GameRecord, RoscoItem, RoscoSet } from './types';

export const ALL_ROSCOS: RoscoSet[] = [
  ...PROGRAMA3_ROSCOS,
  ...ORIGINAL_ROSCOS,
  ...THEMATIC_ROSCOS_A,
  ...THEMATIC_ROSCOS_B,
];

type LetterState = 'pending' | 'passed' | 'correct' | 'wrong';

interface PlayerWheelState {
  name: string;
  isCpu: boolean;
  rosco: RoscoSet;
  statuses: LetterState[];
  userAnswers: string[];
  currentIndex: number;
  timeLeft: number;
  isUnlimited: boolean;
  elapsedSec: number;
  streak: number;
  bestStreak: number;
  finished: boolean;
}

const TIMER_OPTIONS: { sec: number; label: string; shortLabel: string }[] = [
  { sec: 180, label: '3 min', shortLabel: '3 min' },
  { sec: 300, label: '5 min', shortLabel: '5 min' },
  { sec: 600, label: '10 min', shortLabel: '10 min' },
  { sec: 0, label: 'Sin límite', shortLabel: '∞' },
];

interface RoscoGameProps {
  playerName: string;
  soundEnabled: boolean;
  defaultTimer: number;
  onSaveRecord: (
    record: GameRecord,
    extras?: { roscoCompleted?: boolean; roscoPerfect?: boolean; cpuWin?: boolean },
  ) => void;
  onTranslationOpened: () => void;
}

const CPU_ACCURACY: Record<CpuDifficulty, number> = {
  facil: 0.56,
  medio: 0.76,
  dificil: 0.91,
};

function findNextPlayableIndex(statuses: LetterState[], fromIndex: number): number {
  const n = statuses.length;
  for (let offset = 1; offset <= n; offset++) {
    const idx = (fromIndex + offset) % n;
    if (statuses[idx] === 'pending' || statuses[idx] === 'passed') {
      return idx;
    }
  }
  return -1;
}

function createWheel(name: string, isCpu: boolean, rosco: RoscoSet, timer: number): PlayerWheelState {
  const isUnlimited = timer <= 0;
  return {
    name,
    isCpu,
    rosco,
    statuses: rosco.items.map(() => 'pending'),
    userAnswers: rosco.items.map(() => ''),
    currentIndex: 0,
    timeLeft: isUnlimited ? 0 : timer,
    isUnlimited,
    elapsedSec: 0,
    streak: 0,
    bestStreak: 0,
    finished: false,
  };
}

function pickCompanionRosco(primary: RoscoSet): RoscoSet {
  const sameTopic = ALL_ROSCOS.filter((r) => r.id !== primary.id && r.topic && r.topic === primary.topic);
  if (sameTopic.length > 0) return sameTopic[Math.floor(Math.random() * sameTopic.length)];
  const sameLevel = ALL_ROSCOS.filter((r) => r.id !== primary.id && r.level === primary.level);
  if (sameLevel.length > 0) return sameLevel[Math.floor(Math.random() * sameLevel.length)];
  return ALL_ROSCOS.find((r) => r.id !== primary.id) || primary;
}

export const RoscoGame: React.FC<RoscoGameProps> = ({
  playerName,
  soundEnabled,
  defaultTimer,
  onSaveRecord,
  onTranslationOpened,
}) => {
  // Catalog Filters
  const [selectedTopic, setSelectedTopic] = useState<string>('Todos');
  const [selectedLevel, setSelectedLevel] = useState<string>('Todos');
  const [searchText, setSearchText] = useState('');
  const [selectedRoscoId, setSelectedRoscoId] = useState<string>(ALL_ROSCOS[0].id);

  // Match setup
  const [mode, setMode] = useState<CompetitionMode>('solo');
  const [cpuDifficulty, setCpuDifficulty] = useState<CpuDifficulty>('medio');
  const [p1Name, setP1Name] = useState(playerName || 'Jugador 1');
  const [p2Name, setP2Name] = useState('Jugador 2');
  const [timerSec, setTimerSec] = useState(() => {
    if (defaultTimer === 0 || defaultTimer === 180 || defaultTimer === 300 || defaultTimer === 600) {
      return defaultTimer;
    }
    return 180;
  });

  // Active Match State
  const [phase, setPhase] = useState<'lobby' | 'playing' | 'summary'>('lobby');
  const [players, setPlayers] = useState<PlayerWheelState[]>([]);
  const [activePlayerIdx, setActivePlayerIdx] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [feedback, setFeedback] = useState<{
    kind: 'ok' | 'err' | 'pass' | 'cpu';
    titleEs: string;
    titleHy: string;
    detailEs: string;
    detailHy: string;
  } | null>(null);
  const [cpuThinking, setCpuThinking] = useState(false);
  const [revealedAnswer, setRevealedAnswer] = useState(false);
  const [timerPaused, setTimerPaused] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const savedSummaryRef = useRef(false);

  useEffect(() => {
    if (playerName) setP1Name(playerName);
  }, [playerName]);

  const topicsList = useMemo(() => {
    const map = new Map<string, number>();
    ALL_ROSCOS.forEach((r) => {
      const t = r.topic || (r.level === 'Original' ? 'Programas oficiales' : 'Entrenamiento general');
      map.set(t, (map.get(t) || 0) + 1);
    });
    return ['Todos', ...Array.from(map.keys())];
  }, []);

  const filteredRoscos = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return ALL_ROSCOS.filter((r) => {
      const topicName = r.topic || (r.level === 'Original' ? 'Programas oficiales' : 'Entrenamiento general');
      if (selectedTopic !== 'Todos' && topicName !== selectedTopic) return false;
      if (selectedLevel !== 'Todos' && r.level !== selectedLevel) return false;
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        topicName.toLowerCase().includes(q)
      );
    });
  }, [selectedTopic, selectedLevel, searchText]);

  const selectedRosco = useMemo(
    () => ALL_ROSCOS.find((r) => r.id === selectedRoscoId) || ALL_ROSCOS[0],
    [selectedRoscoId],
  );

  const startMatch = (customRosco?: RoscoSet) => {
    const chosen = customRosco || selectedRosco;
    const p1 = createWheel(p1Name.trim() || 'Jugador 1', false, chosen, timerSec);
    const list: PlayerWheelState[] = [p1];
    if (mode === 'two_players') {
      list.push(createWheel(p2Name.trim() || 'Jugador 2', false, pickCompanionRosco(chosen), timerSec));
    } else if (mode === 'vs_cpu') {
      const cpuLabel =
        cpuDifficulty === 'facil'
          ? 'Ordenador (Fácil)'
          : cpuDifficulty === 'medio'
            ? 'Ordenador (Medio)'
            : 'Ordenador (Difícil)';
      list.push(createWheel(cpuLabel, true, pickCompanionRosco(chosen), timerSec));
    }
    savedSummaryRef.current = false;
    setPlayers(list);
    setActivePlayerIdx(0);
    setInputValue('');
    setFeedback(null);
    setCpuThinking(false);
    setRevealedAnswer(false);
    setTimerPaused(false);
    setPhase('playing');
    window.setTimeout(() => inputRef.current?.focus(), 60);
  };

  // Switch timer duration or Unlimited right inside an active match
  const handleChangeLiveTimer = (sec: number) => {
    setTimerSec(sec);
    const unlimited = sec <= 0;
    setPlayers((prev) =>
      prev.map((p, idx) =>
        idx === activePlayerIdx
          ? {
              ...p,
              isUnlimited: unlimited,
              timeLeft: unlimited ? 0 : sec,
            }
          : p,
      ),
    );
    setTimerPaused(false);
  };

  const handleAddSeconds = (extraSec: number) => {
    setPlayers((prev) =>
      prev.map((p, idx) =>
        idx === activePlayerIdx
          ? {
              ...p,
              isUnlimited: false,
              timeLeft: p.timeLeft + extraSec,
            }
          : p,
      ),
    );
  };

  // Active countdown / elapsed timer
  useEffect(() => {
    if (phase !== 'playing' || timerPaused) return;
    const interval = window.setInterval(() => {
      setPlayers((prev) => {
        if (!prev.length) return prev;
        const curr = prev[activePlayerIdx];
        if (!curr || curr.finished) return prev;

        const updated = [...prev];
        if (curr.isUnlimited) {
          updated[activePlayerIdx] = {
            ...curr,
            elapsedSec: curr.elapsedSec + 1,
          };
          return updated;
        }

        const nextTime = Math.max(0, curr.timeLeft - 1);
        updated[activePlayerIdx] = {
          ...curr,
          timeLeft: nextTime,
          elapsedSec: curr.elapsedSec + 1,
          finished: nextTime === 0 ? true : curr.finished,
        };
        if (nextTime <= 10 && nextTime > 0) {
          playTone('tick', soundEnabled);
        }
        return updated;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [phase, activePlayerIdx, soundEnabled, timerPaused]);

  // Check if active player finished or whole match finished
  useEffect(() => {
    if (phase !== 'playing' || !players.length) return;
    const allFinished = players.every((p) => p.finished);
    if (allFinished) {
      setPhase('summary');
      return;
    }
    const curr = players[activePlayerIdx];
    if (curr?.finished) {
      const otherIdx = players.findIndex((p) => !p.finished);
      if (otherIdx !== -1) {
        setActivePlayerIdx(otherIdx);
      }
    }
  }, [players, activePlayerIdx, phase]);

  // Save record once when reaching summary
  useEffect(() => {
    if (phase !== 'summary' || !players.length || savedSummaryRef.current) return;
    savedSummaryRef.current = true;
    const p1 = players[0];
    const p2 = players[1];
    const p1Correct = p1.statuses.filter((s) => s === 'correct').length;
    const p1Wrong = p1.statuses.filter((s) => s === 'wrong').length;
    const p2Correct = p2 ? p2.statuses.filter((s) => s === 'correct').length : 0;
    const p2Wrong = p2 ? p2.statuses.filter((s) => s === 'wrong').length : 0;

    const p1Score = p1Correct * 100 + (p1.isUnlimited ? 0 : p1.timeLeft * 2) - p1Wrong * 15;
    const p2Score = p2 ? p2Correct * 100 + (p2.isUnlimited ? 0 : p2.timeLeft * 2) - p2Wrong * 15 : undefined;
    const won = p2
      ? p1Correct > p2Correct || (p1Correct === p2Correct && p1Wrong < p2Wrong)
      : p1Correct >= 18;

    playTone(won ? 'win' : 'ok', soundEnabled);

    const rec = createRecord({
      playerName: p1.name,
      gameId: `rosco-${p1.rosco.id}`,
      gameTitle: `El Rosco · ${p1.rosco.title}`,
      mode,
      opponentName: p2?.name,
      score: Math.max(0, p1Score),
      opponentScore: p2Score !== undefined ? Math.max(0, p2Score) : undefined,
      correct: p1Correct,
      wrong: p1Wrong,
      streak: p1.bestStreak,
      durationSec: Math.max(1, p1.elapsedSec),
      level: p1.rosco.level,
      won,
    });

    onSaveRecord(rec, {
      roscoCompleted: true,
      roscoPerfect: p1Correct === p1.rosco.items.length && p1Wrong === 0,
      cpuWin: mode === 'vs_cpu' && won,
    });
  }, [phase, players, mode, timerSec, onSaveRecord, soundEnabled]);

  const applyTurnAction = (action: 'submit' | 'pass', answerText = '') => {
    const curr = players[activePlayerIdx];
    if (!curr || curr.finished) return;
    const item = curr.rosco.items[curr.currentIndex];
    if (!item) return;

    const nextStatuses = [...curr.statuses];
    const nextAnswers = [...curr.userAnswers];
    let nextStreak = curr.streak;
    let nextBest = curr.bestStreak;
    let switchTurn = false;

    if (action === 'pass') {
      nextStatuses[curr.currentIndex] = 'passed';
      playTone('pass', soundEnabled);
      switchTurn = players.length > 1;
      setFeedback({
        kind: 'pass',
        titleEs: `${curr.name}: ¡Pasapalabra en la letra ${item.letter}!`,
        titleHy: `${curr.name}. «Պասապալաբրա» ${item.letter} տառի վրա։ Կվերադառնանք ավելի ուշ։`,
        detailEs: 'Esta letra queda guardada en amarillo para la siguiente vuelta.',
        detailHy: 'Այս տառը պահվում է դեղինով՝ հաջորդ շրջանում վերադառնալու համար։',
      });
    } else {
      const isCorrect = matchesSpanishAnswer(answerText, item.answer, item.acceptedAnswers || []);
      nextAnswers[curr.currentIndex] = answerText;
      if (isCorrect) {
        nextStatuses[curr.currentIndex] = 'correct';
        nextStreak += 1;
        nextBest = Math.max(nextBest, nextStreak);
        playTone('ok', soundEnabled);
        setFeedback({
          kind: 'ok',
          titleEs: `¡Correcto! ${item.answer}`,
          titleHy: `Ճիշտ է։ ${item.hyAnswer}`,
          detailEs: item.example || item.definition,
          detailHy: item.hyExample || item.hyDefinition,
        });
      } else {
        // Wrong answer: reveal correct word and CONTINUE playing!
        nextStatuses[curr.currentIndex] = 'wrong';
        nextStreak = 0;
        playTone('err', soundEnabled);
        switchTurn = players.length > 1;
        setFeedback({
          kind: 'err',
          titleEs: `Respuesta correcta (${item.letter}): ${item.answer}`,
          titleHy: `Ճիշտ պատասխանը (${item.letter}). ${item.hyAnswer}`,
          detailEs: `Tu respuesta: «${answerText || 'vacía'}». La partida continúa con la siguiente letra.`,
          detailHy: `Քո պատասխանը՝ «${answerText || 'դատարկ'}»։ Խաղը շարունակվում է հաջորդ տառով։`,
        });
      }
    }

    const nextIdx = findNextPlayableIndex(nextStatuses, curr.currentIndex);
    const isDone = nextIdx === -1;

    setPlayers((prev) => {
      const updated = [...prev];
      const latestCurr = updated[activePlayerIdx];
      if (!latestCurr) return prev;
      updated[activePlayerIdx] = {
        ...latestCurr,
        statuses: nextStatuses,
        userAnswers: nextAnswers,
        currentIndex: isDone ? latestCurr.currentIndex : nextIdx,
        streak: nextStreak,
        bestStreak: nextBest,
        finished: isDone,
      };
      return updated;
    });

    if ((switchTurn || isDone) && players.length > 1) {
      const other = activePlayerIdx === 0 ? 1 : 0;
      if (!players[other]?.finished) {
        setActivePlayerIdx(other);
      }
    }

    setInputValue('');
    setRevealedAnswer(false);
    window.setTimeout(() => inputRef.current?.focus(), 40);
  };

  // CPU automated turn
  useEffect(() => {
    if (phase !== 'playing' || !players.length) return;
    const curr = players[activePlayerIdx];
    if (!curr || !curr.isCpu || curr.finished) {
      setCpuThinking(false);
      return;
    }

    setCpuThinking(true);
    const delay = cpuDifficulty === 'dificil' ? 1100 : cpuDifficulty === 'medio' ? 1450 : 1750;
    const t = window.setTimeout(() => {
      const item = curr.rosco.items[curr.currentIndex];
      if (!item) return;
      const roll = Math.random();
      const acc = CPU_ACCURACY[cpuDifficulty];
      if (roll < acc) {
        applyTurnAction('submit', item.answer);
      } else if (roll < acc + 0.22 && curr.statuses[curr.currentIndex] === 'pending') {
        applyTurnAction('pass');
      } else {
        applyTurnAction('submit', 'otra palabra');
      }
    }, delay);
    return () => window.clearTimeout(t);
  }, [phase, activePlayerIdx, players, cpuDifficulty]);

  const activePlayer = players[activePlayerIdx];
  const currentItem: RoscoItem | undefined = activePlayer?.rosco.items[activePlayer.currentIndex];

  useEffect(() => {
    setRevealedAnswer(false);
  }, [activePlayerIdx, activePlayer?.currentIndex, phase]);

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePlayer || activePlayer.isCpu || !inputValue.trim()) return;
    applyTurnAction('submit', inputValue.trim());
  };

  const renderCircularWheel = (wheel: PlayerWheelState, compact = false) => {
    const items = wheel.rosco.items;
    const correctCount = wheel.statuses.filter((s) => s === 'correct').length;
    const wrongCount = wheel.statuses.filter((s) => s === 'wrong').length;
    const remainingCount = wheel.statuses.filter((s) => s === 'pending' || s === 'passed').length;

    return (
      <div
        className={`relative mx-auto select-none w-full aspect-square ${
          compact ? 'max-w-[240px]' : 'max-w-[385px]'
        }`}
      >
        {/* Refined studio halo rings */}
        <div
          className="absolute inset-4 rounded-full border border-sky-200/25 bg-[radial-gradient(circle_at_center,rgba(125,211,252,0.2),rgba(8,52,110,0.72)_60%,transparent_76%)] shadow-[inset_0_0_50px_rgba(251,191,36,0.1)]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-10 rounded-full border border-amber-300/20"
          aria-hidden="true"
        />

        {/* Center telemetry */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-10">
          {wheel.isUnlimited ? (
            <div className="flex flex-col items-center">
              <div className={`font-mono font-extrabold text-amber-300 leading-none ${compact ? 'text-3xl' : 'text-5xl'}`}>
                ∞
              </div>
              {!compact && (
                <div className="text-xs font-mono uppercase tracking-wider text-sky-200 mt-1">
                  {timerPaused ? 'En pausa' : `Sin límite · ${formatTimeSec(wheel.elapsedSec)}`}
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div
                className={`font-mono font-extrabold tabular-nums tracking-tight leading-none ${
                  compact ? 'text-2xl' : 'text-4xl sm:text-5xl'
                } ${!wheel.isUnlimited && wheel.timeLeft <= 15 ? 'text-rose-300' : 'text-amber-300'}`}
              >
                {formatTimeSec(wheel.timeLeft)}
              </div>
              {!compact && timerPaused && (
                <div className="text-xs font-mono uppercase tracking-wider text-amber-200 mt-1">
                  Tiempo en pausa
                </div>
              )}
            </div>
          )}
          <div className={`font-display font-bold text-white truncate max-w-full ${compact ? 'text-sm mt-0.5' : 'text-lg mt-1.5'}`}>
            {wheel.name}
          </div>
          <div className={`flex items-center gap-3 tabular-nums font-semibold ${compact ? 'text-xs mt-1' : 'text-base mt-1.5'}`}>
            <span className="text-emerald-300">{correctCount} ✓</span>
            <span className="text-rose-300">{wrongCount} ✗</span>
            <span className="text-sky-200">{remainingCount} ○</span>
          </div>
        </div>

        {/* 27 Letter Nodes positioned around circle using fluid percentages */}
        {items.map((item, idx) => {
          const angle = (idx / items.length) * Math.PI * 2 - Math.PI / 2;
          const xPct = 50 + 42.5 * Math.cos(angle);
          const yPct = 50 + 42.5 * Math.sin(angle);
          const status = wheel.statuses[idx];
          const isCurrent = !wheel.finished && wheel.currentIndex === idx;

          let bg = 'bg-gradient-to-b from-sky-400 via-blue-600 to-blue-800 text-white border-sky-200/70 shadow-md shadow-sky-950/50';
          if (status === 'correct') {
            bg = 'bg-gradient-to-b from-emerald-300 via-emerald-500 to-emerald-700 text-slate-950 border-emerald-200 shadow-md shadow-emerald-900/45';
          } else if (status === 'wrong') {
            bg = 'bg-gradient-to-b from-rose-400 via-rose-600 to-red-800 text-white border-rose-200 shadow-md shadow-rose-950/50';
          } else if (status === 'passed') {
            bg = 'bg-gradient-to-b from-amber-300 via-amber-500 to-amber-600 text-slate-950 border-amber-100 shadow-md shadow-amber-900/45';
          }

          return (
            <div
              key={`${wheel.name}-${item.id}`}
              style={{
                left: `${xPct}%`,
                top: `${yPct}%`,
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border flex items-center justify-center font-display font-extrabold transition-transform duration-200 ${
                compact ? 'w-6 h-6 text-[11px]' : 'w-8 h-8 sm:w-9 sm:h-9 text-xs sm:text-sm'
              } ${bg} ${isCurrent ? 'scale-125 z-20 rosco-active-node' : 'z-10'}`}
            >
              {item.letter}
            </div>
          );
        })}
      </div>
    );
  };

  if (phase === 'playing' && activePlayer && currentItem) {
    const rival = players.length > 1 ? players[activePlayerIdx === 0 ? 1 : 0] : null;
    return (
      <div className="space-y-6">
        {/* Top Match Bar */}
        <div className="studio-card flex flex-wrap items-center justify-between gap-4 p-5 rounded-2xl">
          <div>
            <div className="text-sm text-sky-300 font-semibold">
              {activePlayer.rosco.topic || 'El Rosco'} · Nivel {activePlayer.rosco.level}
            </div>
            <ClickTranslate
              es={activePlayer.rosco.title}
              hy={activePlayer.rosco.hyTitle}
              onOpen={onTranslationOpened}
              className="font-display font-bold text-white text-xl sm:text-2xl"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {players.map((p, idx) => (
              <div
                key={p.name}
                className={`px-4 py-2.5 rounded-xl border text-sm tabular-nums transition-all ${
                  idx === activePlayerIdx
                    ? 'bg-indigo-600/35 border-amber-400/80 text-white shadow-md shadow-amber-500/10'
                    : 'bg-white/5 border-white/10 text-slate-300'
                }`}
              >
                <div className="font-semibold flex items-center gap-1.5">
                  {p.isCpu ? <Bot className="w-4 h-4 text-sky-300" /> : <User className="w-4 h-4 text-amber-300" />}
                  <span>{p.name}</span>
                </div>
                <div className="mt-0.5 text-sky-200">
                  {p.statuses.filter((s) => s === 'correct').length} aciertos ·{' '}
                  {p.isUnlimited ? '∞' : formatTimeSec(p.timeLeft)}
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={() => setPhase('summary')}
              className="px-4 py-2.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/35 text-rose-100 border border-rose-400/35 text-sm font-semibold cursor-pointer transition-colors"
            >
              Finalizar
            </button>
          </div>
        </div>

        {/* Play Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Circular Wheel + Live Timer Controls */}
          <div className="lg:col-span-5 studio-card flex flex-col items-center justify-center p-4 sm:p-6 rounded-3xl space-y-4">
            {renderCircularWheel(activePlayer, false)}

            {/* In-Game Timer Control Bar (Pause/Resume, +60s, and 3/5/10/∞ selector) */}
            {!activePlayer.isCpu && (
              <div className="w-full pt-3 border-t border-sky-200/20 space-y-2.5">
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setTimerPaused((v) => !v)}
                    className={`px-3.5 py-2 rounded-xl border text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                      timerPaused
                        ? 'bg-amber-400 text-slate-950 border-amber-200 font-bold'
                        : 'bg-white/10 hover:bg-white/20 text-white border-sky-200/30'
                    }`}
                  >
                    {timerPaused ? <Play className="w-4 h-4 fill-current" /> : <Pause className="w-4 h-4" />}
                    <span>{timerPaused ? 'Reanudar' : 'Pausar reloj'}</span>
                  </button>

                  {!activePlayer.isUnlimited && (
                    <button
                      type="button"
                      onClick={() => handleAddSeconds(60)}
                      className="px-3.5 py-2 rounded-xl bg-sky-400/20 hover:bg-sky-400/35 text-sky-100 border border-sky-200/35 text-sm font-mono font-bold inline-flex items-center gap-1 cursor-pointer transition-colors"
                      title="Añadir 1 minuto extra"
                    >
                      <Plus className="w-4 h-4" />
                      <span>60s</span>
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-4 gap-1.5">
                  {TIMER_OPTIONS.map((opt) => {
                    const isCurrentOpt =
                      opt.sec === 0
                        ? activePlayer.isUnlimited
                        : !activePlayer.isUnlimited && timerSec === opt.sec;
                    return (
                      <button
                        key={opt.sec}
                        type="button"
                        onClick={() => handleChangeLiveTimer(opt.sec)}
                        className={`py-2 px-1.5 rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                          isCurrentOpt
                            ? 'bg-amber-400 text-slate-950 border-amber-200'
                            : 'bg-[#083b7a]/80 hover:bg-[#0b4b99] text-sky-100 border-sky-200/25'
                        }`}
                      >
                        {opt.sec === 0 ? <InfinityIcon className="w-4 h-4" /> : <span>{opt.shortLabel}</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {rival && (
              <div className="mt-2 pt-4 border-t border-sky-200/20 w-full flex flex-col items-center">
                <div className="text-sm text-sky-100 mb-2">Marcador del rival ({rival.name})</div>
                {renderCircularWheel(rival, true)}
              </div>
            )}
          </div>

          {/* Definition & Answer Console */}
          <div className="lg:col-span-7 space-y-4">
            <div className="studio-hero-stage p-6 sm:p-7 rounded-3xl space-y-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-300 via-amber-400 to-amber-500 text-slate-950 font-display font-black text-4xl flex items-center justify-center shadow-lg shadow-amber-500/30 border border-amber-100/60">
                    {currentItem.letter}
                  </div>
                  <div>
                    <div className="text-sm font-bold uppercase tracking-wider text-sky-300">
                      {currentItem.mode} {currentItem.letter}
                    </div>
                    <div className="text-base text-slate-200">
                      Turno de <span className="text-white font-semibold">{activePlayer.name}</span>
                      {activePlayer.streak >= 2 && (
                        <span className="ml-2.5 inline-flex items-center gap-1 text-amber-300 font-semibold">
                          <Flame className="w-4 h-4" /> Racha x{activePlayer.streak}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => speakSpanish(`${currentItem.mode} ${currentItem.letter}. ${currentItem.definition}`)}
                  className="p-3 rounded-xl bg-sky-500/15 hover:bg-sky-500/30 text-sky-200 border border-sky-400/30 cursor-pointer transition-colors"
                  title="Escuchar la definición en español"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              {/* Clickable Definition (Armenian on click) */}
              <div className="p-5 rounded-2xl bg-[#04112e]/85 border border-sky-300/20">
                <ClickTranslate
                  es={currentItem.definition}
                  hy={currentItem.hyDefinition}
                  onOpen={onTranslationOpened}
                  className="text-xl sm:text-2xl text-white font-medium leading-relaxed"
                />
                <div className="mt-2.5 text-sm text-sky-300/80">
                  Haz clic sobre la definición para abrir la traducción al armenio
                </div>
              </div>

              {/* Optional Revealed Answer Panel (non-blocking: player can still answer & continue!) */}
              {!activePlayer.isCpu && revealedAnswer && (
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/15 via-amber-400/10 to-indigo-950/80 border border-amber-300/45 animate-reveal space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-amber-300/90 font-semibold">
                        Respuesta correcta · Haz clic para ver en armenio
                      </div>
                      <ClickTranslate
                        es={currentItem.answer}
                        hy={currentItem.hyAnswer}
                        onOpen={onTranslationOpened}
                        className="font-display font-extrabold text-2xl sm:text-3xl text-amber-200 mt-0.5"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => speakSpanish(currentItem.answer)}
                        className="p-2.5 rounded-xl bg-amber-400/15 hover:bg-amber-400/30 text-amber-200 border border-amber-300/35 cursor-pointer transition-colors"
                        title="Escuchar respuesta"
                      >
                        <Volume2 className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setInputValue(currentItem.answer);
                          window.setTimeout(() => inputRef.current?.focus(), 20);
                        }}
                        className="px-3.5 py-2 rounded-xl bg-amber-400/20 hover:bg-amber-400/35 text-amber-100 border border-amber-300/40 text-sm font-semibold cursor-pointer transition-colors"
                      >
                        Rellenar
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-amber-100/85">
                    Puedes escribir la respuesta abajo y pulsar <strong>Responder</strong> para seguir jugando normalmente.
                  </p>
                </div>
              )}

              {/* Answer Input or CPU Thinking Indicator */}
              {activePlayer.isCpu ? (
                <div className="p-6 rounded-2xl bg-indigo-950/75 border border-sky-400/30 text-center space-y-2.5">
                  <Bot className="w-8 h-8 text-sky-300 mx-auto" />
                  <div className="font-display font-bold text-lg text-white">
                    {cpuThinking ? `${activePlayer.name} está pensando su respuesta...` : 'Esperando turno...'}
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitForm} className="space-y-3.5">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={`Escribe la palabra (${currentItem.mode.toLowerCase()} ${currentItem.letter})...`}
                    autoComplete="off"
                    className="w-full px-5 py-4 rounded-2xl bg-[#04102b] border-2 border-sky-400/40 focus:border-amber-400 text-xl text-white placeholder:text-slate-400 focus:outline-none transition-colors"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button
                      type="submit"
                      className="studio-gold-btn py-3.5 px-4 rounded-xl font-display font-extrabold text-base cursor-pointer whitespace-nowrap"
                    >
                      Responder
                    </button>
                    <button
                      type="button"
                      onClick={() => applyTurnAction('pass')}
                      className="py-3.5 px-4 rounded-xl bg-indigo-600/90 hover:bg-indigo-500 text-white border border-indigo-400/40 font-display font-bold text-base inline-flex items-center justify-center gap-2 cursor-pointer transition-colors whitespace-nowrap"
                    >
                      <SkipForward className="w-4 h-4 shrink-0" />
                      <span>Pasapalabra</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRevealedAnswer((prev) => !prev);
                        window.setTimeout(() => inputRef.current?.focus(), 20);
                      }}
                      className={`py-3.5 px-4 rounded-xl border font-display font-bold text-base inline-flex items-center justify-center gap-2 cursor-pointer transition-all whitespace-nowrap ${
                        revealedAnswer
                          ? 'bg-amber-400/20 border-amber-300/60 text-amber-200 hover:bg-amber-400/30'
                          : 'bg-white/8 hover:bg-white/15 border-sky-300/30 text-sky-100'
                      }`}
                    >
                      {revealedAnswer ? <EyeOff className="w-4 h-4 shrink-0" /> : <Eye className="w-4 h-4 shrink-0" />}
                      <span>{revealedAnswer ? 'Ocultar' : 'Ver respuesta'}</span>
                    </button>
                  </div>
                </form>
              )}

              {/* Live Feedback Banner */}
              {feedback && (
                <div
                  className={`p-4 sm:p-5 rounded-2xl border animate-reveal ${
                    feedback.kind === 'ok'
                      ? 'bg-emerald-950/60 border-emerald-400/45 text-emerald-100'
                      : feedback.kind === 'err'
                        ? 'bg-rose-950/65 border-rose-400/45 text-rose-100'
                        : 'bg-amber-950/55 border-amber-400/40 text-amber-100'
                  }`}
                >
                  <ClickTranslate
                    es={feedback.titleEs}
                    hy={feedback.titleHy}
                    onOpen={onTranslationOpened}
                    className="font-display font-bold text-lg"
                  />
                  <ClickTranslate
                    es={feedback.detailEs}
                    hy={feedback.detailHy}
                    onOpen={onTranslationOpened}
                    className="text-base opacity-90 mt-1"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'summary' && players.length > 0) {
    const p1 = players[0];
    const p2 = players[1];
    const p1Correct = p1.statuses.filter((s) => s === 'correct').length;
    const p1Wrong = p1.statuses.filter((s) => s === 'wrong').length;
    const p2Correct = p2 ? p2.statuses.filter((s) => s === 'correct').length : 0;
    const winnerText = p2
      ? p1Correct > p2Correct
        ? `¡Victoria de ${p1.name}!`
        : p2Correct > p1Correct
          ? `¡Victoria de ${p2.name}!`
          : '¡Empate técnico en El Rosco!'
      : p1Correct === 27
        ? '¡HAS GANADO EL GRAN BOTE DE PASAPALABRA!'
        : `¡Rosco completado con ${p1Correct} aciertos!`;

    return (
      <div className="space-y-6">
        <div className="studio-hero-stage p-7 sm:p-9 rounded-3xl text-center space-y-5">
          <Trophy className="w-14 h-14 text-amber-300 mx-auto" />
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white">{winnerText}</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {players.map((p) => {
              const ok = p.statuses.filter((s) => s === 'correct').length;
              const err = p.statuses.filter((s) => s === 'wrong').length;
              return (
                <div key={p.name} className="studio-card px-6 py-4 rounded-2xl min-w-[230px]">
                  <div className="font-display font-bold text-lg text-white">{p.name}</div>
                  <div className="mt-1.5 flex items-center justify-center gap-4 text-base tabular-nums">
                    <span className="text-emerald-400 font-bold">{ok} aciertos</span>
                    <span className="text-rose-400 font-bold">{err} fallos</span>
                    <span className="text-amber-300">Racha x{p.bestStreak}</span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex flex-wrap justify-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={() => startMatch()}
              className="studio-gold-btn px-6 py-3.5 rounded-xl font-display font-bold text-base inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> Jugar de nuevo
            </button>
            <button
              type="button"
              onClick={() => {
                const next = ALL_ROSCOS[(ALL_ROSCOS.findIndex((r) => r.id === selectedRosco.id) + 1) % ALL_ROSCOS.length];
                setSelectedRoscoId(next.id);
                startMatch(next);
              }}
              className="studio-sky-btn px-6 py-3.5 rounded-xl font-display font-bold text-base inline-flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" /> Siguiente Rosco
            </button>
            <button
              type="button"
              onClick={() => setPhase('lobby')}
              className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-base cursor-pointer transition-colors"
            >
              Volver al catálogo
            </button>
          </div>
        </div>

        {/* Full 27-Letter Review with Click-to-Translate */}
        <div className="studio-card rounded-3xl p-6 space-y-5">
          <h3 className="font-display font-bold text-white text-xl sm:text-2xl">
            Repaso completo de las 27 letras ({p1.rosco.title})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {p1.rosco.items.map((item, idx) => {
              const st = p1.statuses[idx];
              return (
                <div
                  key={item.id}
                  className={`p-4 rounded-2xl border ${
                    st === 'correct'
                      ? 'bg-emerald-950/35 border-emerald-500/35'
                      : st === 'wrong'
                        ? 'bg-rose-950/35 border-rose-500/35'
                        : 'bg-[#06163a]/80 border-sky-400/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2.5">
                      <span className="w-8 h-8 rounded-full bg-sky-500/25 text-white font-display font-bold text-sm flex items-center justify-center">
                        {item.letter}
                      </span>
                      <ClickTranslate
                        es={item.answer}
                        hy={item.hyAnswer}
                        onOpen={onTranslationOpened}
                        className="font-display font-bold text-amber-300 text-lg"
                      />
                    </div>
                    {st === 'correct' ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    ) : st === 'wrong' ? (
                      <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                    ) : (
                      <Clock className="w-5 h-5 text-slate-400 shrink-0" />
                    )}
                  </div>
                  <ClickTranslate
                    es={item.definition}
                    hy={item.hyDefinition}
                    onOpen={onTranslationOpened}
                    className="text-sm sm:text-base text-slate-200 leading-relaxed"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Lobby View: Mode Configuration + 84-Rosco Filterable Catalog
  return (
    <div className="space-y-6">
      {/* Configuration Studio Panel */}
      <div className="studio-hero-stage p-6 sm:p-7 rounded-3xl space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-sm font-mono text-amber-300 uppercase tracking-wider font-semibold">
              {ALL_ROSCOS.length} círculos completos · 27 letras (A–Z con Ñ)
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
              El Gran Rosco de Español
            </h2>
            <ClickTranslate
              es="Elige modalidad, tema y nivel (A1–B2). Tras un fallo el juego continúa, puedes ver la respuesta sin parar y volver con Pasapalabra."
              hy="Ընտրիր խաղի ռեժիմը, թեման և մակարդակը (A1–B2)։ Սխալից հետո խաղը շարունակվում է, կարող ես դիտել պատասխանը և շարունակել պատասխանել, կամ օգտվել «Պասապալաբրա»-ից։"
              onOpen={onTranslationOpened}
              className="text-base text-slate-200 leading-relaxed"
            />
          </div>

          <button
            type="button"
            onClick={() => startMatch()}
            className="studio-gold-btn px-7 py-4 rounded-2xl font-display font-extrabold text-base sm:text-lg inline-flex items-center gap-2.5 cursor-pointer"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>Empezar Rosco seleccionado</span>
          </button>
        </div>

        {/* Mode, Difficulty & Names */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 pt-4 border-t border-sky-400/20">
          {/* Competition Mode */}
          <div className="space-y-2.5">
            <div className="text-sm font-semibold text-sky-300 uppercase tracking-wide">Modalidad</div>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'solo', label: '1 Jugador', icon: User },
                  { id: 'two_players', label: '2 Jugadores', icon: Users },
                  { id: 'vs_cpu', label: 'vs CPU', icon: Bot },
                ] as const
              ).map((m) => {
                const Icon = m.icon;
                const active = mode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMode(m.id)}
                    className={`p-3 rounded-xl border text-sm font-semibold flex flex-col items-center gap-1.5 cursor-pointer transition-all ${
                      active
                        ? 'bg-sky-400 text-slate-950 border-sky-200 shadow-md shadow-sky-500/20'
                        : 'bg-[#051435]/90 text-slate-200 border-sky-400/20 hover:border-sky-300/50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Names / CPU Level */}
          <div className="space-y-2.5">
            <div className="text-sm font-semibold text-sky-300 uppercase tracking-wide">
              {mode === 'vs_cpu' ? 'Jugador y dificultad del ordenador' : 'Participantes'}
            </div>
            <div className="flex flex-wrap gap-2">
              <input
                type="text"
                value={p1Name}
                onChange={(e) => setP1Name(e.target.value)}
                placeholder="Jugador 1"
                className="flex-1 min-w-[130px] px-3.5 py-2.5 rounded-xl bg-[#04102b] border border-sky-400/25 text-base text-white focus:outline-none focus:border-amber-400"
              />
              {mode === 'two_players' && (
                <input
                  type="text"
                  value={p2Name}
                  onChange={(e) => setP2Name(e.target.value)}
                  placeholder="Jugador 2"
                  className="flex-1 min-w-[130px] px-3.5 py-2.5 rounded-xl bg-[#04102b] border border-sky-400/25 text-base text-white focus:outline-none focus:border-amber-400"
                />
              )}
              {mode === 'vs_cpu' && (
                <div className="flex items-center gap-1 bg-[#04102b] p-1 rounded-xl border border-sky-400/25">
                  {(['facil', 'medio', 'dificil'] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setCpuDifficulty(lvl)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-semibold capitalize cursor-pointer ${
                        cpuDifficulty === lvl ? 'bg-amber-400 text-slate-950' : 'text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      {lvl === 'facil' ? 'Fácil' : lvl === 'medio' ? 'Medio' : 'Difícil'}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Timer Selector */}
          <div className="space-y-2.5">
            <div className="text-sm font-semibold text-sky-200 uppercase tracking-wide">Tiempo del rosco</div>
            <div className="grid grid-cols-4 gap-2">
              {TIMER_OPTIONS.map((opt) => (
                <button
                  key={opt.sec}
                  type="button"
                  onClick={() => setTimerSec(opt.sec)}
                  className={`py-2.5 px-1.5 rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                    timerSec === opt.sec
                      ? 'bg-amber-400 text-slate-950 border-amber-200'
                      : 'bg-[#083b7a]/85 text-sky-100 border-sky-200/25 hover:border-sky-200/60'
                  }`}
                >
                  {opt.sec === 0 ? (
                    <>
                      <InfinityIcon className="w-4 h-4 shrink-0" />
                      <span className="truncate">Libre</span>
                    </>
                  ) : (
                    <span>{opt.label}</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar for 84 Roscos */}
      <div className="studio-card p-5 rounded-2xl space-y-3.5">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 text-sky-300 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Buscar tema o rosco (restaurante, aeropuerto, fútbol, Antonio...)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#04102b] border border-sky-400/25 text-base text-white placeholder:text-slate-400 focus:outline-none focus:border-amber-400"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1 bg-[#04102b] p-1 rounded-xl border border-sky-400/25">
            {['Todos', 'Original', 'A1', 'A2', 'B1', 'B2'].map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setSelectedLevel(lvl)}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-bold cursor-pointer transition-colors ${
                  selectedLevel === lvl
                    ? 'bg-sky-400 text-slate-950'
                    : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Topic Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {topicsList.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => setSelectedTopic(topic)}
              className={`shrink-0 px-3.5 py-1.5 rounded-xl text-sm font-semibold cursor-pointer transition-colors ${
                selectedTopic === topic
                  ? 'bg-amber-400 text-slate-950'
                  : 'bg-white/5 text-slate-200 hover:bg-white/15'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      {/* Rosco Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredRoscos.map((r) => {
          const isSelected = r.id === selectedRosco.id;
          return (
            <div
              key={r.id}
              onClick={() => setSelectedRoscoId(r.id)}
              className={`p-5 rounded-2xl transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                isSelected
                  ? 'studio-hero-stage border-amber-300/75 shadow-lg shadow-amber-500/10'
                  : 'studio-card studio-card-hover'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className="font-semibold text-sky-300">
                    {r.topic || (r.level === 'Original' ? 'Programa oficial' : 'Entrenamiento')}
                  </span>
                  <span className="font-mono font-bold text-amber-300">
                    {r.level} · {r.items.length} letras
                  </span>
                </div>
                <ClickTranslate
                  es={r.title}
                  hy={r.hyTitle}
                  onOpen={onTranslationOpened}
                  className="font-display font-bold text-white text-xl leading-snug"
                />
                <ClickTranslate
                  es={r.description}
                  hy={r.hyDescription}
                  onOpen={onTranslationOpened}
                  className="text-sm sm:text-base text-slate-300 leading-relaxed"
                />
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-sky-400/15">
                <span className="text-xs sm:text-sm text-slate-400 inline-flex items-center gap-1.5">
                  <Crown className="w-4 h-4 text-amber-400/85" />
                  {r.source || 'Academia Pasapalabra'}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedRoscoId(r.id);
                    startMatch(r);
                  }}
                  className="studio-sky-btn px-4 py-2 rounded-xl font-bold text-sm cursor-pointer"
                >
                  Jugar
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
