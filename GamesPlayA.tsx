import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Trophy,
  Volume2,
  XCircle,
} from 'lucide-react';
import { ALL_ROSCOS } from './RoscoGame';
import {
  ANAGRAM_ITEMS,
  CHAIN_DICTIONARY,
  CLUE_WORD_ITEMS,
  COMMON_LINK_ITEMS,
  CROSSWORD_PUZZLES,
  FILL_BLANK_NEW,
  INTRUSO_NEW,
  SOPA_EXTRA_BOARDS,
  VISUAL_MEMORY_DECKS,
} from './dataIntellectualGames';
import { LEGACY_GAMES } from './dataLegacyGames';
import { SPANISH_HY_DICT } from './dataVocabLegacy';
import { ClickTranslate } from './ClickTranslate';
import { createRecord, matchesSpanishAnswer, normalizeSpanish, playTone, speakSpanish } from './storage';
import type { GameRecord, SopaBoard } from './types';

export interface GameComponentProps {
  gameId: string;
  playerName: string;
  soundEnabled: boolean;
  onSaveRecord: (record: GameRecord) => void;
  onTranslationOpened: () => void;
  onBack: () => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const LevelBar: React.FC<{
  level: string;
  onChange: (l: string) => void;
  levels?: string[];
}> = ({ level, onChange, levels = ['Todos', 'A1', 'A2', 'B1', 'B2'] }) => (
  <div className="flex items-center gap-1 bg-[#051332] p-1 rounded-xl border border-sky-400/20">
    {levels.map((l) => (
      <button
        key={l}
        type="button"
        onClick={() => onChange(l)}
        className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
          level === l ? 'bg-amber-400 text-slate-950' : 'text-slate-300 hover:bg-white/10'
        }`}
      >
        {l}
      </button>
    ))}
  </div>
);

// 1. Adivina la palabra (uses all 84 Roscos definitions!)
const AdivinaPalabraGame: React.FC<Omit<GameComponentProps, 'gameId'>> = ({
  playerName,
  soundEnabled,
  onSaveRecord,
  onTranslationOpened,
}) => {
  const [level, setLevel] = useState('Todos');
  const [seed, setSeed] = useState(0);
  const questions = useMemo(() => {
    const pool = ALL_ROSCOS.filter((r) => level === 'Todos' || r.level === level).flatMap((r) =>
      r.items.map((it) => ({ ...it, roscoLevel: r.level })),
    );
    return shuffle(pool).slice(0, 12);
  }, [level, seed]);

  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState('');
  const [hintLevel, setHintLevel] = useState(0);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [result, setResult] = useState<{ ok: boolean; es: string; hy: string } | null>(null);
  const [done, setDone] = useState(false);

  const reset = (nextLevel = level) => {
    setLevel(nextLevel);
    setSeed((s) => s + 1);
    setIdx(0);
    setInput('');
    setHintLevel(0);
    setScore(0);
    setCorrect(0);
    setWrong(0);
    setStreak(0);
    setBestStreak(0);
    setResult(null);
    setDone(false);
  };

  const curr = questions[idx];

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!curr || result) return;
    const ok = matchesSpanishAnswer(input, curr.answer, curr.acceptedAnswers || []);
    if (ok) {
      const pts = Math.max(40, 100 - hintLevel * 20);
      setScore((s) => s + pts);
      setCorrect((c) => c + 1);
      setStreak((st) => {
        const ns = st + 1;
        setBestStreak((b) => Math.max(b, ns));
        return ns;
      });
      playTone('ok', soundEnabled);
      setResult({ ok: true, es: `¡Correcto! ${curr.answer}`, hy: `Ճիշտ է։ ${curr.hyAnswer}` });
    } else {
      setWrong((w) => w + 1);
      setStreak(0);
      playTone('err', soundEnabled);
      setResult({ ok: false, es: `Respuesta correcta: ${curr.answer}`, hy: `Ճիշտ պատասխանը՝ ${curr.hyAnswer}` });
    }
  };

  const handleNext = () => {
    if (idx + 1 >= questions.length) {
      setDone(true);
      playTone('win', soundEnabled);
      onSaveRecord(
        createRecord({
          playerName,
          gameId: 'adivina-palabra',
          gameTitle: 'Adivina la palabra',
          mode: 'solo',
          score,
          correct,
          wrong,
          streak: bestStreak,
          durationSec: 60,
          level,
        }),
      );
      return;
    }
    setIdx((i) => i + 1);
    setInput('');
    setHintLevel(0);
    setResult(null);
  };

  if (done) {
    return (
      <div className="p-8 rounded-2xl bg-[#092052] border border-amber-400/40 text-center space-y-4">
        <Trophy className="w-12 h-12 text-amber-400 mx-auto" />
        <h3 className="font-display font-bold text-2xl text-white">¡Ronda completada!</h3>
        <div className="text-sky-200 tabular-nums">
          {score} puntos · {correct} aciertos · {wrong} fallos · Mejor racha x{bestStreak}
        </div>
        <button
          type="button"
          onClick={() => reset()}
          className="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold inline-flex items-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> Jugar con nuevas palabras
        </button>
      </div>
    );
  }

  if (!curr) return null;
  const maskedHint =
    hintLevel === 0
      ? ''
      : curr.answer
          .split('')
          .map((ch, i) => (ch === ' ' ? ' ' : i < hintLevel ? ch : '·'))
          .join('');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LevelBar level={level} onChange={(l) => reset(l)} />
        <div className="text-sm font-mono text-sky-200 tabular-nums">
          {idx + 1}/{questions.length} · <span className="text-amber-300 font-bold">{score} pts</span>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-[#092052] border border-sky-400/25 space-y-4">
        <div className="flex items-center justify-between text-xs text-sky-300">
          <span>
            {curr.mode} <strong className="text-amber-300">{curr.letter}</strong> · {curr.answer.length} letras
          </span>
          <button
            type="button"
            onClick={() => speakSpanish(curr.definition)}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>

        <ClickTranslate
          es={curr.definition}
          hy={curr.hyDefinition}
          onOpen={onTranslationOpened}
          className="text-lg sm:text-xl font-medium text-white leading-relaxed"
        />

        {maskedHint && (
          <div className="font-mono tracking-[0.25em] text-lg text-amber-300 bg-[#051332] px-4 py-2 rounded-xl inline-block">
            {maskedHint}
          </div>
        )}

        <form onSubmit={handleCheck} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={!!result}
            placeholder="Escribe la palabra en español..."
            className="flex-1 px-4 py-3 rounded-xl bg-[#051332] border border-sky-400/35 text-white text-base focus:outline-none focus:border-amber-400"
          />
          {!result ? (
            <>
              <button
                type="submit"
                className="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold cursor-pointer"
              >
                Comprobar
              </button>
              <button
                type="button"
                onClick={() => setHintLevel((h) => Math.min(curr.answer.length - 1, h + 1))}
                className="px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Lightbulb className="w-4 h-4" /> Pista
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="px-6 py-3 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold cursor-pointer"
            >
              Siguiente →
            </button>
          )}
        </form>

        {result && (
          <div
            className={`p-4 rounded-xl border ${
              result.ok ? 'bg-emerald-950/60 border-emerald-400/45' : 'bg-rose-950/60 border-rose-400/45'
            }`}
          >
            <ClickTranslate es={result.es} hy={result.hy} onOpen={onTranslationOpened} className="font-bold text-white" />
          </div>
        )}
      </div>
    </div>
  );
};

// 2. Una pista, una palabra
const UnaPistaGame: React.FC<Omit<GameComponentProps, 'gameId'>> = ({
  playerName,
  soundEnabled,
  onSaveRecord,
  onTranslationOpened,
}) => {
  const [level, setLevel] = useState('Todos');
  const [seed, setSeed] = useState(0);
  const items = useMemo(
    () => shuffle(CLUE_WORD_ITEMS.filter((i) => level === 'Todos' || i.level === level)).slice(0, 10),
    [level, seed],
  );

  const [idx, setIdx] = useState(0);
  const [cluesShown, setCluesShown] = useState(1);
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; es: string; hy: string } | null>(null);
  const [done, setDone] = useState(false);

  const reset = (l = level) => {
    setLevel(l);
    setSeed((s) => s + 1);
    setIdx(0);
    setCluesShown(1);
    setInput('');
    setScore(0);
    setCorrect(0);
    setWrong(0);
    setFeedback(null);
    setDone(false);
  };

  const curr = items[idx];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!curr || feedback) return;
    const ok = matchesSpanishAnswer(input, curr.answer);
    if (ok) {
      const pts = cluesShown === 1 ? 150 : cluesShown === 2 ? 100 : 60;
      setScore((s) => s + pts);
      setCorrect((c) => c + 1);
      playTone('ok', soundEnabled);
      setFeedback({ ok: true, es: `¡Excelente! (+${pts} pts) ${curr.answer}`, hy: `Գերազանց է։ ${curr.hyAnswer}` });
    } else if (cluesShown < curr.clues.length) {
      setCluesShown((c) => c + 1);
      playTone('pass', soundEnabled);
      setInput('');
    } else {
      setWrong((w) => w + 1);
      playTone('err', soundEnabled);
      setFeedback({ ok: false, es: `La palabra era: ${curr.answer}`, hy: `Բառն էր՝ ${curr.hyAnswer}` });
    }
  };

  const next = () => {
    if (idx + 1 >= items.length) {
      setDone(true);
      onSaveRecord(
        createRecord({
          playerName,
          gameId: 'una-pista',
          gameTitle: 'Una pista, una palabra',
          mode: 'solo',
          score,
          correct,
          wrong,
          streak: correct,
          durationSec: 60,
          level,
        }),
      );
      return;
    }
    setIdx((i) => i + 1);
    setCluesShown(1);
    setInput('');
    setFeedback(null);
  };

  if (done) {
    return (
      <div className="p-8 rounded-2xl bg-[#092052] border border-amber-400/40 text-center space-y-4">
        <Trophy className="w-12 h-12 text-amber-400 mx-auto" />
        <h3 className="font-display font-bold text-2xl text-white">¡Partida terminada!</h3>
        <div className="text-sky-200 tabular-nums">
          {score} puntos · {correct} aciertos · {wrong} fallos
        </div>
        <button
          type="button"
          onClick={() => reset()}
          className="px-5 py-3 rounded-xl bg-amber-400 text-slate-950 font-bold inline-flex items-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> Volver a jugar
        </button>
      </div>
    );
  }
  if (!curr) return null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LevelBar level={level} onChange={(l) => reset(l)} />
        <div className="text-sm font-mono text-sky-200 tabular-nums">
          Palabra {idx + 1}/{items.length} · <span className="text-amber-300 font-bold">{score} pts</span>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-[#092052] border border-sky-400/25 space-y-4">
        <div className="text-xs text-sky-300">
          Nivel {curr.level} · Cuantas menos pistas uses, más puntos sumas (150 / 100 / 60 pts)
        </div>
        <div className="space-y-2.5">
          {curr.clues.slice(0, cluesShown).map((cl, i) => (
            <div key={i} className="p-3.5 rounded-xl bg-[#051435] border border-sky-400/25">
              <div className="text-[11px] font-mono text-amber-300 mb-1">Pista {i + 1}</div>
              <ClickTranslate es={cl.es} hy={cl.hy} onOpen={onTranslationOpened} showAudio className="text-white text-base" />
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={!!feedback}
            placeholder="Adivina la palabra..."
            className="flex-1 px-4 py-3 rounded-xl bg-[#051332] border border-sky-400/35 text-white focus:outline-none focus:border-amber-400"
          />
          {!feedback ? (
            <>
              <button type="submit" className="px-5 py-3 rounded-xl bg-amber-400 text-slate-950 font-bold cursor-pointer">
                Responder
              </button>
              {cluesShown < curr.clues.length && (
                <button
                  type="button"
                  onClick={() => setCluesShown((c) => c + 1)}
                  className="px-4 py-3 rounded-xl bg-indigo-600 text-white font-semibold cursor-pointer"
                >
                  Otra pista
                </button>
              )}
            </>
          ) : (
            <button type="button" onClick={next} className="px-6 py-3 rounded-xl bg-sky-400 text-slate-950 font-bold cursor-pointer">
              Siguiente →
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

// 3. Palabras encadenadas
const PalabrasEncadenadasGame: React.FC<Omit<GameComponentProps, 'gameId'>> = ({
  playerName,
  soundEnabled,
  onSaveRecord,
  onTranslationOpened,
}) => {
  const [vsCpu, setVsCpu] = useState(true);
  const [chain, setChain] = useState<{ word: string; hy: string; by: string }[]>([
    { word: 'español', hy: 'իսպաներեն', by: 'Inicio' },
  ]);
  const [input, setInput] = useState('');
  const [timeLeft, setTimeLeft] = useState(90);
  const [msg, setMsg] = useState<{ es: string; hy: string; ok: boolean } | null>(null);
  const [finished, setFinished] = useState(false);

  const lastWord = chain[chain.length - 1].word;
  const neededLetter = normalizeSpanish(lastWord).slice(-1);

  const validVocabMap = useMemo(() => {
    const map = new Map<string, string>();
    CHAIN_DICTIONARY.forEach((c) => map.set(normalizeSpanish(c.word), c.hy));
    Object.entries(SPANISH_HY_DICT).forEach(([k, v]) => {
      const nk = normalizeSpanish(k);
      if (nk.length >= 3 && !nk.includes(' ')) map.set(nk, v);
    });
    ALL_ROSCOS.forEach((r) => r.items.forEach((it) => map.set(normalizeSpanish(it.answer), it.hyAnswer)));
    return map;
  }, []);

  useEffect(() => {
    if (finished) return;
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
  }, [finished]);

  const restart = (cpuMode = vsCpu) => {
    setVsCpu(cpuMode);
    const starter = CHAIN_DICTIONARY[Math.floor(Math.random() * CHAIN_DICTIONARY.length)];
    setChain([{ word: starter.word, hy: starter.hy, by: 'Inicio' }]);
    setInput('');
    setTimeLeft(90);
    setMsg(null);
    setFinished(false);
  };

  const finishAndSave = () => {
    setFinished(true);
    const playerWords = chain.filter((c) => c.by === playerName).length;
    onSaveRecord(
      createRecord({
        playerName,
        gameId: 'encadenadas',
        gameTitle: 'Palabras encadenadas',
        mode: vsCpu ? 'vs_cpu' : 'solo',
        opponentName: vsCpu ? 'Ordenador' : undefined,
        score: playerWords * 50,
        correct: playerWords,
        wrong: 0,
        streak: playerWords,
        durationSec: 90 - timeLeft,
        level: 'A2-B2',
        won: playerWords >= 5,
      }),
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (finished) return;
    const cleaned = normalizeSpanish(input);
    if (cleaned.length < 2) return;
    if (cleaned[0] !== neededLetter) {
      playTone('err', soundEnabled);
      setMsg({
        ok: false,
        es: `Debe empezar por la letra «${neededLetter.toUpperCase()}» (última letra de «${lastWord}»).`,
        hy: `Բառը պետք է սկսվի «${neededLetter.toUpperCase()}» տառով։`,
      });
      return;
    }
    if (chain.some((c) => normalizeSpanish(c.word) === cleaned)) {
      playTone('err', soundEnabled);
      setMsg({ ok: false, es: 'Esa palabra ya se ha usado en esta cadena.', hy: 'Այդ բառն արդեն օգտագործվել է այս շղթայում։' });
      return;
    }
    const hy = validVocabMap.get(cleaned) || 'Ընդունված իսպաներեն բառ';
    const nextChain = [...chain, { word: input.trim(), hy, by: playerName }];
    playTone('ok', soundEnabled);
    setInput('');
    setMsg({ ok: true, es: `¡Bien enlazada! «${input.trim()}»`, hy: `Հիանալի է՝ ${hy}` });

    if (vsCpu) {
      const cpuNeed = cleaned.slice(-1);
      const used = new Set(nextChain.map((c) => normalizeSpanish(c.word)));
      const candidate = CHAIN_DICTIONARY.find((d) => normalizeSpanish(d.word).startsWith(cpuNeed) && !used.has(normalizeSpanish(d.word)));
      if (candidate) {
        setChain([...nextChain, { word: candidate.word, hy: candidate.hy, by: 'Ordenador' }]);
      } else {
        setChain(nextChain);
        setMsg({
          ok: true,
          es: '¡El ordenador no encontró palabra! Sigue tú o finaliza para guardar tu récord.',
          hy: 'Համակարգիչը բառ չգտավ։ Շարունակիր կամ ավարտիր՝ ռեկորդը պահելու համար։',
        });
      }
    } else {
      setChain(nextChain);
    }
  };

  const suggestions = useMemo(() => {
    const used = new Set(chain.map((c) => normalizeSpanish(c.word)));
    return CHAIN_DICTIONARY.filter((c) => normalizeSpanish(c.word).startsWith(neededLetter) && !used.has(normalizeSpanish(c.word))).slice(0, 3);
  }, [chain, neededLetter]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => restart(true)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${vsCpu ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-200'}`}
          >
            Contra el ordenador
          </button>
          <button
            type="button"
            onClick={() => restart(false)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${!vsCpu ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-200'}`}
          >
            Cadena libre
          </button>
        </div>
        <div className="flex items-center gap-3 text-sm font-mono tabular-nums">
          <span className="text-amber-300 font-bold inline-flex items-center gap-1">
            <Clock className="w-4 h-4" /> {timeLeft}s
          </span>
          <span className="text-sky-200">{chain.length - 1} enlaces</span>
          {!finished && (
            <button type="button" onClick={finishAndSave} className="px-3 py-1 rounded-lg bg-sky-500 text-slate-950 font-bold text-xs cursor-pointer">
              Guardar puntuación
            </button>
          )}
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-[#092052] border border-sky-400/25 space-y-4">
        <div className="text-center space-y-1">
          <div className="text-xs text-sky-300">Última palabra de la cadena</div>
          <div className="font-display font-extrabold text-3xl text-white">
            {lastWord.slice(0, -1)}
            <span className="text-amber-400 underline">{lastWord.slice(-1)}</span>
          </div>
          <div className="text-xs text-slate-300">
            Tu siguiente palabra debe empezar por <strong className="text-amber-300 uppercase">{neededLetter}</strong>
          </div>
        </div>

        {!finished ? (
          <form onSubmit={handleSubmit} className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Escribe una palabra que empiece por ${neededLetter.toUpperCase()}...`}
              className="flex-1 px-4 py-3 rounded-xl bg-[#051332] border border-sky-400/35 text-white focus:outline-none focus:border-amber-400"
            />
            <button type="submit" className="px-5 py-3 rounded-xl bg-amber-400 text-slate-950 font-bold cursor-pointer">
              Encadenar
            </button>
          </form>
        ) : (
          <div className="text-center space-y-3 py-3">
            <div className="font-display font-bold text-xl text-amber-300">¡Tiempo completado! Cadena de {chain.length} palabras.</div>
            <button type="button" onClick={() => restart()} className="px-5 py-2.5 rounded-xl bg-amber-400 text-slate-950 font-bold cursor-pointer">
              Nueva cadena
            </button>
          </div>
        )}

        {msg && (
          <div className={`p-3 rounded-xl border text-sm ${msg.ok ? 'bg-emerald-950/50 border-emerald-400/35' : 'bg-rose-950/50 border-rose-400/35'}`}>
            <ClickTranslate es={msg.es} hy={msg.hy} onOpen={onTranslationOpened} className="text-white" />
          </div>
        )}

        {suggestions.length > 0 && !finished && (
          <div className="text-xs text-slate-300 flex flex-wrap items-center gap-2">
            <span>Ideas si te bloqueas:</span>
            {suggestions.map((s) => (
              <button
                key={s.word}
                type="button"
                onClick={() => setInput(s.word)}
                className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-sky-500/30 text-sky-200 cursor-pointer"
              >
                {s.word}
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-2 pt-3 border-t border-sky-400/15">
          {chain.map((c, i) => (
            <div key={`${c.word}-${i}`} className="px-3 py-1.5 rounded-xl bg-[#051435] border border-sky-400/20 text-sm">
              <ClickTranslate es={c.word} hy={`${c.hy} (${c.by})`} onOpen={onTranslationOpened} className="font-semibold text-white" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// 4. Sopa de letras (All legacy + Programa 3 boards, interactive 10x10 word search)
const GRID_SIZE = 10;
const LETTERS_ES = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';

function buildSopaGrid(board: SopaBoard): {
  grid: string[][];
  placements: Record<string, { r: number; c: number }[]>;
} {
  const grid: string[][] = Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(''));
  const placements: Record<string, { r: number; c: number }[]> = {};
  const dirs = [
    [0, 1],
    [1, 0],
    [1, 1],
  ];

  board.words.forEach((wObj) => {
    const clean = normalizeSpanish(wObj.word).replace(/\s+/g, '').toUpperCase();
    if (clean.length > GRID_SIZE) return;
    let placed = false;
    for (let attempt = 0; attempt < 120 && !placed; attempt++) {
      const [dr, dc] = dirs[attempt % dirs.length];
      const r0 = Math.floor(Math.random() * (dr === 0 ? GRID_SIZE : GRID_SIZE - clean.length + 1));
      const c0 = Math.floor(Math.random() * (dc === 0 ? GRID_SIZE : GRID_SIZE - clean.length + 1));
      let fits = true;
      for (let i = 0; i < clean.length; i++) {
        const ch = grid[r0 + dr * i][c0 + dc * i];
        if (ch !== '' && ch !== clean[i]) {
          fits = false;
          break;
        }
      }
      if (fits) {
        const coords: { r: number; c: number }[] = [];
        for (let i = 0; i < clean.length; i++) {
          const r = r0 + dr * i;
          const c = c0 + dc * i;
          grid[r][c] = clean[i];
          coords.push({ r, c });
        }
        placements[clean] = coords;
        placed = true;
      }
    }
  });

  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (!grid[r][c]) {
        grid[r][c] = LETTERS_ES[Math.floor(Math.random() * LETTERS_ES.length)];
      }
    }
  }
  return { grid, placements };
}

const SopaDeLetrasGame: React.FC<Omit<GameComponentProps, 'gameId'>> = ({
  playerName,
  soundEnabled,
  onSaveRecord,
  onTranslationOpened,
}) => {
  const boards = useMemo(() => [...SOPA_EXTRA_BOARDS, ...LEGACY_GAMES.sopaDeLetras], []);
  const [boardIdx, setBoardIdx] = useState(0);
  const [seed, setSeed] = useState(0);
  const board = boards[boardIdx];

  const { grid, placements } = useMemo(() => buildSopaGrid(board), [board, seed]);
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [startCell, setStartCell] = useState<{ r: number; c: number } | null>(null);
  const [hintCell, setHintCell] = useState<string | null>(null);

  const selectBoard = (i: number) => {
    setBoardIdx(i);
    setSeed((s) => s + 1);
    setFoundWords([]);
    setStartCell(null);
    setHintCell(null);
  };

  const foundCellSet = useMemo(() => {
    const set = new Set<string>();
    foundWords.forEach((w) => {
      (placements[w] || []).forEach((pt) => set.add(`${pt.r}-${pt.c}`));
    });
    return set;
  }, [foundWords, placements]);

  const handleCellClick = (r: number, c: number) => {
    if (!startCell) {
      setStartCell({ r, c });
      return;
    }
    if (startCell.r === r && startCell.c === c) {
      setStartCell(null);
      return;
    }
    const dr = Math.sign(r - startCell.r);
    const dc = Math.sign(c - startCell.c);
    const distR = Math.abs(r - startCell.r);
    const distC = Math.abs(c - startCell.c);
    if (distR !== 0 && distC !== 0 && distR !== distC) {
      setStartCell({ r, c });
      return;
    }
    const steps = Math.max(distR, distC);
    let str = '';
    for (let i = 0; i <= steps; i++) {
      str += grid[startCell.r + dr * i][startCell.c + dc * i];
    }
    const rev = str.split('').reverse().join('');
    const matched = Object.keys(placements).find((k) => !foundWords.includes(k) && (k === str || k === rev));
    if (matched) {
      const next = [...foundWords, matched];
      setFoundWords(next);
      setHintCell(null);
      playTone(next.length === Object.keys(placements).length ? 'win' : 'ok', soundEnabled);
      if (next.length === Object.keys(placements).length) {
        onSaveRecord(
          createRecord({
            playerName,
            gameId: 'sopa-letras',
            gameTitle: `Sopa de letras · ${board.title}`,
            mode: 'solo',
            score: next.length * 100,
            correct: next.length,
            wrong: 0,
            streak: next.length,
            durationSec: 60,
            level: board.level || 'A2',
          }),
        );
      }
    } else {
      playTone('err', soundEnabled);
    }
    setStartCell(null);
  };

  const showHint = () => {
    const missing = Object.keys(placements).find((k) => !foundWords.includes(k));
    if (missing && placements[missing]?.[0]) {
      const pt = placements[missing][0];
      setHintCell(`${pt.r}-${pt.c}`);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {boards.map((b, i) => (
          <button
            key={b.id}
            type="button"
            onClick={() => selectBoard(i)}
            className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
              i === boardIdx ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-200 hover:bg-white/20'
            }`}
          >
            {b.title}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 p-4 sm:p-5 rounded-2xl bg-[#092052] border border-sky-400/25">
          <div className="flex items-center justify-between mb-3">
            <ClickTranslate es={board.title} hy={board.hyTitle} onOpen={onTranslationOpened} className="font-display font-bold text-white" />
            <div className="flex items-center gap-2">
              <button type="button" onClick={showHint} className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold cursor-pointer">
                Pista
              </button>
              <button type="button" onClick={() => selectBoard(boardIdx)} className="px-3 py-1.5 rounded-lg bg-white/10 text-white text-xs cursor-pointer">
                Mezclar
              </button>
            </div>
          </div>
          <p className="text-xs text-sky-300 mb-3">
            Haz clic en la primera letra y luego en la última letra de cada palabra oculta.
          </p>
          <div className="grid grid-cols-10 gap-1 sm:gap-1.5 max-w-[460px] mx-auto select-none">
            {grid.map((row, r) =>
              row.map((ch, c) => {
                const key = `${r}-${c}`;
                const isFound = foundCellSet.has(key);
                const isStart = startCell?.r === r && startCell?.c === c;
                const isHint = hintCell === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleCellClick(r, c)}
                    className={`aspect-square rounded-lg font-display font-bold text-sm sm:text-base flex items-center justify-center cursor-pointer transition-all ${
                      isStart
                        ? 'bg-amber-400 text-slate-950 scale-105'
                        : isFound
                          ? 'bg-emerald-500 text-slate-950'
                          : isHint
                            ? 'bg-indigo-500 text-white ring-2 ring-amber-300'
                            : 'bg-[#051435] hover:bg-sky-500/30 text-white border border-sky-400/15'
                    }`}
                  >
                    {ch}
                  </button>
                );
              }),
            )}
          </div>
        </div>

        <div className="lg:col-span-5 p-5 rounded-2xl bg-[#081c48] border border-sky-400/20 space-y-3">
          <div className="text-sm font-bold text-amber-300 tabular-nums">
            Palabras encontradas: {foundWords.length} / {Object.keys(placements).length}
          </div>
          <div className="space-y-2">
            {board.words.map((w) => {
              const clean = normalizeSpanish(w.word).replace(/\s+/g, '').toUpperCase();
              if (!placements[clean]) return null;
              const isDone = foundWords.includes(clean);
              return (
                <div
                  key={w.word}
                  className={`p-3 rounded-xl border ${
                    isDone ? 'bg-emerald-950/45 border-emerald-400/40' : 'bg-[#051435] border-sky-400/15'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <ClickTranslate
                      es={isDone ? w.word : `${w.word[0]}${'·'.repeat(Math.max(1, w.word.length - 1))} (${w.word.length})`}
                      hy={w.hy}
                      onOpen={onTranslationOpened}
                      className={`font-display font-bold ${isDone ? 'text-emerald-300 line-through' : 'text-white'}`}
                    />
                    {isDone && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                  </div>
                  <ClickTranslate es={w.clue} hy={w.hyClue} onOpen={onTranslationOpened} className="text-xs text-slate-300 mt-1" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// 5. Palabras cruzadas (Verified 5 interactive crosswords)
const CrosswordGame: React.FC<Omit<GameComponentProps, 'gameId'>> = ({
  playerName,
  soundEnabled,
  onSaveRecord,
  onTranslationOpened,
}) => {
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const puzzle = CROSSWORD_PUZZLES[puzzleIdx];
  const [values, setValues] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const cellMap = useMemo(() => {
    const map = new Map<string, { answer: string; num?: number }>();
    puzzle.entries.forEach((e) => {
      for (let i = 0; i < e.answer.length; i++) {
        const r = e.dir === 'V' ? e.row + i : e.row;
        const c = e.dir === 'H' ? e.col + i : e.col;
        const key = `${r}-${c}`;
        const prev = map.get(key);
        map.set(key, { answer: e.answer[i].toUpperCase(), num: i === 0 ? e.num : prev?.num });
      }
    });
    return map;
  }, [puzzle]);

  const selectPuzzle = (idx: number) => {
    setPuzzleIdx(idx);
    setValues({});
    setChecked(false);
  };

  const handleCheck = () => {
    setChecked(true);
    let ok = 0;
    cellMap.forEach((cell, key) => {
      if ((values[key] || '').toUpperCase() === cell.answer) ok++;
    });
    const allCorrect = ok === cellMap.size;
    playTone(allCorrect ? 'win' : 'ok', soundEnabled);
    if (allCorrect) {
      onSaveRecord(
        createRecord({
          playerName,
          gameId: 'palabras-cruzadas',
          gameTitle: `Palabras cruzadas · ${puzzle.title}`,
          mode: 'solo',
          score: puzzle.entries.length * 100,
          correct: puzzle.entries.length,
          wrong: 0,
          streak: puzzle.entries.length,
          durationSec: 90,
          level: puzzle.level,
        }),
      );
    }
  };

  const revealOne = () => {
    for (const [key, cell] of cellMap.entries()) {
      if ((values[key] || '').toUpperCase() !== cell.answer) {
        setValues((prev) => ({ ...prev, [key]: cell.answer }));
        return;
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {CROSSWORD_PUZZLES.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => selectPuzzle(i)}
            className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
              i === puzzleIdx ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-200'
            }`}
          >
            {p.title} ({p.level})
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-6 p-5 rounded-2xl bg-[#092052] border border-sky-400/25 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <ClickTranslate es={puzzle.title} hy={puzzle.hyTitle} onOpen={onTranslationOpened} className="font-display font-bold text-white" />
            <div className="flex gap-2">
              <button type="button" onClick={revealOne} className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold cursor-pointer">
                Pista letra
              </button>
              <button type="button" onClick={handleCheck} className="px-3.5 py-1.5 rounded-lg bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer">
                Comprobar
              </button>
            </div>
          </div>

          <div
            className="grid gap-1 mx-auto max-w-[400px]"
            style={{ gridTemplateColumns: `repeat(${puzzle.cols}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: puzzle.rows }).map((_, r) =>
              Array.from({ length: puzzle.cols }).map((__, c) => {
                const key = `${r}-${c}`;
                const cell = cellMap.get(key);
                if (!cell) {
                  return <div key={key} className="aspect-square rounded-md bg-[#04102b]/60" />;
                }
                const val = (values[key] || '').toUpperCase();
                const isRight = checked && val === cell.answer;
                const isWrong = checked && val !== '' && val !== cell.answer;
                return (
                  <div
                    key={key}
                    className={`relative aspect-square rounded-md border ${
                      isRight
                        ? 'bg-emerald-500/25 border-emerald-400'
                        : isWrong
                          ? 'bg-rose-500/25 border-rose-400'
                          : 'bg-[#051435] border-sky-400/40'
                    }`}
                  >
                    {cell.num && (
                      <span className="absolute top-0.5 left-1 text-[9px] font-mono text-amber-300 pointer-events-none">
                        {cell.num}
                      </span>
                    )}
                    <input
                      type="text"
                      maxLength={1}
                      value={val}
                      onChange={(e) => {
                        setChecked(false);
                        setValues((prev) => ({ ...prev, [key]: e.target.value.slice(-1).toUpperCase() }));
                      }}
                      className="w-full h-full bg-transparent text-center font-display font-bold text-white text-base sm:text-lg uppercase focus:outline-none focus:bg-sky-500/20 rounded-md"
                    />
                  </div>
                );
              }),
            )}
          </div>
        </div>

        <div className="lg:col-span-6 p-5 rounded-2xl bg-[#081c48] border border-sky-400/20 space-y-3">
          <h3 className="font-display font-bold text-amber-300 text-base">Pistas (Horizontal y Vertical)</h3>
          <div className="space-y-2.5">
            {puzzle.entries.map((e) => (
              <div key={`${e.num}-${e.dir}`} className="p-3 rounded-xl bg-[#051435] border border-sky-400/15">
                <div className="text-xs font-mono text-sky-300 mb-0.5">
                  {e.num} · {e.dir === 'H' ? 'Horizontal' : 'Vertical'} ({e.answer.length} letras)
                </div>
                <ClickTranslate es={e.clue} hy={e.hyClue} onOpen={onTranslationOpened} className="text-sm text-white" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// 6. Memoria visual
const VisualMemoryGame: React.FC<Omit<GameComponentProps, 'gameId'>> = ({
  playerName,
  soundEnabled,
  onSaveRecord,
  onTranslationOpened,
}) => {
  const [deckIdx, setDeckIdx] = useState(0);
  const deck = VISUAL_MEMORY_DECKS[deckIdx];
  const [cards, setCards] = useState<{ uid: string; pairId: string; symbol: string; es: string; hy: string }[]>([]);
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);

  const initDeck = (idx: number) => {
    setDeckIdx(idx);
    const chosen = VISUAL_MEMORY_DECKS[idx];
    const doubled = chosen.items.flatMap((it) => [
      { uid: `${it.id}-a`, pairId: it.id, symbol: it.symbol, es: it.es, hy: it.hy },
      { uid: `${it.id}-b`, pairId: it.id, symbol: it.symbol, es: it.es, hy: it.hy },
    ]);
    setCards(shuffle(doubled));
    setFlipped([]);
    setMatched([]);
    setMoves(0);
  };

  useEffect(() => {
    initDeck(0);
  }, []);

  const handleFlip = (uid: string) => {
    if (flipped.length === 2 || flipped.includes(uid)) return;
    const card = cards.find((c) => c.uid === uid);
    if (!card || matched.includes(card.pairId)) return;

    const next = [...flipped, uid];
    setFlipped(next);
    if (next.length === 2) {
      setMoves((m) => m + 1);
      const [c1, c2] = next.map((id) => cards.find((c) => c.uid === id)!);
      if (c1.pairId === c2.pairId) {
        const nextMatched = [...matched, c1.pairId];
        setMatched(nextMatched);
        setFlipped([]);
        playTone(nextMatched.length === deck.items.length ? 'win' : 'ok', soundEnabled);
        if (nextMatched.length === deck.items.length) {
          onSaveRecord(
            createRecord({
              playerName,
              gameId: 'memoria-visual',
              gameTitle: `Memoria visual · ${deck.title}`,
              mode: 'solo',
              score: Math.max(100, 600 - moves * 15),
              correct: deck.items.length,
              wrong: Math.max(0, moves - deck.items.length),
              streak: deck.items.length,
              durationSec: 45,
              level: deck.level,
            }),
          );
        }
      } else {
        playTone('pass', soundEnabled);
        window.setTimeout(() => setFlipped([]), 750);
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {VISUAL_MEMORY_DECKS.map((d, i) => (
            <button
              key={d.id}
              type="button"
              onClick={() => initDeck(i)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                i === deckIdx ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-200'
              }`}
            >
              {d.title}
            </button>
          ))}
        </div>
        <div className="text-sm font-mono text-sky-200 tabular-nums">
          Parejas: {matched.length}/{deck.items.length} · Intentos: {moves}
        </div>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {cards.map((card) => {
          const isUp = flipped.includes(card.uid) || matched.includes(card.pairId);
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleFlip(card.uid)}
              className={`min-h-[112px] p-3 rounded-2xl border flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                matched.includes(card.pairId)
                  ? 'bg-emerald-950/50 border-emerald-400/50'
                  : isUp
                    ? 'bg-[#123682] border-amber-400'
                    : 'bg-[#081d4b] hover:bg-[#0e2a6b] border-sky-400/25'
              }`}
            >
              {isUp ? (
                <>
                  <span className="text-3xl">{card.symbol}</span>
                  <span className="font-display font-bold text-white text-sm text-center">{card.es}</span>
                </>
              ) : (
                <Sparkles className="w-6 h-6 text-sky-400/50" />
              )}
            </button>
          );
        })}
      </div>

      {matched.length > 0 && (
        <div className="p-4 rounded-2xl bg-[#081c48] border border-sky-400/20 space-y-2">
          <div className="text-xs text-sky-300">Vocabulario descubierto (clic para armenio):</div>
          <div className="flex flex-wrap gap-2">
            {deck.items
              .filter((it) => matched.includes(it.id))
              .map((it) => (
                <div key={it.id} className="px-3 py-1.5 rounded-xl bg-[#051435] border border-sky-400/20 text-sm">
                  <ClickTranslate es={`${it.symbol} ${it.es}`} hy={it.hy} onOpen={onTranslationOpened} className="text-white font-semibold" />
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

// 7. ¿Qué tienen en común?
const CommonLinkGame: React.FC<Omit<GameComponentProps, 'gameId'>> = ({
  playerName,
  soundEnabled,
  onSaveRecord,
  onTranslationOpened,
}) => {
  const [level, setLevel] = useState('Todos');
  const [seed, setSeed] = useState(0);
  const items = useMemo(
    () => shuffle(COMMON_LINK_ITEMS.filter((i) => level === 'Todos' || i.level === level)),
    [level, seed],
  );
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [done, setDone] = useState(false);

  const reset = (l = level) => {
    setLevel(l);
    setSeed((s) => s + 1);
    setIdx(0);
    setPicked(null);
    setScore(0);
    setCorrect(0);
    setWrong(0);
    setDone(false);
  };

  const curr = items[idx];

  const choose = (optIdx: number) => {
    if (picked !== null || !curr) return;
    setPicked(optIdx);
    const ok = curr.options[optIdx].correct;
    if (ok) {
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
          gameId: 'que-tienen-comun',
          gameTitle: '¿Qué tienen en común?',
          mode: 'solo',
          score,
          correct,
          wrong,
          streak: correct,
          durationSec: 50,
          level,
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
        <h3 className="font-display font-bold text-2xl text-white">¡Reto superado!</h3>
        <div className="text-sky-200 tabular-nums">{score} puntos · {correct} aciertos · {wrong} fallos</div>
        <button type="button" onClick={() => reset()} className="px-5 py-3 rounded-xl bg-amber-400 text-slate-950 font-bold cursor-pointer">
          Jugar otra vez
        </button>
      </div>
    );
  }
  if (!curr) return null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LevelBar level={level} onChange={(l) => reset(l)} />
        <div className="text-sm font-mono text-sky-200 tabular-nums">
          {idx + 1}/{items.length} · <span className="text-amber-300 font-bold">{score} pts</span>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-[#092052] border border-sky-400/25 space-y-5">
        <div className="text-xs text-sky-300">¿Qué une a estas cuatro palabras? (Haz clic en cada palabra para armenio)</div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {curr.words.map((w) => (
            <div key={w.es} className="p-3.5 rounded-xl bg-[#051435] border border-sky-400/30 text-center">
              <ClickTranslate es={w.es} hy={w.hy} onOpen={onTranslationOpened} className="font-display font-bold text-white text-base text-center w-full" />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {curr.options.map((opt, i) => {
            const isPicked = picked === i;
            let cls = 'bg-[#06163a] border-sky-400/25 hover:border-amber-400';
            if (picked !== null) {
              if (opt.correct) cls = 'bg-emerald-950/65 border-emerald-400';
              else if (isPicked) cls = 'bg-rose-950/65 border-rose-400';
            }
            return (
              <div key={opt.es} className={`p-3.5 rounded-xl border transition-colors ${cls}`}>
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    disabled={picked !== null}
                    onClick={() => choose(i)}
                    className="flex-1 text-left font-semibold text-white cursor-pointer"
                  >
                    {opt.es}
                  </button>
                  <ClickTranslate es="HY" hy={opt.hy} onOpen={onTranslationOpened} className="text-[11px] font-mono text-sky-300 px-1.5 py-0.5 rounded bg-white/5" />
                </div>
              </div>
            );
          })}
        </div>

        {picked !== null && (
          <div className="p-4 rounded-xl bg-[#051435] border border-amber-400/35 flex flex-wrap items-center justify-between gap-3">
            <ClickTranslate es={curr.explanation} hy={curr.hyExplanation} onOpen={onTranslationOpened} className="text-sm text-slate-200" />
            <button type="button" onClick={next} className="px-5 py-2.5 rounded-xl bg-sky-400 text-slate-950 font-bold text-sm cursor-pointer">
              Siguiente →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// 8. El intruso (combines INTRUSO_NEW + LEGACY_GAMES.elIntruso)
const IntrusoGame: React.FC<Omit<GameComponentProps, 'gameId'>> = ({
  playerName,
  soundEnabled,
  onSaveRecord,
  onTranslationOpened,
}) => {
  const [level, setLevel] = useState('Todos');
  const [seed, setSeed] = useState(0);

  const pool = useMemo(() => {
    const legacyConverted = LEGACY_GAMES.elIntruso.map((q) => ({
      id: q.id,
      level: (q.difficulty as 'A1' | 'A2' | 'B1' | 'B2') || 'B1',
      topic: q.topic || 'Vocabulario general',
      hyTopic: q.hyTopic || 'Ընդհանուր բառապաշար',
      items: (q.options || []).map((o) => ({ es: o.text, hy: o.hy, isIntruder: o.isCorrect })),
      explanation: q.explanation,
      hyExplanation: q.hyExplanation,
    }));
    const all = [...INTRUSO_NEW, ...legacyConverted];
    return shuffle(all.filter((x) => level === 'Todos' || x.level === level)).slice(0, 12);
  }, [level, seed]);

  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [done, setDone] = useState(false);

  const reset = (l = level) => {
    setLevel(l);
    setSeed((s) => s + 1);
    setIdx(0);
    setPicked(null);
    setScore(0);
    setCorrect(0);
    setWrong(0);
    setDone(false);
  };

  const curr = pool[idx];

  const handlePick = (i: number) => {
    if (picked !== null || !curr) return;
    setPicked(i);
    if (curr.items[i].isIntruder) {
      setScore((s) => s + 100);
      setCorrect((c) => c + 1);
      playTone('ok', soundEnabled);
    } else {
      setWrong((w) => w + 1);
      playTone('err', soundEnabled);
    }
  };

  const next = () => {
    if (idx + 1 >= pool.length) {
      setDone(true);
      onSaveRecord(
        createRecord({
          playerName,
          gameId: 'el-intruso',
          gameTitle: 'El intruso',
          mode: 'solo',
          score,
          correct,
          wrong,
          streak: correct,
          durationSec: 50,
          level,
        }),
      );
      return;
    }
    setIdx((x) => x + 1);
    setPicked(null);
  };

  if (done) {
    return (
      <div className="p-8 rounded-2xl bg-[#092052] border border-amber-400/40 text-center space-y-4">
        <Trophy className="w-12 h-12 text-amber-400 mx-auto" />
        <h3 className="font-display font-bold text-2xl text-white">¡Intrusos detectados!</h3>
        <div className="text-sky-200 tabular-nums">{score} puntos · {correct} aciertos · {wrong} fallos</div>
        <button type="button" onClick={() => reset()} className="px-5 py-3 rounded-xl bg-amber-400 text-slate-950 font-bold cursor-pointer">
          Jugar otra vez
        </button>
      </div>
    );
  }
  if (!curr) return null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LevelBar level={level} onChange={(l) => reset(l)} />
        <div className="text-sm font-mono text-sky-200 tabular-nums">
          {idx + 1}/{pool.length} · <span className="text-amber-300 font-bold">{score} pts</span>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-[#092052] border border-sky-400/25 space-y-5">
        <ClickTranslate
          es={`Señala la palabra intrusa · Tema: ${curr.topic}`}
          hy={`Գտիր ավելորդ բառը · Թեմա՝ ${curr.hyTopic}`}
          onOpen={onTranslationOpened}
          className="font-display font-bold text-white text-lg"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {curr.items.map((item, i) => {
            let cls = 'bg-[#051435] border-sky-400/25 hover:border-amber-400';
            if (picked !== null) {
              if (item.isIntruder) cls = 'bg-emerald-950/65 border-emerald-400';
              else if (picked === i) cls = 'bg-rose-950/65 border-rose-400';
            }
            return (
              <div key={item.es} className={`p-4 rounded-xl border flex items-center justify-between gap-2 ${cls}`}>
                <button
                  type="button"
                  disabled={picked !== null}
                  onClick={() => handlePick(i)}
                  className="flex-1 text-left font-display font-bold text-white text-lg cursor-pointer"
                >
                  {item.es}
                </button>
                <ClickTranslate es="HY" hy={item.hy} onOpen={onTranslationOpened} className="text-[11px] font-mono text-sky-300 px-1.5 py-0.5 rounded bg-white/5" />
              </div>
            );
          })}
        </div>

        {picked !== null && (
          <div className="p-4 rounded-xl bg-[#051435] border border-amber-400/35 flex flex-wrap items-center justify-between gap-3">
            <ClickTranslate es={curr.explanation} hy={curr.hyExplanation} onOpen={onTranslationOpened} className="text-sm text-slate-200" />
            <button type="button" onClick={next} className="px-5 py-2.5 rounded-xl bg-sky-400 text-slate-950 font-bold text-sm cursor-pointer">
              Siguiente →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// 9. Ordena las letras
const AnagramGame: React.FC<Omit<GameComponentProps, 'gameId'>> = ({
  playerName,
  soundEnabled,
  onSaveRecord,
  onTranslationOpened,
}) => {
  const [level, setLevel] = useState('Todos');
  const [seed, setSeed] = useState(0);
  const items = useMemo(
    () => shuffle(ANAGRAM_ITEMS.filter((i) => level === 'Todos' || i.level === level)).slice(0, 10),
    [level, seed],
  );
  const [idx, setIdx] = useState(0);
  const [tiles, setTiles] = useState<{ id: number; ch: string }[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [status, setStatus] = useState<'idle' | 'ok' | 'err'>('idle');
  const [done, setDone] = useState(false);

  const curr = items[idx];

  useEffect(() => {
    if (!curr) return;
    const raw = curr.word.toUpperCase().split('').map((ch, i) => ({ id: i, ch }));
    let mixed = shuffle(raw);
    if (mixed.map((m) => m.ch).join('') === curr.word.toUpperCase()) {
      mixed = [...mixed.slice(1), mixed[0]];
    }
    setTiles(mixed);
    setSelectedIds([]);
    setStatus('idle');
  }, [curr]);

  const reset = (l = level) => {
    setLevel(l);
    setSeed((s) => s + 1);
    setIdx(0);
    setScore(0);
    setCorrect(0);
    setWrong(0);
    setDone(false);
  };

  const builtWord = selectedIds.map((id) => tiles.find((t) => t.id === id)?.ch || '').join('');

  const handleCheck = () => {
    if (!curr || status !== 'idle') return;
    if (matchesSpanishAnswer(builtWord, curr.word)) {
      setStatus('ok');
      setScore((s) => s + 100);
      setCorrect((c) => c + 1);
      playTone('ok', soundEnabled);
    } else {
      setStatus('err');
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
          gameId: 'ordena-letras',
          gameTitle: 'Ordena las letras',
          mode: 'solo',
          score,
          correct,
          wrong,
          streak: correct,
          durationSec: 55,
          level,
        }),
      );
      return;
    }
    setIdx((i) => i + 1);
  };

  if (done) {
    return (
      <div className="p-8 rounded-2xl bg-[#092052] border border-amber-400/40 text-center space-y-4">
        <Trophy className="w-12 h-12 text-amber-400 mx-auto" />
        <h3 className="font-display font-bold text-2xl text-white">¡Anagramas resueltos!</h3>
        <div className="text-sky-200 tabular-nums">{score} puntos · {correct} aciertos · {wrong} fallos</div>
        <button type="button" onClick={() => reset()} className="px-5 py-3 rounded-xl bg-amber-400 text-slate-950 font-bold cursor-pointer">
          Jugar otra vez
        </button>
      </div>
    );
  }
  if (!curr) return null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LevelBar level={level} onChange={(l) => reset(l)} />
        <div className="text-sm font-mono text-sky-200 tabular-nums">
          {idx + 1}/{items.length} · <span className="text-amber-300 font-bold">{score} pts</span>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-[#092052] border border-sky-400/25 space-y-5">
        <ClickTranslate es={curr.clue} hy={curr.hyClue} onOpen={onTranslationOpened} showAudio className="text-lg text-white font-medium" />

        {/* Built word slots */}
        <div className="flex flex-wrap justify-center gap-2 min-h-[56px] p-3 rounded-xl bg-[#051435] border border-sky-400/25">
          {selectedIds.length === 0 ? (
            <span className="text-sm text-slate-400 self-center">Pulsa las letras en orden para formar la palabra</span>
          ) : (
            selectedIds.map((id) => {
              const t = tiles.find((x) => x.id === id);
              return (
                <button
                  key={id}
                  type="button"
                  disabled={status !== 'idle'}
                  onClick={() => setSelectedIds((prev) => prev.filter((x) => x !== id))}
                  className="w-11 h-11 rounded-xl bg-amber-400 text-slate-950 font-display font-extrabold text-xl cursor-pointer"
                >
                  {t?.ch}
                </button>
              );
            })
          )}
        </div>

        {/* Available scrambled tiles */}
        <div className="flex flex-wrap justify-center gap-2">
          {tiles.map((t) => {
            const used = selectedIds.includes(t.id);
            return (
              <button
                key={t.id}
                type="button"
                disabled={used || status !== 'idle'}
                onClick={() => setSelectedIds((prev) => [...prev, t.id])}
                className={`w-12 h-12 rounded-xl font-display font-extrabold text-xl border transition-all cursor-pointer ${
                  used
                    ? 'opacity-25 bg-white/5 border-white/10 text-slate-400'
                    : 'bg-indigo-600 hover:bg-indigo-500 border-sky-300/40 text-white'
                }`}
              >
                {t.ch}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {status === 'idle' ? (
            <>
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="px-4 py-2.5 rounded-xl bg-white/10 text-white text-sm font-semibold cursor-pointer"
              >
                Limpiar
              </button>
              <button
                type="button"
                onClick={handleCheck}
                disabled={selectedIds.length !== curr.word.length}
                className="px-6 py-2.5 rounded-xl bg-amber-400 disabled:opacity-40 text-slate-950 font-bold text-sm cursor-pointer"
              >
                Comprobar palabra
              </button>
            </>
          ) : (
            <div className="w-full space-y-3">
              <div className={`p-4 rounded-xl border ${status === 'ok' ? 'bg-emerald-950/60 border-emerald-400/45' : 'bg-rose-950/60 border-rose-400/45'}`}>
                <ClickTranslate
                  es={status === 'ok' ? `¡Correcto! ${curr.word}` : `La palabra correcta era: ${curr.word}`}
                  hy={curr.hy}
                  onOpen={onTranslationOpened}
                  className="font-bold text-white"
                />
              </div>
              <button type="button" onClick={next} className="px-6 py-2.5 rounded-xl bg-sky-400 text-slate-950 font-bold cursor-pointer">
                Siguiente →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// 10. Completa la frase (combines FILL_BLANK_NEW + LEGACY_GAMES.completaLaFrase)
const CompletaFraseGame: React.FC<Omit<GameComponentProps, 'gameId'>> = ({
  playerName,
  soundEnabled,
  onSaveRecord,
  onTranslationOpened,
}) => {
  const [level, setLevel] = useState('Todos');
  const [seed, setSeed] = useState(0);

  const items = useMemo(() => {
    const legacy = LEGACY_GAMES.completaLaFrase.map((q) => {
      const opts = q.options || [];
      const right = opts.find((o) => o.isCorrect);
      return {
        id: q.id,
        level: (q.difficulty as 'A1' | 'A2' | 'B1' | 'B2') || 'B1',
        sentence: q.prompt || q.sentenceWithBlank || '',
        hySentence: q.hyPrompt || q.hySentenceWithBlank || '',
        answer: right?.text || q.correctText || '',
        hyAnswer: right?.hy || '',
        options: opts.map((o) => ({ es: o.text, hy: o.hy })),
        explanation: q.explanation,
        hyExplanation: q.hyExplanation,
      };
    });
    return shuffle([...FILL_BLANK_NEW, ...legacy].filter((x) => level === 'Todos' || x.level === level)).slice(0, 12);
  }, [level, seed]);

  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [done, setDone] = useState(false);

  const reset = (l = level) => {
    setLevel(l);
    setSeed((s) => s + 1);
    setIdx(0);
    setPicked(null);
    setScore(0);
    setCorrect(0);
    setWrong(0);
    setDone(false);
  };

  const curr = items[idx];

  const handlePick = (es: string) => {
    if (picked !== null || !curr) return;
    setPicked(es);
    if (es === curr.answer) {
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
          gameId: 'completa-frase',
          gameTitle: 'Completa la frase',
          mode: 'solo',
          score,
          correct,
          wrong,
          streak: correct,
          durationSec: 55,
          level,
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
        <h3 className="font-display font-bold text-2xl text-white">¡Frases completadas!</h3>
        <div className="text-sky-200 tabular-nums">{score} puntos · {correct} aciertos · {wrong} fallos</div>
        <button type="button" onClick={() => reset()} className="px-5 py-3 rounded-xl bg-amber-400 text-slate-950 font-bold cursor-pointer">
          Jugar otra vez
        </button>
      </div>
    );
  }
  if (!curr) return null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LevelBar level={level} onChange={(l) => reset(l)} />
        <div className="text-sm font-mono text-sky-200 tabular-nums">
          {idx + 1}/{items.length} · <span className="text-amber-300 font-bold">{score} pts</span>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-[#092052] border border-sky-400/25 space-y-5">
        <ClickTranslate es={curr.sentence} hy={curr.hySentence} onOpen={onTranslationOpened} showAudio className="text-xl font-medium text-white leading-relaxed" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {curr.options.map((opt) => {
            let cls = 'bg-[#051435] border-sky-400/25 hover:border-amber-400';
            if (picked !== null) {
              if (opt.es === curr.answer) cls = 'bg-emerald-950/65 border-emerald-400';
              else if (picked === opt.es) cls = 'bg-rose-950/65 border-rose-400';
            }
            return (
              <div key={opt.es} className={`p-3.5 rounded-xl border flex items-center justify-between gap-2 ${cls}`}>
                <button
                  type="button"
                  disabled={picked !== null}
                  onClick={() => handlePick(opt.es)}
                  className="flex-1 text-left font-bold text-white cursor-pointer"
                >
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
            <button type="button" onClick={next} className="px-5 py-2.5 rounded-xl bg-sky-400 text-slate-950 font-bold text-sm cursor-pointer">
              Siguiente →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export const GamesPlayA: React.FC<GameComponentProps> = (props) => {
  switch (props.gameId) {
    case 'adivina-palabra':
      return <AdivinaPalabraGame {...props} />;
    case 'una-pista':
      return <UnaPistaGame {...props} />;
    case 'encadenadas':
      return <PalabrasEncadenadasGame {...props} />;
    case 'sopa-letras':
      return <SopaDeLetrasGame {...props} />;
    case 'palabras-cruzadas':
      return <CrosswordGame {...props} />;
    case 'memoria-visual':
      return <VisualMemoryGame {...props} />;
    case 'que-tienen-comun':
      return <CommonLinkGame {...props} />;
    case 'el-intruso':
      return <IntrusoGame {...props} />;
    case 'ordena-letras':
      return <AnagramGame {...props} />;
    case 'completa-frase':
      return <CompletaFraseGame {...props} />;
    default:
      return (
        <div className="p-6 rounded-2xl bg-[#092052] text-slate-300 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-amber-400" /> Juego no encontrado.
        </div>
      );
  }
};
