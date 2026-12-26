import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Clock,
  Flame,
  Lightbulb,
  Music,
  Play,
  RotateCcw,
  Sparkles,
  Square,
  Trophy,
  Volume2,
  XCircle,
} from 'lucide-react';
import { ALL_ROSCOS } from './RoscoGame';
import {
  GRAN_CONCURSO_ITEMS,
  PAIR_MATCH_DECKS,
  PISTA_MUSICAL_P3,
  RIDDLE_ITEMS,
  STORY_ORDER_PUZZLES,
  TRABALENGUAS_ITEMS,
  TRUE_FALSE_NEW,
  WORD_MEMORY_POOLS,
} from './dataIntellectualGames';
import { LEGACY_GAMES } from './dataLegacyGames';
import { ClickTranslate } from './ClickTranslate';
import { createRecord, formatTimeSec, matchesSpanishAnswer, playTone, speakSpanish } from './storage';
import { shuffle, shuffleAnswers } from './shuffle';
import type { GameComponentProps } from './GamesPlayA';
import type { QuizQuestionLegacy } from './types';

// Accurate Spanish number-to-words converter (0 to 1,000,000)
function numberToSpanish(n: number): string {
  if (n === 0) return 'cero';
  if (n === 1000000) return 'un millón';
  const units = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];
  const teens = [
    'diez', 'once', 'doce', 'trece', 'catorce', 'quince',
    'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve',
  ];
  const twenties = [
    'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro',
    'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve',
  ];
  const tens = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
  const hundreds = [
    '', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos',
    'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos',
  ];

  const under1000 = (num: number, apocope = false): string => {
    if (num === 0) return '';
    if (num === 100) return 'cien';
    const h = Math.floor(num / 100);
    const rem = num % 100;
    let out = h > 0 ? hundreds[h] : '';
    if (rem > 0) {
      if (out) out += ' ';
      if (rem < 10) out += apocope && rem === 1 ? 'un' : units[rem];
      else if (rem < 20) out += teens[rem - 10];
      else if (rem < 30) out += apocope && rem === 21 ? 'veintiún' : twenties[rem - 20];
      else {
        const t = Math.floor(rem / 10);
        const u = rem % 10;
        out += tens[t];
        if (u > 0) out += ` y ${apocope && u === 1 ? 'un' : units[u]}`;
      }
    }
    return out;
  };

  const thousands = Math.floor(n / 1000);
  const rest = n % 1000;
  let result = '';
  if (thousands > 0) {
    result = thousands === 1 ? 'mil' : `${under1000(thousands, true)} mil`;
  }
  if (rest > 0) {
    if (result) result += ' ';
    result += under1000(rest, false);
  }
  return result;
}

