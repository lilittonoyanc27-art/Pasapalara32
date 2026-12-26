import React, { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, GraduationCap, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { CONJUGATION_VERBS, GRAMMAR_MODULES } from './dataGrammarLab';
import { LEGACY_GRAMMAR } from './dataLegacyGames';
import { ClickTranslate } from './ClickTranslate';
import { createRecord, matchesSpanishAnswer, playTone } from './storage';
import { shuffleAnswers } from './shuffle';
import type { GameRecord } from './types';

interface GrammarLabProps {
  playerName: string;
  soundEnabled: boolean;
  onGrammarAnswer: (correct: boolean, record?: GameRecord) => void;
  onTranslationOpened: () => void;
}

export const GrammarLab: React.FC<GrammarLabProps> = ({
  playerName,
  soundEnabled,
  onGrammarAnswer,
  onTranslationOpened,
}) => {
  const [section, setSection] = useState<'modulos' | 'conjugador' | 'fichas'>('modulos');
  const [moduleId, setModuleId] = useState(GRAMMAR_MODULES[0].id);
  // All modules are shuffled together: answers are stored by option index and
  // must stay valid when the user switches modules and comes back.
  const [quizSeed, setQuizSeed] = useState(0);
  const modules = useMemo(
    () => GRAMMAR_MODULES.map((m) => ({ ...m, exercises: shuffleAnswers(m.exercises, 'options') })),
    [quizSeed],
  );
  const activeMod = useMemo(() => modules.find((m) => m.id === moduleId) || modules[0], [modules, moduleId]);

  // Module quiz state
  const [answers, setAnswers] = useState<Record<string, number>>({});

  // Conjugation Trainer state
  const [verbIdx, setVerbIdx] = useState(0);
  const activeVerb = CONJUGATION_VERBS[verbIdx];
  const [conjInputs, setConjInputs] = useState<Record<string, string>>({});
  const [conjChecked, setConjChecked] = useState(false);

  // Legacy 21 sheets state
  const [legacyIdx, setLegacyIdx] = useState(0);
  const legacySheet = LEGACY_GRAMMAR[legacyIdx];

  const handleSelectOption = (exId: string, optIdx: number, isCorrect: boolean) => {
    if (answers[exId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [exId]: optIdx }));
    playTone(isCorrect ? 'ok' : 'err', soundEnabled);
    onGrammarAnswer(isCorrect);
  };

  const checkConjugation = (e: React.FormEvent) => {
    e.preventDefault();
    setConjChecked(true);
    const hits = activeVerb.forms.filter((f) => matchesSpanishAnswer(conjInputs[f.pronoun] || '', f.answer)).length;
    const allOk = hits === activeVerb.forms.length;
    playTone(allOk ? 'win' : 'ok', soundEnabled);
    onGrammarAnswer(
      allOk,
      createRecord({
        playerName,
        gameId: `conj-${activeVerb.infinitive}-${activeVerb.tense}`,
        gameTitle: `Conjugación · ${activeVerb.infinitive} (${activeVerb.tense})`,
        mode: 'solo',
        score: hits * 50,
        correct: hits,
        wrong: activeVerb.forms.length - hits,
        streak: hits,
        durationSec: 40,
        level: 'Gramática',
      }),
    );
  };

  return (
    <div className="space-y-6">
      {/* Header & Section Switcher */}
      <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-[#0c2762] via-[#091f4d] to-[#26165e] border border-sky-400/25 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-amber-300 uppercase tracking-wider">
            12 módulos interactivos + 21 fichas de referencia
          </div>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white mt-1 flex items-center gap-2.5">
            <GraduationCap className="w-7 h-7 text-amber-400" />
            <span>Laboratorio de Gramática</span>
          </h2>
          <ClickTranslate
            es="Practica los tiempos verbales, ser y estar, por y para, pronombres y conjugaciones con explicación inmediata en cada error."
            hy="Մարզիր բայերի ժամանակները, ser և estar, por և para, դերանուններն ու խոնարհումները՝ յուրաքանչյուր սխալի ակնթարթային բացատրությամբ։"
            onOpen={onTranslationOpened}
            className="text-sm text-slate-300 mt-1"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSection('modulos')}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer ${
              section === 'modulos' ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-white'
            }`}
          >
            11 Temas clave
          </button>
          <button
            type="button"
            onClick={() => setSection('conjugador')}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer ${
              section === 'conjugador' ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-white'
            }`}
          >
            <Sparkles className="w-4 h-4" /> Conjugación de verbos
          </button>
          <button
            type="button"
            onClick={() => setSection('fichas')}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer ${
              section === 'fichas' ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" /> 21 Fichas completas
          </button>
        </div>
      </div>

      {/* SECTION 1: 11 Interactive Grammar Modules */}
      {section === 'modulos' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 space-y-2">
            {GRAMMAR_MODULES.map((m) => {
              const active = m.id === activeMod.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setModuleId(m.id)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                    active
                      ? 'bg-[#123682] border-amber-400 text-white'
                      : 'bg-[#081d4b]/80 border-sky-400/20 text-slate-200 hover:bg-[#0d2862]'
                  }`}
                >
                  <div>
                    <div className="font-display font-bold text-sm">{m.title}</div>
                    <div className="text-[11px] text-sky-300">{m.exercises.length} ejercicios interactivos</div>
                  </div>
                  <span className="font-mono text-xs font-bold text-amber-300">{m.level}</span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 space-y-5">
            {/* Grammar Rule Summary */}
            <div className="p-5 rounded-2xl bg-[#081c48]/95 border border-sky-400/25 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <ClickTranslate es={activeMod.title} hy={activeMod.hyTitle} onOpen={onTranslationOpened} className="font-display font-extrabold text-2xl text-white" />
                <span className="font-mono text-xs font-bold text-amber-300">Nivel {activeMod.level}</span>
              </div>
              <div className="p-3 rounded-xl bg-[#051435] border border-amber-400/30 font-mono text-xs sm:text-sm text-amber-200">
                {activeMod.formulaEs}
              </div>
              <ClickTranslate es={activeMod.summaryEs} hy={activeMod.summaryHy} onOpen={onTranslationOpened} className="text-sm text-slate-200 leading-relaxed" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {activeMod.examples.map((ex, i) => (
                  <div key={i} className="p-3 rounded-xl bg-[#051435] border border-sky-400/15">
                    <ClickTranslate es={ex.es} hy={ex.hy} onOpen={onTranslationOpened} showAudio className="text-sm text-sky-100" />
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Exercises with Detailed Error Explanation */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-white text-lg">Práctica interactiva</h3>
                <button
                  type="button"
                  onClick={() => {
                    setAnswers({});
                    setQuizSeed((s) => s + 1);
                  }}
                  className="text-xs text-sky-300 hover:text-amber-300 inline-flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reiniciar respuestas
                </button>
              </div>

              {activeMod.exercises.map((ex, idx) => {
                const picked = answers[ex.id];
                const isAnswered = picked !== undefined;
                const userWasRight = isAnswered && ex.options[picked]?.correct;

                return (
                  <div key={ex.id} className="p-5 rounded-2xl bg-[#081c48]/90 border border-sky-400/25 space-y-3">
                    <ClickTranslate es={`${idx + 1}. ${ex.promptEs}`} hy={ex.promptHy} onOpen={onTranslationOpened} showAudio className="font-bold text-white text-base" />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {ex.options.map((opt, oIdx) => {
                        let cls = 'bg-[#051435] border-sky-400/20 hover:border-amber-400';
                        if (isAnswered) {
                          if (opt.correct) cls = 'bg-emerald-950/65 border-emerald-400';
                          else if (picked === oIdx) cls = 'bg-rose-950/65 border-rose-400';
                        }
                        return (
                          <div key={oIdx} className={`p-3 rounded-xl border flex items-center justify-between gap-2 ${cls}`}>
                            <button
                              type="button"
                              disabled={isAnswered}
                              onClick={() => handleSelectOption(ex.id, oIdx, opt.correct)}
                              className="flex-1 text-left font-semibold text-white text-sm cursor-pointer"
                            >
                              {opt.es}
                            </button>
                            <ClickTranslate es="HY" hy={opt.hy} onOpen={onTranslationOpened} className="text-[11px] font-mono text-sky-300 px-1.5 py-0.5 rounded bg-white/5" />
                          </div>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div
                        className={`p-4 rounded-xl border animate-reveal space-y-1 ${
                          userWasRight
                            ? 'bg-emerald-950/50 border-emerald-400/40'
                            : 'bg-rose-950/55 border-rose-400/45'
                        }`}
                      >
                        <div className="flex items-center gap-2 font-bold text-sm text-white">
                          {userWasRight ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <XCircle className="w-4 h-4 text-rose-400" />
                          )}
                          <span>
                            {userWasRight ? '¡Respuesta correcta!' : `Respuesta correcta: ${ex.correctAnswer}`}
                          </span>
                        </div>
                        <ClickTranslate es={ex.explanationEs} hy={ex.explanationHy} onOpen={onTranslationOpened} className="text-sm text-slate-200 leading-relaxed" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: Interactive Verb Conjugation Trainer */}
      {section === 'conjugador' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {CONJUGATION_VERBS.map((v, i) => (
              <button
                key={`${v.infinitive}-${v.tense}`}
                type="button"
                onClick={() => {
                  setVerbIdx(i);
                  setConjInputs({});
                  setConjChecked(false);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                  i === verbIdx ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-200'
                }`}
              >
                {v.infinitive} · {v.tense}
              </button>
            ))}
          </div>

          <form onSubmit={checkConjugation} className="p-6 rounded-2xl bg-[#081c48]/95 border border-sky-400/25 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <ClickTranslate
                  es={`Verbo: ${activeVerb.infinitive.toUpperCase()} — ${activeVerb.tense}`}
                  hy={`${activeVerb.hyInfinitive} — ${activeVerb.hyTense}`}
                  onOpen={onTranslationOpened}
                  className="font-display font-extrabold text-2xl text-white"
                />
                <div className="text-xs text-sky-300 mt-1">
                  Completa las 6 personas y pulsa comprobar. Se aceptan tildes opcionales al practicar.
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  const filled: Record<string, string> = {};
                  activeVerb.forms.forEach((f) => (filled[f.pronoun] = f.answer));
                  setConjInputs(filled);
                  setConjChecked(true);
                }}
                className="px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
              >
                Ver solución
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {activeVerb.forms.map((f) => {
                const val = conjInputs[f.pronoun] || '';
                const isOk = conjChecked && matchesSpanishAnswer(val, f.answer);
                const isErr = conjChecked && !isOk;
                return (
                  <div
                    key={f.pronoun}
                    className={`p-3.5 rounded-xl border ${
                      isOk
                        ? 'bg-emerald-950/55 border-emerald-400'
                        : isErr
                          ? 'bg-rose-950/55 border-rose-400'
                          : 'bg-[#051435] border-sky-400/25'
                    }`}
                  >
                    <label className="text-xs font-mono text-sky-300 block mb-1.5">{f.pronoun}</label>
                    <input
                      type="text"
                      value={val}
                      onChange={(e) => {
                        setConjChecked(false);
                        setConjInputs((prev) => ({ ...prev, [f.pronoun]: e.target.value }));
                      }}
                      placeholder="..."
                      className="w-full px-3 py-2 rounded-lg bg-[#081d4b] border border-sky-400/25 text-white font-semibold focus:outline-none focus:border-amber-400"
                    />
                    {isErr && (
                      <div className="text-xs text-amber-300 mt-1.5 font-semibold">
                        Forma correcta: {f.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  setConjInputs({});
                  setConjChecked(false);
                }}
                className="px-4 py-2.5 rounded-xl bg-white/10 text-white text-sm cursor-pointer"
              >
                Limpiar
              </button>
              <button type="submit" className="px-6 py-2.5 rounded-xl bg-amber-400 text-slate-950 font-bold text-sm cursor-pointer">
                Comprobar conjugación
              </button>
            </div>
          </form>
        </div>
      )}

      {/* SECTION 3: Preserved 21 Grammar Reference Sheets */}
      {section === 'fichas' && legacySheet && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 max-h-[600px] overflow-y-auto space-y-1.5 pr-1">
            {LEGACY_GRAMMAR.map((g, i) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setLegacyIdx(i)}
                className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                  i === legacyIdx
                    ? 'bg-[#123682] border-amber-400 text-white'
                    : 'bg-[#081d4b]/80 border-sky-400/20 text-slate-200 hover:bg-[#0d2862]'
                }`}
              >
                <span className="text-sm font-semibold">{g.title}</span>
                <span className="font-mono text-xs text-amber-300 shrink-0">{g.level}</span>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 p-6 rounded-2xl bg-[#081c48]/95 border border-sky-400/25 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <ClickTranslate es={legacySheet.title} hy={legacySheet.hyTitle} onOpen={onTranslationOpened} className="font-display font-extrabold text-2xl text-white" />
              <span className="font-mono text-xs font-bold text-amber-300">Nivel {legacySheet.level}</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#051435] border border-amber-400/30 font-mono text-sm text-amber-200">
              {legacySheet.formula}
            </div>
            <ClickTranslate es={legacySheet.explanation} hy={legacySheet.hyExplanation} onOpen={onTranslationOpened} className="text-base text-slate-200 leading-relaxed" />
            <div className="space-y-2.5 pt-2">
              <div className="text-xs font-semibold text-sky-300 uppercase">Ejemplos (clic para armenio)</div>
              {legacySheet.examples.map((ex, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-[#051435] border border-sky-400/20">
                  <ClickTranslate es={ex.es} hy={ex.hy} onOpen={onTranslationOpened} showAudio className="text-white text-sm sm:text-base" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