// 11. Adivinanzas
const AdivinanzasGame: React.FC<Omit<GameComponentProps, 'gameId'>> = ({
  playerName,
  soundEnabled,
  onSaveRecord,
  onTranslationOpened,
}) => {
  const [seed, setSeed] = useState(0);
  const items = useMemo(() => shuffleAnswers(shuffle(RIDDLE_ITEMS).slice(0, 10), 'options'), [seed]);
  const [idx, setIdx] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [done, setDone] = useState(false);

  const curr = items[idx];

  const choose = (es: string) => {
    if (picked || !curr) return;
    setPicked(es);
    if (es === curr.answer) {
      setScore((s) => s + (showHint ? 70 : 100));
      setCorrect((c) => c + 1);
      playTone('ok', soundEnabled);
    } else {
      setWrong((w) => w + 1);
      playTone('err', soundEnabled);
    }
  };

  const next = () => {
    if (idx + 1 >= items.length) {
      setDone(true);
      onSaveRecord(
        createRecord({
          playerName,
          gameId: 'adivinanzas',
          gameTitle: 'Adivinanzas',
          mode: 'solo',
          score,
          correct,
          wrong,
          streak: correct,
          durationSec: 60,
          level: 'A1-B2',
        }),
      );
      return;
    }
    setIdx((i) => i + 1);
    setShowHint(false);
    setPicked(null);
  };

  if (done) {
    return (
      <div className="p-8 rounded-2xl bg-[#092052] border border-amber-400/40 text-center space-y-4">
        <Trophy className="w-12 h-12 text-amber-400 mx-auto" />
        <h3 className="font-display font-bold text-2xl text-white">¡Maestro de las adivinanzas!</h3>
        <div className="text-sky-200 tabular-nums">{score} puntos · {correct} aciertos · {wrong} fallos</div>
        <button
          type="button"
          onClick={() => {
            setSeed((s) => s + 1);
            setIdx(0);
            setShowHint(false);
            setPicked(null);
            setScore(0);
            setCorrect(0);
            setWrong(0);
            setDone(false);
          }}
          className="px-5 py-3 rounded-xl bg-amber-400 text-slate-950 font-bold cursor-pointer"
        >
          Nuevas adivinanzas
        </button>
      </div>
    );
  }
  if (!curr) return null;

  return (
    <div className="p-6 rounded-2xl bg-[#092052] border border-sky-400/25 space-y-5">
      <div className="flex justify-between text-sm font-mono text-sky-200 tabular-nums">
        <span>Adivinanza {idx + 1}/{items.length} · Nivel {curr.level}</span>
        <span className="text-amber-300 font-bold">{score} pts</span>
      </div>
      <div className="p-5 rounded-xl bg-[#051435] border border-sky-400/25">
        <ClickTranslate es={curr.riddle} hy={curr.hyRiddle} onOpen={onTranslationOpened} showAudio className="text-xl text-white font-medium leading-relaxed" />
      </div>
      {!showHint && !picked && (
        <button
          type="button"
          onClick={() => setShowHint(true)}
          className="inline-flex items-center gap-1.5 text-xs text-amber-300 hover:text-amber-200 cursor-pointer"
        >
          <Lightbulb className="w-4 h-4" /> Ver pista
        </button>
      )}
      {showHint && (
        <div className="p-3 rounded-xl bg-indigo-950/70 border border-amber-400/30 text-sm">
          <ClickTranslate es={`Pista: ${curr.hint}`} hy={curr.hyHint} onOpen={onTranslationOpened} className="text-amber-200" />
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {curr.options.map((opt) => {
          let cls = 'bg-[#051435] border-sky-400/25 hover:border-amber-400';
          if (picked) {
            if (opt.es === curr.answer) cls = 'bg-emerald-950/65 border-emerald-400';
            else if (picked === opt.es) cls = 'bg-rose-950/65 border-rose-400';
          }
          return (
            <div key={opt.es} className={`p-3.5 rounded-xl border flex items-center justify-between gap-2 ${cls}`}>
              <button type="button" disabled={!!picked} onClick={() => choose(opt.es)} className="flex-1 text-left font-bold text-white cursor-pointer">
                {opt.es}
              </button>
              <ClickTranslate es="HY" hy={opt.hy} onOpen={onTranslationOpened} className="text-[11px] font-mono text-sky-300 px-1.5 py-0.5 rounded bg-white/5" />
            </div>
          );
        })}
      </div>
      {picked && (
        <div className="flex justify-end">
          <button type="button" onClick={next} className="px-6 py-2.5 rounded-xl bg-sky-400 text-slate-950 font-bold cursor-pointer">
            Siguiente →
          </button>
        </div>
      )}
    </div>
  );
};

// 12. Verdadero o falso
const VerdaderoFalsoGame: React.FC<Omit<GameComponentProps, 'gameId'>> = ({
  playerName,
  soundEnabled,
  onSaveRecord,
  onTranslationOpened,
}) => {
  const [seed, setSeed] = useState(0);
  const items = useMemo(() => {
    const legacy = LEGACY_GAMES.verdaderoFalso.map((q) => ({
      id: q.id,
      level: 'B1' as const,
      statement: q.statement || q.prompt || '',
      hyStatement: q.hyStatement || q.hyPrompt || '',
      isTrue:
        typeof q.isTrue === 'boolean'
          ? q.isTrue
          : !!(q.options || []).find((o) => o.isCorrect && o.text.toLowerCase().includes('verdadero')),
      explanation: q.explanation,
      hyExplanation: q.hyExplanation,
    }));
    return shuffle([...TRUE_FALSE_NEW, ...legacy]).slice(0, 12);
  }, [seed]);

  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [done, setDone] = useState(false);

  const curr = items[idx];

  const choose = (val: boolean) => {
    if (picked !== null || !curr) return;
    setPicked(val);
    if (val === curr.isTrue) {
      setScore((s) => s + 100);
      setCorrect((c) => c + 1);
      playTone('ok', soundEnabled);
    } else {
      setWrong((w) => w + 1);
      playTone('err', soundEnabled);
    }
  };

  const next = () => {
    if (idx + 1 >= items.length) {
      setDone(true);
      onSaveRecord(
        createRecord({
          playerName,
          gameId: 'verdadero-falso',
          gameTitle: 'Verdadero o falso',
          mode: 'solo',
          score,
          correct,
          wrong,
          streak: correct,
          durationSec: 50,
          level: 'A1-B2',
        }),
      );
      return;
    }
    setIdx((i) => i + 1);
    setPicked(null);
  };

  if (done) {
    return (
      <div className="p-8 rounded-2xl bg-[#092052] border border-amber-400/40 text-center space-y-4">
        <Trophy className="w-12 h-12 text-amber-400 mx-auto" />
        <h3 className="font-display font-bold text-2xl text-white">¡Resultado final!</h3>
        <div className="text-sky-200 tabular-nums">{score} puntos · {correct} aciertos · {wrong} fallos</div>
        <button
          type="button"
          onClick={() => {
            setSeed((s) => s + 1);
            setIdx(0);
            setPicked(null);
            setScore(0);
            setCorrect(0);
            setWrong(0);
            setDone(false);
          }}
          className="px-5 py-3 rounded-xl bg-amber-400 text-slate-950 font-bold cursor-pointer"
        >
          Jugar de nuevo
        </button>
      </div>
    );
  }
  if (!curr) return null;

  return (
    <div className="p-6 rounded-2xl bg-[#092052] border border-sky-400/25 space-y-5">
      <div className="flex justify-between text-sm font-mono text-sky-200 tabular-nums">
        <span>Afirmación {idx + 1}/{items.length}</span>
        <span className="text-amber-300 font-bold">{score} pts</span>
      </div>
      <div className="p-5 rounded-xl bg-[#051435] border border-sky-400/25">
        <ClickTranslate es={curr.statement} hy={curr.hyStatement} onOpen={onTranslationOpened} showAudio className="text-xl text-white font-medium leading-relaxed" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        {[
          { val: true, label: 'Verdadero' },
          { val: false, label: 'Falso' },
        ].map((btn) => {
          let cls = btn.val ? 'bg-emerald-600/30 border-emerald-400/40 hover:bg-emerald-600/50' : 'bg-rose-600/30 border-rose-400/40 hover:bg-rose-600/50';
          if (picked !== null) {
            if (btn.val === curr.isTrue) cls = 'bg-emerald-500 text-slate-950 border-emerald-200';
            else if (picked === btn.val) cls = 'bg-rose-600 text-white border-rose-300';
          }
          return (
            <button
              key={btn.label}
              type="button"
              disabled={picked !== null}
              onClick={() => choose(btn.val)}
              className={`py-4 rounded-xl border font-display font-extrabold text-lg cursor-pointer transition-all ${cls}`}
            >
              {btn.label}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className="p-4 rounded-xl bg-[#051435] border border-amber-400/35 flex flex-wrap items-center justify-between gap-3">
          <ClickTranslate es={curr.explanation} hy={curr.hyExplanation} onOpen={onTranslationOpened} className="text-sm text-slate-200" />
          <button type="button" onClick={next} className="px-5 py-2.5 rounded-xl bg-sky-400 text-slate-950 font-bold cursor-pointer">
            Siguiente →
          </button>
        </div>
      )}
    </div>
  );
};

// 13. El gran concurso (4 choices + 50:50 lifeline)
const GranConcursoGame: React.FC<Omit<GameComponentProps, 'gameId'>> = ({
  playerName,
  soundEnabled,
  onSaveRecord,
  onTranslationOpened,
}) => {
  const [seed, setSeed] = useState(0);
  const questions = useMemo(() => {
    const legacy = LEGACY_GAMES.unaDeCuatro.map((q) => ({
      id: q.id,
      category: q.topic || 'Programa oficial',
      hyCategory: q.hyTopic || 'Պաշտոնական հաղորդում',
      level: 'B1' as const,
      prompt: q.prompt || q.statement || '',
      hyPrompt: q.hyPrompt || q.hyStatement || '',
      options: (q.options || []).map((o) => ({ es: o.text, hy: o.hy, correct: o.isCorrect })),
      explanation: q.explanation,
      hyExplanation: q.hyExplanation,
    }));
    return shuffleAnswers(shuffle([...GRAN_CONCURSO_ITEMS, ...legacy]).slice(0, 12), 'options');
  }, [seed]);

  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [used5050, setUsed5050] = useState(false);
  const [hiddenOpts, setHiddenOpts] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [done, setDone] = useState(false);

  const curr = questions[idx];

  const use5050 = () => {
    if (used5050 || picked !== null || !curr) return;
    const wrongs = curr.options.map((o, i) => (!o.correct ? i : -1)).filter((i) => i >= 0);
    setHiddenOpts(shuffle(wrongs).slice(0, 2));
    setUsed5050(true);
  };

  const choose = (i: number) => {
    if (picked !== null || !curr) return;
    setPicked(i);
    if (curr.options[i].correct) {
      setScore((s) => s + 150);
      setCorrect((c) => c + 1);
      playTone('ok', soundEnabled);
    } else {
      setWrong((w) => w + 1);
      playTone('err', soundEnabled);
    }
  };

  const next = () => {
    if (idx + 1 >= questions.length) {
      setDone(true);
      onSaveRecord(
        createRecord({
          playerName,
          gameId: 'gran-concurso',
          gameTitle: 'El gran concurso',
          mode: 'solo',
          score,
          correct,
          wrong,
          streak: correct,
          durationSec: 75,
          level: 'A1-B2',
        }),
      );
      return;
    }
    setIdx((x) => x + 1);
    setPicked(null);
    setHiddenOpts([]);
  };

  if (done) {
    return (
      <div className="p-8 rounded-2xl bg-[#092052] border border-amber-400/40 text-center space-y-4">
        <Trophy className="w-12 h-12 text-amber-400 mx-auto" />
        <h3 className="font-display font-bold text-2xl text-white">¡Gran concurso finalizado!</h3>
        <div className="text-sky-200 tabular-nums">{score} puntos · {correct} aciertos · {wrong} fallos</div>
        <button
          type="button"
          onClick={() => {
            setSeed((s) => s + 1);
            setIdx(0);
            setPicked(null);
            setUsed5050(false);
            setHiddenOpts([]);
            setScore(0);
            setCorrect(0);
            setWrong(0);
            setDone(false);
          }}
          className="px-5 py-3 rounded-xl bg-amber-400 text-slate-950 font-bold cursor-pointer"
        >
          Nueva partida
        </button>
      </div>
    );
  }
  if (!curr) return null;

  return (
    <div className="p-6 rounded-2xl bg-[#092052] border border-sky-400/25 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="text-sky-300 font-semibold">{curr.category} · Pregunta {idx + 1}/{questions.length}</span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={used5050 || picked !== null}
            onClick={use5050}
            className="px-3 py-1 rounded-lg bg-indigo-600 disabled:opacity-40 text-white text-xs font-bold cursor-pointer"
          >
            Comodín 50:50
          </button>
          <span className="font-mono text-amber-300 font-bold tabular-nums">{score} pts</span>
        </div>
      </div>

      <ClickTranslate es={curr.prompt} hy={curr.hyPrompt} onOpen={onTranslationOpened} showAudio className="text-xl font-bold text-white" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {curr.options.map((opt, i) => {
          if (hiddenOpts.includes(i)) {
            return <div key={opt.es} className="p-4 rounded-xl bg-white/[0.02] border border-white/5 opacity-30" />;
          }
          let cls = 'bg-[#051435] border-sky-400/25 hover:border-amber-400';
          if (picked !== null) {
            if (opt.correct) cls = 'bg-emerald-950/65 border-emerald-400';
            else if (picked === i) cls = 'bg-rose-950/65 border-rose-400';
          }
          return (
            <div key={opt.es} className={`p-3.5 rounded-xl border flex items-center justify-between gap-2 ${cls}`}>
              <button type="button" disabled={picked !== null} onClick={() => choose(i)} className="flex-1 text-left font-semibold text-white cursor-pointer">
                <span className="font-mono text-amber-300 mr-2">{String.fromCharCode(65 + i)}.</span>
                {opt.es}
              </button>
              <ClickTranslate es="HY" hy={opt.hy} onOpen={onTranslationOpened} className="text-[11px] font-mono text-sky-300 px-1.5 py-0.5 rounded bg-white/5" />
            </div>
          );
        })}
      </div>

      {picked !== null && (
        <div className="p-4 rounded-xl bg-[#051435] border border-amber-400/35 flex flex-wrap items-center justify-between gap-3">
          <ClickTranslate es={curr.explanation} hy={curr.hyExplanation} onOpen={onTranslationOpened} className="text-sm text-slate-200" />
          <button type="button" onClick={next} className="px-5 py-2.5 rounded-xl bg-sky-400 text-slate-950 font-bold cursor-pointer">
            Siguiente →
          </button>
        </div>
      )}
    </div>
  );
};

// 14. Contrarreloj (2-minute 120s rapid-fire challenge)
const ContrarrelojGame: React.FC<Omit<GameComponentProps, 'gameId'>> = ({
  playerName,
  soundEnabled,
  onSaveRecord,
  onTranslationOpened,
}) => {
  const pool = useMemo(() => {
    const q1 = GRAN_CONCURSO_ITEMS.map((q) => ({
      prompt: q.prompt,
      hyPrompt: q.hyPrompt,
      options: shuffle(q.options.map((o) => ({ es: o.es, correct: o.correct }))),
    }));
    const q2 = TRUE_FALSE_NEW.map((t) => ({
      prompt: `¿Verdadero o falso? ${t.statement}`,
      hyPrompt: t.hyStatement,
      options: [
        { es: 'Verdadero', correct: t.isTrue },
        { es: 'Falso', correct: !t.isTrue },
      ],
    }));
    const q3 = ALL_ROSCOS.slice(0, 12).flatMap((r) =>
      r.items.slice(0, 4).map((it) => {
        const distractors = shuffle(r.items.filter((x) => x.id !== it.id))
          .slice(0, 3)
          .map((d) => ({ es: d.answer, correct: false }));
        return {
          prompt: `${it.mode} ${it.letter}: ${it.definition}`,
          hyPrompt: it.hyDefinition,
          options: shuffle([{ es: it.answer, correct: true }, ...distractors]),
        };
      }),
    );
    return shuffle([...q1, ...q2, ...q3]);
  }, []);

  const [started, setStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(120);
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!started || finished) return;
    const t = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [started, finished]);

  useEffect(() => {
    if (!finished) return;
    playTone('win', soundEnabled);
    onSaveRecord(
      createRecord({
        playerName,
        gameId: 'contrarreloj',
        gameTitle: 'Contrarreloj (2 minutos)',
        mode: 'solo',
        score,
        correct,
        wrong,
        streak: bestStreak,
        durationSec: 120,
        level: 'Sprint',
      }),
    );
  }, [finished]);

  const start = () => {
    setStarted(true);
    setFinished(false);
    setTimeLeft(120);
    setIdx(0);
    setScore(0);
    setCorrect(0);
    setWrong(0);
    setStreak(0);
    setBestStreak(0);
  };

  if (!started) {
    return (
      <div className="p-8 rounded-2xl bg-[#092052] border border-sky-400/25 text-center space-y-4">
        <Clock className="w-12 h-12 text-amber-400 mx-auto" />
        <h3 className="font-display font-extrabold text-2xl text-white">Contrarreloj de 2 minutos</h3>
        <ClickTranslate
          es="Responde el máximo número de preguntas en 120 segundos. Cada racha multiplica tus puntos."
          hy="Պատասխանիր առավելագույն քանակությամբ հարցերի 120 վայրկյանում։ Յուրաքանչյուր շարք ավելացնում է միավորները։"
          onOpen={onTranslationOpened}
          className="text-slate-300 text-sm text-center"
        />
        <button type="button" onClick={start} className="px-6 py-3.5 rounded-xl bg-amber-400 text-slate-950 font-display font-bold cursor-pointer">
          ¡Empezar 2:00!
        </button>
      </div>
    );
  }

  if (finished) {
    return (
      <div className="p-8 rounded-2xl bg-[#092052] border border-amber-400/40 text-center space-y-4">
        <Trophy className="w-12 h-12 text-amber-400 mx-auto" />
        <h3 className="font-display font-bold text-2xl text-white">¡Tiempo agotado!</h3>
        <div className="text-sky-200 tabular-nums text-lg">
          {score} puntos · {correct} aciertos · {wrong} fallos · Mejor racha x{bestStreak}
        </div>
        <button type="button" onClick={start} className="px-5 py-3 rounded-xl bg-amber-400 text-slate-950 font-bold cursor-pointer">
          Repetir contrarreloj
        </button>
      </div>
    );
  }

  const curr = pool[idx % pool.length];
  const answer = (ok: boolean) => {
    if (ok) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setBestStreak((b) => Math.max(b, nextStreak));
      setCorrect((c) => c + 1);
      setScore((s) => s + 50 + Math.min(50, nextStreak * 10));
      playTone('ok', soundEnabled);
    } else {
      setStreak(0);
      setWrong((w) => w + 1);
      playTone('err', soundEnabled);
    }
    setIdx((i) => i + 1);
  };

  return (
    <div className="p-6 rounded-2xl bg-[#092052] border border-sky-400/25 space-y-5">
      <div className="flex items-center justify-between font-mono tabular-nums">
        <span className={`text-2xl font-bold ${timeLeft <= 15 ? 'text-rose-400' : 'text-amber-300'}`}>
          {formatTimeSec(timeLeft)}
        </span>
        <div className="flex items-center gap-4 text-sm">
          {streak >= 2 && (
            <span className="text-amber-300 inline-flex items-center gap-1 font-bold">
              <Flame className="w-4 h-4" /> x{streak}
            </span>
          )}
          <span className="text-emerald-400 font-bold">{correct} ✓</span>
          <span className="text-white font-bold">{score} pts</span>
        </div>
      </div>
      <div className="p-5 rounded-xl bg-[#051435] border border-sky-400/25">
        <ClickTranslate es={curr.prompt} hy={curr.hyPrompt} onOpen={onTranslationOpened} className="text-lg font-bold text-white" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {curr.options.map((opt) => (
          <button
            key={opt.es}
            type="button"
            onClick={() => answer(opt.correct)}
            className="p-4 rounded-xl bg-[#06163a] hover:bg-sky-500/25 border border-sky-400/30 text-left font-bold text-white cursor-pointer transition-colors"
          >
            {opt.es}
          </button>
        ))}
      </div>
    </div>
  );
};

// 15. Adivina el número (up to 1,000,000!)
const AdivinaNumeroGame: React.FC<Omit<GameComponentProps, 'gameId'>> = ({
  playerName,
  soundEnabled,
  onSaveRecord,
  onTranslationOpened,
}) => {
  const [range, setRange] = useState<100 | 10000 | 100000 | 1000000>(10000);
  const [mode, setMode] = useState<'wordsToNum' | 'numToWords'>('wordsToNum');
  const [target, setTarget] = useState(() => Math.floor(Math.random() * 9999) + 1);
  const [input, setInput] = useState('');
  const [round, setRound] = useState(1);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; es: string; hy: string } | null>(null);

  const generateNext = (nextRange = range) => {
    const min = nextRange === 100 ? 1 : nextRange === 10000 ? 100 : nextRange === 100000 ? 1000 : 10000;
    const n = Math.floor(Math.random() * (nextRange - min + 1)) + min;
    setTarget(n);
    setInput('');
    setFeedback(null);
  };

  const targetWords = useMemo(() => numberToSpanish(target), [target]);

  const check = (e: React.FormEvent) => {
    e.preventDefault();
    if (feedback) return;
    let ok = false;
    if (mode === 'wordsToNum') {
      const numeric = parseInt(input.replace(/[.\s,]/g, ''), 10);
      ok = numeric === target;
    } else {
      ok = matchesSpanishAnswer(input, targetWords);
    }

    if (ok) {
      setScore((s) => s + 100);
      setCorrect((c) => c + 1);
      playTone('ok', soundEnabled);
      setFeedback({
        ok: true,
        es: `¡Exacto! ${target.toLocaleString('es-ES')} = «${targetWords}».`,
        hy: `Ճիշտ է։ ${target.toLocaleString('es-ES')} = «${targetWords}»։`,
      });
    } else {
      setWrong((w) => w + 1);
      playTone('err', soundEnabled);
      setFeedback({
        ok: false,
        es: `Respuesta correcta: ${target.toLocaleString('es-ES')} (${targetWords}).`,
        hy: `Ճիշտ պատասխանը՝ ${target.toLocaleString('es-ES')} (${targetWords})։`,
      });
    }
  };

  const next = () => {
    if (round >= 10) {
      onSaveRecord(
        createRecord({
          playerName,
          gameId: 'adivina-numero',
          gameTitle: 'Adivina el número',
          mode: 'solo',
          score,
          correct,
          wrong,
          streak: correct,
          durationSec: 60,
          level: `Hasta ${range.toLocaleString('es-ES')}`,
        }),
      );
      setRound(1);
      setScore(0);
      setCorrect(0);
      setWrong(0);
      generateNext();
      return;
    }
    setRound((r) => r + 1);
    generateNext();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {([100, 10000, 100000, 1000000] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                setRange(r);
                generateNext(r);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold cursor-pointer ${
                range === r ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-200'
              }`}
            >
              Hasta {r.toLocaleString('es-ES')}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setMode(mode === 'wordsToNum' ? 'numToWords' : 'wordsToNum');
              generateNext();
            }}
            className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
          >
            {mode === 'wordsToNum' ? 'Modo: Palabras → Cifra' : 'Modo: Cifra → Palabras'}
          </button>
          <span className="font-mono text-sm text-amber-300 font-bold tabular-nums">
            {round}/10 · {score} pts
          </span>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-[#092052] border border-sky-400/25 space-y-5">
        <div className="flex items-center justify-between">
          <span className="text-xs text-sky-300">
            {mode === 'wordsToNum' ? 'Lee o escucha el número y escríbelo en cifras' : 'Escribe este número con letras en español'}
          </span>
          <button
            type="button"
            onClick={() => speakSpanish(targetWords, 0.9)}
            className="px-3 py-1.5 rounded-xl bg-sky-500/20 text-sky-200 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Volume2 className="w-4 h-4" /> Escuchar
          </button>
        </div>

        <div className="p-5 rounded-xl bg-[#051435] border border-sky-400/25 text-center">
          <ClickTranslate
            es={mode === 'wordsToNum' ? targetWords : target.toLocaleString('es-ES')}
            hy={`Թիվը՝ ${target.toLocaleString('es-ES')} (${targetWords})`}
            onOpen={onTranslationOpened}
            className="font-display font-extrabold text-2xl sm:text-3xl text-white text-center w-full"
          />
        </div>

        <form onSubmit={check} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={!!feedback}
            placeholder={mode === 'wordsToNum' ? 'Ej.: 4250' : 'Ej.: cuatro mil doscientos cincuenta'}
            className="flex-1 px-4 py-3 rounded-xl bg-[#051332] border border-sky-400/35 text-white text-lg focus:outline-none focus:border-amber-400"
          />
          {!feedback ? (
            <button type="submit" className="px-6 py-3 rounded-xl bg-amber-400 text-slate-950 font-bold cursor-pointer">
              Comprobar
            </button>
          ) : (
            <button type="button" onClick={next} className="px-6 py-3 rounded-xl bg-sky-400 text-slate-950 font-bold cursor-pointer">
              {round >= 10 ? 'Guardar y nueva serie' : 'Siguiente →'}
            </button>
          )}
        </form>

        {feedback && (
          <div className={`p-4 rounded-xl border ${feedback.ok ? 'bg-emerald-950/60 border-emerald-400/45' : 'bg-rose-950/60 border-rose-400/45'}`}>
            <ClickTranslate es={feedback.es} hy={feedback.hy} onOpen={onTranslationOpened} className="font-bold text-white" />
          </div>
        )}
      </div>
    </div>
  );
};

// 16. Desafío matemático en español
interface MathProblem {
  promptEs: string;
  promptHy: string;
  answer: number;
  options: number[];
}

function generateMathProblem(diff: 'A1' | 'A2' | 'B1'): MathProblem {
  const r = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
  let promptEs = '';
  let promptHy = '';
  let answer = 0;

  if (diff === 'A1') {
    const a = r(4, 35);
    const b = r(3, 25);
    if (Math.random() > 0.5) {
      answer = a + b;
      promptEs = `¿Cuánto es ${numberToSpanish(a)} más ${numberToSpanish(b)}?`;
      promptHy = `Որքա՞ն է ${a} գումարած ${b}։`;
    } else {
      const big = Math.max(a, b);
      const small = Math.min(a, b);
      answer = big - small;
      promptEs = `Si tienes ${big} euros y gastas ${small} euros en la cafetería, ¿cuántos euros te quedan?`;
      promptHy = `Եթե ունես ${big} եվրո և սրճարանում ծախսում ես ${small} եվրո, քանի՞ եվրո է մնում։`;
    }
  } else if (diff === 'A2') {
    const a = r(3, 14);
    const b = r(3, 12);
    answer = a * b;
    promptEs = `Un autobús realiza ${a} trayectos al día con ${b} pasajeros cada vez. ¿Cuántos pasajeros transporta en total?`;
    promptHy = `Ավտոբուսը օրական կատարում է ${a} ուղերթ՝ ամեն անգամ ${b} ուղևորով։ Ընդամենը քանի՞ ուղևոր է տեղափոխում։`;
  } else {
    const price = r(4, 15) * 10;
    const pct = [10, 20, 25, 50][r(0, 3)];
    answer = price - (price * pct) / 100;
    promptEs = `Una maleta cuesta ${price} euros y tiene un descuento del ${pct} %. ¿Cuál es el precio final?`;
    promptHy = `Ճամպրուկն արժե ${price} եվրո և ունի ${pct} % զեղչ։ Ո՞րն է վերջնական գինը։`;
  }

  const wrongSet = new Set<number>();
  while (wrongSet.size < 3) {
    const delta = r(-12, 12);
    const cand = answer + (delta === 0 ? 5 : delta);
    if (cand >= 0 && cand !== answer) wrongSet.add(cand);
  }
  return { promptEs, promptHy, answer, options: shuffle([answer, ...Array.from(wrongSet)]) };
}

const DesafioMatematicoGame: React.FC<Omit<GameComponentProps, 'gameId'>> = ({
  playerName,
  soundEnabled,
  onSaveRecord,
  onTranslationOpened,
}) => {
  const [diff, setDiff] = useState<'A1' | 'A2' | 'B1'>('A1');
  const [problem, setProblem] = useState(() => generateMathProblem('A1'));
  const [picked, setPicked] = useState<number | null>(null);
  const [round, setRound] = useState(1);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);

  const changeDiff = (d: 'A1' | 'A2' | 'B1') => {
    setDiff(d);
    setProblem(generateMathProblem(d));
    setPicked(null);
    setRound(1);
    setScore(0);
    setCorrect(0);
    setWrong(0);
  };

  const choose = (val: number) => {
    if (picked !== null) return;
    setPicked(val);
    if (val === problem.answer) {
      setScore((s) => s + 100);
      setCorrect((c) => c + 1);
      playTone('ok', soundEnabled);
    } else {
      setWrong((w) => w + 1);
      playTone('err', soundEnabled);
    }
  };

  const next = () => {
    if (round >= 10) {
      onSaveRecord(
        createRecord({
          playerName,
          gameId: 'desafio-matematico',
          gameTitle: 'Desafío matemático',
          mode: 'solo',
          score,
          correct,
          wrong,
          streak: correct,
          durationSec: 55,
          level: diff,
        }),
      );
      changeDiff(diff);
      return;
    }
    setRound((r) => r + 1);
    setProblem(generateMathProblem(diff));
    setPicked(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1.5">
          {(['A1', 'A2', 'B1'] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => changeDiff(d)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                diff === d ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-200'
              }`}
            >
              Nivel {d}
            </button>
          ))}
        </div>
        <div className="font-mono text-sm text-sky-200 tabular-nums">
          Problema {round}/10 · <span className="text-amber-300 font-bold">{score} pts</span>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-[#092052] border border-sky-400/25 space-y-5">
        <ClickTranslate es={problem.promptEs} hy={problem.promptHy} onOpen={onTranslationOpened} showAudio className="text-xl font-bold text-white leading-relaxed" />
        <div className="grid grid-cols-2 gap-3">
          {problem.options.map((opt) => {
            let cls = 'bg-[#051435] border-sky-400/25 hover:border-amber-400';
            if (picked !== null) {
              if (opt === problem.answer) cls = 'bg-emerald-950/65 border-emerald-400';
              else if (picked === opt) cls = 'bg-rose-950/65 border-rose-400';
            }
            return (
              <button
                key={opt}
                type="button"
                disabled={picked !== null}
                onClick={() => choose(opt)}
                className={`p-4 rounded-xl border text-center font-mono font-bold text-xl text-white cursor-pointer ${cls}`}
              >
                <div>{opt}</div>
                <div className="text-xs font-sans font-normal text-sky-300 mt-0.5">{numberToSpanish(opt)}</div>
              </button>
            );
          })}
        </div>
        {picked !== null && (
          <div className="flex justify-end">
            <button type="button" onClick={next} className="px-6 py-2.5 rounded-xl bg-sky-400 text-slate-950 font-bold cursor-pointer">
              {round >= 10 ? 'Guardar y reiniciar' : 'Siguiente problema →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// 17. Encuentra la pareja
const EncuentraParejaGame: React.FC<Omit<GameComponentProps, 'gameId'>> = ({
  playerName,
  soundEnabled,
  onSaveRecord,
  onTranslationOpened,
}) => {
  const [deckIdx, setDeckIdx] = useState(0);
  const deck = PAIR_MATCH_DECKS[deckIdx];
  const [rightList, setRightList] = useState(() => shuffle(deck.pairs));
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [errors, setErrors] = useState(0);

  const loadDeck = (idx: number) => {
    setDeckIdx(idx);
    setRightList(shuffle(PAIR_MATCH_DECKS[idx].pairs));
    setSelectedLeft(null);
    setMatchedIds([]);
    setErrors(0);
  };

  const handleRightClick = (id: string) => {
    if (!selectedLeft || matchedIds.includes(id)) return;
    if (selectedLeft === id) {
      const next = [...matchedIds, id];
      setMatchedIds(next);
      setSelectedLeft(null);
      playTone(next.length === deck.pairs.length ? 'win' : 'ok', soundEnabled);
      if (next.length === deck.pairs.length) {
        onSaveRecord(
          createRecord({
            playerName,
            gameId: 'encuentra-pareja',
            gameTitle: `Encuentra la pareja · ${deck.title}`,
            mode: 'solo',
            score: Math.max(100, deck.pairs.length * 100 - errors * 25),
            correct: deck.pairs.length,
            wrong: errors,
            streak: deck.pairs.length,
            durationSec: 40,
            level: deck.level,
          }),
        );
      }
    } else {
      setErrors((e) => e + 1);
      playTone('err', soundEnabled);
      setSelectedLeft(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {PAIR_MATCH_DECKS.map((d, i) => (
          <button
            key={d.id}
            type="button"
            onClick={() => loadDeck(i)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
              i === deckIdx ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-200'
            }`}
          >
            {d.title} ({d.level})
          </button>
        ))}
      </div>

      <div className="p-5 rounded-2xl bg-[#092052] border border-sky-400/25 space-y-4">
        <div className="flex items-center justify-between text-xs text-sky-300">
          <span>Selecciona un elemento de la izquierda y luego su pareja de la derecha</span>
          <span className="font-mono text-amber-300 font-bold">
            {matchedIds.length}/{deck.pairs.length} · Fallos: {errors}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2.5">
            {deck.pairs.map((p) => {
              const done = matchedIds.includes(p.id);
              const active = selectedLeft === p.id;
              return (
                <div
                  key={p.id}
                  className={`p-3.5 rounded-xl border flex items-center justify-between gap-2 transition-all ${
                    done
                      ? 'bg-emerald-950/50 border-emerald-400/50 opacity-70'
                      : active
                        ? 'bg-amber-400/20 border-amber-400'
                        : 'bg-[#051435] border-sky-400/20 hover:border-sky-300'
                  }`}
                >
                  <button
                    type="button"
                    disabled={done}
                    onClick={() => setSelectedLeft(p.id)}
                    className="flex-1 text-left font-bold text-white cursor-pointer"
                  >
                    {p.leftEs}
                  </button>
                  <ClickTranslate es="HY" hy={p.leftHy} onOpen={onTranslationOpened} className="text-[11px] font-mono text-sky-300 px-1.5 py-0.5 rounded bg-white/5" />
                </div>
              );
            })}
          </div>

          <div className="space-y-2.5">
            {rightList.map((p) => {
              const done = matchedIds.includes(p.id);
              return (
                <div
                  key={p.id}
                  className={`p-3.5 rounded-xl border flex items-center justify-between gap-2 transition-all ${
                    done
                      ? 'bg-emerald-950/50 border-emerald-400/50 opacity-70'
                      : 'bg-[#051435] border-indigo-400/30 hover:border-amber-400'
                  }`}
                >
                  <button
                    type="button"
                    disabled={done}
                    onClick={() => handleRightClick(p.id)}
                    className="flex-1 text-left font-semibold text-sky-100 cursor-pointer"
                  >
                    {p.rightEs}
                  </button>
                  <ClickTranslate es="HY" hy={p.rightHy} onOpen={onTranslationOpened} className="text-[11px] font-mono text-sky-300 px-1.5 py-0.5 rounded bg-white/5" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// 18. Memoria de palabras (brief study countdown -> recall selection)
const MemoriaPalabrasGame: React.FC<Omit<GameComponentProps, 'gameId'>> = ({
  playerName,
  soundEnabled,
  onSaveRecord,
  onTranslationOpened,
}) => {
  const [level, setLevel] = useState<'A1' | 'A2' | 'B1' | 'B2'>('A1');
  const [phase, setPhase] = useState<'study' | 'recall' | 'result'>('study');
  const [countdown, setCountdown] = useState(10);
  const [seed, setSeed] = useState(0);

  const { targets, options } = useMemo(() => {
    const pool = shuffle(WORD_MEMORY_POOLS[level]);
    const count = level === 'A1' ? 5 : level === 'A2' ? 6 : 7;
    const t = pool.slice(0, count);
    const distractors = pool.slice(count, count + 5);
    return { targets: t, options: shuffle([...t, ...distractors]) };
  }, [level, seed]);

  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => {
    if (phase !== 'study') return;
    if (countdown <= 0) {
      setPhase('recall');
      return;
    }
    const t = window.setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => window.clearTimeout(t);
  }, [phase, countdown]);

  const restart = (l = level) => {
    setLevel(l);
    setSeed((s) => s + 1);
    setPhase('study');
    setCountdown(10);
    setSelected([]);
  };

  const toggleWord = (es: string) => {
    setSelected((prev) => (prev.includes(es) ? prev.filter((x) => x !== es) : [...prev, es]));
  };

  const evaluate = () => {
    const targetSet = new Set(targets.map((t) => t.es));
    const hits = selected.filter((w) => targetSet.has(w)).length;
    const misses = selected.filter((w) => !targetSet.has(w)).length;
    const score = Math.max(0, hits * 100 - misses * 40);
    setPhase('result');
    playTone(hits === targets.length && misses === 0 ? 'win' : 'ok', soundEnabled);
    onSaveRecord(
      createRecord({
        playerName,
        gameId: 'memoria-palabras',
        gameTitle: 'Memoria de palabras',
        mode: 'solo',
        score,
        correct: hits,
        wrong: misses,
        streak: hits,
        durationSec: 25,
        level,
      }),
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {(['A1', 'A2', 'B1', 'B2'] as const).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => restart(l)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                level === l ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-200'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => restart()} className="px-3 py-1.5 rounded-xl bg-white/10 text-xs text-white cursor-pointer">
          Reiniciar
        </button>
      </div>

      <div className="p-6 rounded-2xl bg-[#092052] border border-sky-400/25 space-y-5">
        {phase === 'study' && (
          <>
            <div className="flex items-center justify-between">
              <div className="font-display font-bold text-white text-lg">
                Memoriza estas {targets.length} palabras en español
              </div>
              <div className="font-mono text-2xl font-bold text-amber-300 tabular-nums">{countdown}s</div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {targets.map((w) => (
                <div key={w.es} className="p-4 rounded-xl bg-[#051435] border border-amber-400/35 text-center">
                  <ClickTranslate es={w.es} hy={w.hy} onOpen={onTranslationOpened} className="font-display font-bold text-xl text-white text-center w-full" />
                </div>
              ))}
            </div>
            <button type="button" onClick={() => setPhase('recall')} className="px-5 py-2.5 rounded-xl bg-sky-400 text-slate-950 font-bold cursor-pointer">
              ¡Ya las recuerdo! Pasar al test
            </button>
          </>
        )}

        {phase === 'recall' && (
          <>
            <div className="font-display font-bold text-white text-lg">
              Marca las {targets.length} palabras que acabas de ver ({selected.length} seleccionadas)
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {options.map((w) => {
                const isSel = selected.includes(w.es);
                return (
                  <button
                    key={w.es}
                    type="button"
                    onClick={() => toggleWord(w.es)}
                    className={`p-4 rounded-xl border font-display font-bold text-base cursor-pointer transition-all ${
                      isSel ? 'bg-amber-400 text-slate-950 border-amber-200' : 'bg-[#051435] text-white border-sky-400/25 hover:border-sky-300'
                    }`}
                  >
                    {w.es}
                  </button>
                );
              })}
            </div>
            <button type="button" onClick={evaluate} className="px-6 py-3 rounded-xl bg-amber-400 text-slate-950 font-bold cursor-pointer">
              Comprobar memoria
            </button>
          </>
        )}

        {phase === 'result' && (
          <div className="space-y-4">
            <div className="font-display font-bold text-xl text-amber-300">
              Resultado: {selected.filter((w) => targets.some((t) => t.es === w)).length} / {targets.length} recordadas
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {targets.map((t) => {
                const got = selected.includes(t.es);
                return (
                  <div
                    key={t.es}
                    className={`p-3 rounded-xl border ${got ? 'bg-emerald-950/60 border-emerald-400' : 'bg-rose-950/60 border-rose-400'}`}
                  >
                    <ClickTranslate es={t.es} hy={t.hy} onOpen={onTranslationOpened} className="font-bold text-white" />
                  </div>
                );
              })}
            </div>
            <button type="button" onClick={() => restart()} className="px-5 py-2.5 rounded-xl bg-amber-400 text-slate-950 font-bold cursor-pointer">
              Nueva serie
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// 19. Ordena la historia
const OrdenaHistoriaGame: React.FC<Omit<GameComponentProps, 'gameId'>> = ({
  playerName,
  soundEnabled,
  onSaveRecord,
  onTranslationOpened,
}) => {
  const [storyIdx, setStoryIdx] = useState(0);
  const story = STORY_ORDER_PUZZLES[storyIdx];
  const [order, setOrder] = useState(() => shuffle(story.steps));
  const [checked, setChecked] = useState(false);

  const loadStory = (i: number) => {
    setStoryIdx(i);
    setOrder(shuffle(STORY_ORDER_PUZZLES[i].steps));
    setChecked(false);
  };

  const move = (idx: number, dir: -1 | 1) => {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= order.length) return;
    const copy = [...order];
    [copy[idx], copy[nextIdx]] = [copy[nextIdx], copy[idx]];
    setOrder(copy);
    setChecked(false);
  };

  const verify = () => {
    setChecked(true);
    const hits = order.filter((st, idx) => st.id === story.steps[idx].id).length;
    const perfect = hits === story.steps.length;
    playTone(perfect ? 'win' : 'err', soundEnabled);
    if (perfect) {
      onSaveRecord(
        createRecord({
          playerName,
          gameId: 'ordena-historia',
          gameTitle: `Ordena la historia · ${story.title}`,
          mode: 'solo',
          score: story.steps.length * 100,
          correct: story.steps.length,
          wrong: 0,
          streak: story.steps.length,
          durationSec: 45,
          level: story.level,
        }),
      );
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {STORY_ORDER_PUZZLES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => loadStory(i)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
              i === storyIdx ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-200'
            }`}
          >
            {s.title} ({s.level})
          </button>
        ))}
      </div>

      <div className="p-6 rounded-2xl bg-[#092052] border border-sky-400/25 space-y-4">
        <ClickTranslate es={story.title} hy={story.hyTitle} onOpen={onTranslationOpened} className="font-display font-bold text-xl text-white" />
        <div className="space-y-2.5">
          {order.map((step, i) => {
            const isRightPos = checked && step.id === story.steps[i].id;
            const isWrongPos = checked && step.id !== story.steps[i].id;
            return (
              <div
                key={step.id}
                className={`p-3.5 rounded-xl border flex items-center gap-3 ${
                  isRightPos
                    ? 'bg-emerald-950/55 border-emerald-400'
                    : isWrongPos
                      ? 'bg-rose-950/55 border-rose-400'
                      : 'bg-[#051435] border-sky-400/25'
                }`}
              >
                <span className="w-7 h-7 rounded-lg bg-sky-500/20 text-amber-300 font-mono font-bold text-sm flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <div className="flex-1">
                  <ClickTranslate es={step.es} hy={step.hy} onOpen={onTranslationOpened} showAudio className="text-white text-sm sm:text-base" />
                </div>
                <div className="flex flex-col gap-1 shrink-0">
                  <button
                    type="button"
                    disabled={i === 0}
                    onClick={() => move(i, -1)}
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-25 cursor-pointer"
                  >
                    <ArrowUp className="w-4 h-4 text-white" />
                  </button>
                  <button
                    type="button"
                    disabled={i === order.length - 1}
                    onClick={() => move(i, 1)}
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-25 cursor-pointer"
                  >
                    <ArrowDown className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex justify-end gap-3">
          <button type="button" onClick={() => loadStory(storyIdx)} className="px-4 py-2.5 rounded-xl bg-white/10 text-white text-sm cursor-pointer">
            Desordenar
          </button>
          <button type="button" onClick={verify} className="px-6 py-2.5 rounded-xl bg-amber-400 text-slate-950 font-bold text-sm cursor-pointer">
            Comprobar orden
          </button>
        </div>
      </div>
    </div>
  );
};

// 20. Trabalenguas (TTS + stopwatch + self evaluation)
const TrabalenguasGame: React.FC<Omit<GameComponentProps, 'gameId'>> = ({
  playerName,
  soundEnabled,
  onSaveRecord,
  onTranslationOpened,
}) => {
  const [idx, setIdx] = useState(0);
  const item = TRABALENGUAS_ITEMS[idx];
  const [running, setRunning] = useState(false);
  const [ms, setMs] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);

  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => setMs((m) => m + 100), 100);
    return () => window.clearInterval(t);
  }, [running]);

  const stopAndScore = () => {
    setRunning(false);
    const sec = ms / 1000;
    const underTarget = sec > 0.5 && sec <= item.targetSec;
    playTone(underTarget ? 'win' : 'ok', soundEnabled);
    setCompletedCount((c) => c + 1);
    onSaveRecord(
      createRecord({
        playerName,
        gameId: 'trabalenguas',
        gameTitle: `Trabalenguas · ${item.title}`,
        mode: 'solo',
        score: underTarget ? 150 : 90,
        correct: 1,
        wrong: 0,
        streak: completedCount + 1,
        durationSec: Math.max(1, Math.round(sec)),
        level: item.level,
      }),
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {TRABALENGUAS_ITEMS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setIdx(i);
              setRunning(false);
              setMs(0);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
              i === idx ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-200'
            }`}
          >
            {t.title} ({t.level})
          </button>
        ))}
      </div>

      <div className="p-6 rounded-2xl bg-[#092052] border border-sky-400/25 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-sky-300">
          <span>Sonido clave: <strong className="text-amber-300">{item.focusSound}</strong></span>
          <span className="font-mono">Objetivo: ≤ {item.targetSec}s</span>
        </div>

        <div className="p-5 rounded-xl bg-[#051435] border border-sky-400/25">
          <ClickTranslate es={item.text} hy={item.hyText} onOpen={onTranslationOpened} className="font-display font-bold text-xl sm:text-2xl text-white leading-relaxed" />
        </div>

        <div className="p-3.5 rounded-xl bg-indigo-950/60 border border-sky-400/20 text-sm">
          <ClickTranslate es={`Consejo: ${item.tip}`} hy={item.hyTip} onOpen={onTranslationOpened} className="text-sky-100" />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => speakSpanish(item.text, 0.72)} className="px-4 py-2.5 rounded-xl bg-sky-500/20 text-sky-200 text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer">
              <Volume2 className="w-4 h-4" /> Escuchar lento
            </button>
            <button type="button" onClick={() => speakSpanish(item.text, 1.05)} className="px-4 py-2.5 rounded-xl bg-sky-500/20 text-sky-200 text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer">
              <Volume2 className="w-4 h-4" /> Velocidad real
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-2xl font-bold text-amber-300 tabular-nums">{(ms / 1000).toFixed(1)}s</span>
            {!running ? (
              <button
                type="button"
                onClick={() => {
                  setMs(0);
                  setRunning(true);
                }}
                className="px-5 py-2.5 rounded-xl bg-amber-400 text-slate-950 font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" /> Cronometrarme
              </button>
            ) : (
              <button
                type="button"
                onClick={stopAndScore}
                className="px-5 py-2.5 rounded-xl bg-rose-500 text-white font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Square className="w-4 h-4 fill-current" /> ¡Lo dije!
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// 21. Legacy Classic: La silla azul
const SillaAzulGame: React.FC<Omit<GameComponentProps, 'gameId'>> = ({
  playerName,
  soundEnabled,
  onSaveRecord,
  onTranslationOpened,
}) => {
  const rounds = LEGACY_GAMES.sillaAzul;
  const [roundIdx, setRoundIdx] = useState(0);
  const [chosenSide, setChosenSide] = useState<'A' | 'B' | null>(null);
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState('');
  const [errors, setErrors] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [msg, setMsg] = useState<{ ok: boolean; es: string; hy: string } | null>(null);
  const [done, setDone] = useState(false);

  const round = rounds[roundIdx];
  const items = chosenSide === 'A' ? round.itemsA : chosenSide === 'B' ? round.itemsB : [];
  const curr = items[idx];

  const reset = (rIdx = roundIdx) => {
    setRoundIdx(rIdx);
    setChosenSide(null);
    setIdx(0);
    setInput('');
    setErrors(0);
    setCorrect(0);
    setMsg(null);
    setDone(false);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!curr || done) return;
    const ok = matchesSpanishAnswer(input, curr.answer);
    const nextCorrect = ok ? correct + 1 : correct;
    const nextErrors = ok ? errors : errors + 1;
    setCorrect(nextCorrect);
    setErrors(nextErrors);
    playTone(ok ? 'ok' : 'err', soundEnabled);
    setMsg({
      ok,
      es: ok ? `¡Acierto! ${curr.answer}` : `Fallo (${nextErrors}/2). Era: ${curr.answer}`,
      hy: `${curr.hyAnswer}`,
    });
    setInput('');
    if (nextErrors >= 2 || idx + 1 >= items.length) {
      setDone(true);
      onSaveRecord(
        createRecord({
          playerName,
          gameId: 'silla-azul',
          gameTitle: `La silla azul · ${round.title}`,
          mode: 'solo',
          score: nextCorrect * 100,
          correct: nextCorrect,
          wrong: nextErrors,
          streak: nextCorrect,
          durationSec: 45,
          level: 'Original',
          won: nextErrors < 2,
        }),
      );
    } else {
      setIdx((i) => i + 1);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {rounds.map((r, i) => (
          <button
            key={r.id}
            type="button"
            onClick={() => reset(i)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
              i === roundIdx ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-200'
            }`}
          >
            {r.title}
          </button>
        ))}
      </div>

      <div className="p-6 rounded-2xl bg-[#092052] border border-sky-400/25 space-y-5">
        {!chosenSide ? (
          <div className="text-center space-y-4">
            <ClickTranslate es={round.title} hy={round.hyTitle} onOpen={onTranslationOpened} className="font-display font-bold text-2xl text-white text-center w-full" />
            <p className="text-sm text-sky-200">Elige tu letra para defender la silla azul (máximo 2 fallos):</p>
            <div className="flex justify-center gap-6">
              {(['A', 'B'] as const).map((side, i) => (
                <button
                  key={side}
                  type="button"
                  onClick={() => setChosenSide(side)}
                  className="w-24 h-24 rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-700 hover:from-amber-400 hover:to-amber-500 hover:text-slate-950 text-white font-display font-black text-4xl border border-sky-300/50 cursor-pointer transition-all"
                >
                  {round.letters[i]}
                </button>
              ))}
            </div>
          </div>
        ) : done ? (
          <div className="text-center space-y-4">
            <Trophy className="w-12 h-12 text-amber-400 mx-auto" />
            <div className="font-display font-bold text-2xl text-white">
              {errors < 2 ? '¡Conservas tu plaza en Pasapalabra!' : 'Has acumulado 2 fallos en La silla azul'}
            </div>
            <div className="text-sky-200 tabular-nums">{correct} aciertos · {errors} fallos</div>
            <button type="button" onClick={() => reset()} className="px-5 py-3 rounded-xl bg-amber-400 text-slate-950 font-bold cursor-pointer">
              Volver a jugar
            </button>
          </div>
        ) : curr ? (
          <div className="space-y-4">
            <div className="flex justify-between text-sm font-mono">
              <span className="text-amber-300 font-bold">Letra {curr.letter} · Pregunta {idx + 1}/{items.length}</span>
              <span className="text-rose-300">Fallos: {errors}/2</span>
            </div>
            <ClickTranslate es={curr.definition} hy={curr.hyDefinition} onOpen={onTranslationOpened} showAudio className="text-xl text-white font-medium" />
            <form onSubmit={submit} className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Palabra que empieza por ${curr.letter}...`}
                className="flex-1 px-4 py-3 rounded-xl bg-[#051332] border border-sky-400/35 text-white focus:outline-none focus:border-amber-400"
              />
              <button type="submit" className="px-6 py-3 rounded-xl bg-amber-400 text-slate-950 font-bold cursor-pointer">
                Responder
              </button>
            </form>
            {msg && (
              <div className={`p-3 rounded-xl border ${msg.ok ? 'bg-emerald-950/60 border-emerald-400/40' : 'bg-rose-950/60 border-rose-400/40'}`}>
                <ClickTranslate es={msg.es} hy={msg.hy} onOpen={onTranslationOpened} className="font-bold text-white text-sm" />
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
};

// 22. Legacy + P3 Classic: La pista musical
const PistaMusicalGame: React.FC<Omit<GameComponentProps, 'gameId'>> = ({
  playerName,
  soundEnabled,
  onSaveRecord,
  onTranslationOpened,
}) => {
  const [seed, setSeed] = useState(0);
  const tracks = useMemo(
    () => shuffleAnswers([...PISTA_MUSICAL_P3, ...LEGACY_GAMES.pistaMusical], 'options'),
    [seed],
  );
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);

  const curr = tracks[idx];
  const choose = (optId: string, isCorrect: boolean) => {
    if (picked) return;
    setPicked(optId);
    if (isCorrect) {
      setScore((s) => s + 150);
      setCorrect((c) => c + 1);
      playTone('ok', soundEnabled);
    } else {
      setWrong((w) => w + 1);
      playTone('err', soundEnabled);
    }
  };

  const next = () => {
    if (idx + 1 >= tracks.length) {
      onSaveRecord(
        createRecord({
          playerName,
          gameId: 'pista-musical',
          gameTitle: 'La pista musical',
          mode: 'solo',
          score,
          correct,
          wrong,
          streak: correct,
          durationSec: 60,
          level: 'Original',
        }),
      );
      setSeed((s) => s + 1);
      setIdx(0);
      setPicked(null);
      setScore(0);
      setCorrect(0);
      setWrong(0);
      return;
    }
    setIdx((i) => i + 1);
    setPicked(null);
  };

  return (
    <div className="p-6 rounded-2xl bg-[#092052] border border-sky-400/25 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="inline-flex items-center gap-1.5 text-amber-300 font-bold">
          <Music className="w-4 h-4" /> Pista {idx + 1}/{tracks.length} · Año {curr.year} · {curr.timecode}
        </span>
        <span className="font-mono text-sky-200 font-bold">{score} pts</span>
      </div>

      <div className="aspect-video max-w-xl mx-auto rounded-xl overflow-hidden border border-sky-400/30 bg-black">
        <iframe
          key={curr.id}
          src={`https://www.youtube.com/embed/${curr.youtubeId}?start=${curr.startSec}&end=${curr.endSec}&rel=0`}
          title="La pista musical"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
        />
      </div>

      <ClickTranslate es={curr.clueEs} hy={curr.clueHy} onOpen={onTranslationOpened} className="text-lg font-medium text-white" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {curr.options.map((opt) => {
          let cls = 'bg-[#051435] border-sky-400/25 hover:border-amber-400';
          if (picked) {
            if (opt.isCorrect) cls = 'bg-emerald-950/65 border-emerald-400';
            else if (picked === opt.id) cls = 'bg-rose-950/65 border-rose-400';
          }
          return (
            <div key={opt.id} className={`p-3.5 rounded-xl border flex items-center justify-between gap-2 ${cls}`}>
              <button type="button" disabled={!!picked} onClick={() => choose(opt.id, opt.isCorrect)} className="flex-1 text-left font-bold text-white cursor-pointer">
                {opt.text}
              </button>
              <ClickTranslate es="HY" hy={opt.hy} onOpen={onTranslationOpened} className="text-[11px] font-mono text-sky-300 px-1.5 py-0.5 rounded bg-white/5" />
            </div>
          );
        })}
      </div>

      {picked && (
        <div className="p-4 rounded-xl bg-[#051435] border border-amber-400/35 flex flex-wrap items-center justify-between gap-3">
          <ClickTranslate es={curr.explanation} hy={curr.hyExplanation} onOpen={onTranslationOpened} className="text-sm text-slate-200" />
          <button type="button" onClick={next} className="px-5 py-2.5 rounded-xl bg-sky-400 text-slate-950 font-bold cursor-pointer">
            {idx + 1 >= tracks.length ? 'Guardar y reiniciar' : 'Siguiente pista →'}
          </button>
        </div>
      )}
    </div>
  );
};

// Generic Legacy Quiz Runner (Millonario, Sinónimos y antónimos, Escucha y responde, Comprensión auditiva)
const LegacyQuizGame: React.FC<
  Omit<GameComponentProps, 'gameId'> & {
    gameKey: string;
    title: string;
    questions: QuizQuestionLegacy[];
    audioFocus?: boolean;
  }
> = ({ gameKey, title, questions, audioFocus, playerName, soundEnabled, onSaveRecord, onTranslationOpened }) => {
  const [seed, setSeed] = useState(0);
  const list = useMemo(() => shuffleAnswers(shuffle(questions).slice(0, 12), 'options'), [questions, seed]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [done, setDone] = useState(false);

  const curr = list[idx];

  const choose = (optId: string, isCorrect: boolean) => {
    if (picked) return;
    setPicked(optId);
    if (isCorrect) {
      setScore((s) => s + 100);
      setCorrect((c) => c + 1);
      playTone('ok', soundEnabled);
    } else {
      setWrong((w) => w + 1);
      playTone('err', soundEnabled);
    }
  };

  const next = () => {
    if (idx + 1 >= list.length) {
      setDone(true);
      onSaveRecord(
        createRecord({
          playerName,
          gameId: gameKey,
          gameTitle: title,
          mode: 'solo',
          score,
          correct,
          wrong,
          streak: correct,
          durationSec: 60,
          level: 'Original',
        }),
      );
      return;
    }
    setIdx((i) => i + 1);
    setPicked(null);
  };

  if (done) {
    return (
      <div className="p-8 rounded-2xl bg-[#092052] border border-amber-400/40 text-center space-y-4">
        <Trophy className="w-12 h-12 text-amber-400 mx-auto" />
        <h3 className="font-display font-bold text-2xl text-white">¡{title} completado!</h3>
        <div className="text-sky-200 tabular-nums">{score} puntos · {correct} aciertos · {wrong} fallos</div>
        <button
          type="button"
          onClick={() => {
            setSeed((s) => s + 1);
            setIdx(0);
            setPicked(null);
            setScore(0);
            setCorrect(0);
            setWrong(0);
            setDone(false);
          }}
          className="px-5 py-3 rounded-xl bg-amber-400 text-slate-950 font-bold cursor-pointer"
        >
          Jugar otra vez
        </button>
      </div>
    );
  }
  if (!curr) return null;

  return (
    <div className="p-6 rounded-2xl bg-[#092052] border border-sky-400/25 space-y-5">
      <div className="flex justify-between text-sm font-mono text-sky-200 tabular-nums">
        <span>{curr.topic || title} · {idx + 1}/{list.length}</span>
        <span className="text-amber-300 font-bold">{score} pts</span>
      </div>

      {curr.youtubeId && curr.startSec !== undefined && (
        <div className="aspect-video max-w-xl mx-auto rounded-xl overflow-hidden border border-sky-400/30 bg-black">
          <iframe
            key={curr.id}
            src={`https://www.youtube.com/embed/${curr.youtubeId}?start=${curr.startSec}&end=${curr.endSec || curr.startSec + 25}&rel=0`}
            title={title}
            allowFullScreen
            className="w-full h-full"
          />
        </div>
      )}

      <div className="p-5 rounded-xl bg-[#051435] border border-sky-400/25 space-y-3">
        {audioFocus && (
          <button
            type="button"
            onClick={() => speakSpanish(curr.prompt || curr.statement || '', 0.9)}
            className="px-4 py-2 rounded-xl bg-sky-500 text-slate-950 font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
          >
            <Volume2 className="w-4 h-4" /> Escuchar pregunta
          </button>
        )}
        <ClickTranslate es={curr.prompt || curr.statement || ''} hy={curr.hyPrompt || curr.hyStatement || ''} onOpen={onTranslationOpened} showAudio={!audioFocus} className="text-lg sm:text-xl font-bold text-white" />
        {curr.transcriptSnippet && (
          <div className="p-3 rounded-lg bg-[#081d4b] border border-sky-400/20 text-xs">
            <ClickTranslate es={`Fragmento: «${curr.transcriptSnippet}»`} hy={curr.hyTranscriptSnippet || ''} onOpen={onTranslationOpened} className="text-sky-200 italic" />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {(curr.options || []).map((opt) => {
          let cls = 'bg-[#051435] border-sky-400/25 hover:border-amber-400';
          if (picked) {
            if (opt.isCorrect) cls = 'bg-emerald-950/65 border-emerald-400';
            else if (picked === opt.id) cls = 'bg-rose-950/65 border-rose-400';
          }
          return (
            <div key={opt.id} className={`p-3.5 rounded-xl border flex items-center justify-between gap-2 ${cls}`}>
              <button type="button" disabled={!!picked} onClick={() => choose(opt.id, opt.isCorrect)} className="flex-1 text-left font-bold text-white cursor-pointer">
                {opt.text}
              </button>
              <ClickTranslate es="HY" hy={opt.hy} onOpen={onTranslationOpened} className="text-[11px] font-mono text-sky-300 px-1.5 py-0.5 rounded bg-white/5" />
            </div>
          );
        })}
      </div>

      {picked && (
        <div className="p-4 rounded-xl bg-[#051435] border border-amber-400/35 flex flex-wrap items-center justify-between gap-3">
          <ClickTranslate es={curr.explanation} hy={curr.hyExplanation} onOpen={onTranslationOpened} className="text-sm text-slate-200" />
          <button type="button" onClick={next} className="px-5 py-2.5 rounded-xl bg-sky-400 text-slate-950 font-bold cursor-pointer">
            Siguiente →
          </button>
        </div>
      )}
    </div>
  );
};

export const GamesPlayB: React.FC<GameComponentProps> = (props) => {
  switch (props.gameId) {
    case 'adivinanzas':
      return <AdivinanzasGame {...props} />;
    case 'verdadero-falso':
      return <VerdaderoFalsoGame {...props} />;
    case 'gran-concurso':
      return <GranConcursoGame {...props} />;
    case 'contrarreloj':
      return <ContrarrelojGame {...props} />;
    case 'adivina-numero':
      return <AdivinaNumeroGame {...props} />;
    case 'desafio-matematico':
      return <DesafioMatematicoGame {...props} />;
    case 'encuentra-pareja':
      return <EncuentraParejaGame {...props} />;
    case 'memoria-palabras':
      return <MemoriaPalabrasGame {...props} />;
    case 'ordena-historia':
      return <OrdenaHistoriaGame {...props} />;
    case 'trabalenguas':
      return <TrabalenguasGame {...props} />;
    case 'silla-azul':
      return <SillaAzulGame {...props} />;
    case 'pista-musical':
      return <PistaMusicalGame {...props} />;
    case 'millonario':
      return <LegacyQuizGame {...props} gameKey="millonario" title="¿Quién quiere ser millonario?" questions={LEGACY_GAMES.millonario} />;
    case 'sinonimos-antonimos':
      return <LegacyQuizGame {...props} gameKey="sinonimos-antonimos" title="Sinónimos y antónimos" questions={LEGACY_GAMES.sinonimosAntonimos} />;
    case 'escucha-responde':
      return <LegacyQuizGame {...props} gameKey="escucha-responde" title="Escucha y responde" questions={LEGACY_GAMES.escuchaYResponde} audioFocus />;
    case 'comprension-auditiva':
      return <LegacyQuizGame {...props} gameKey="comprension-auditiva" title="Comprensión auditiva" questions={LEGACY_GAMES.comprensionAuditiva} />;
    default:
      return (
        <div className="p-6 rounded-2xl bg-[#092052] text-slate-300 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-400" /> Selecciona un juego del catálogo.
        </div>
      );
  }
};
