import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  MessageSquare,
  MessagesSquare,
  RotateCcw,
  Sparkles,
  UserCheck,
  Volume2,
} from 'lucide-react';
import { CONVERSATION_CATEGORIES } from './dataConversations';
import { ClickTranslate } from './ClickTranslate';
import { createRecord, playTone, speakSpanish } from './storage';
import { shuffleAnswers } from './shuffle';
import type { FavoriteItem, GameRecord } from './types';

interface ConversationSimProps {
  playerName: string;
  soundEnabled: boolean;
  favorites: FavoriteItem[];
  onToggleFavorite: (item: FavoriteItem) => void;
  onCompleteConversation: (record: GameRecord) => void;
  onTranslationOpened: () => void;
}

export const ConversationSim: React.FC<ConversationSimProps> = ({
  playerName,
  soundEnabled,
  favorites,
  onToggleFavorite,
  onCompleteConversation,
  onTranslationOpened,
}) => {
  const [catId, setCatId] = useState(CONVERSATION_CATEGORIES[0].id);
  const category = useMemo(
    () => CONVERSATION_CATEGORIES.find((c) => c.id === catId) || CONVERSATION_CATEGORIES[0],
    [catId],
  );

  const [sitId, setSitId] = useState(category.situations[0].id);
  const situation = useMemo(
    () => category.situations.find((s) => s.id === sitId) || category.situations[0],
    [category, sitId],
  );

  const [tab, setTab] = useState<'dialogo' | 'rol' | 'quiz' | 'profesor'>('dialogo');

  // Answer order is redrawn for each situation and on every restart
  const [practiceSeed, setPracticeSeed] = useState(0);
  const roleplay = useMemo(() => shuffleAnswers(situation.roleplay, 'choices'), [situation, practiceSeed]);
  const quiz = useMemo(() => shuffleAnswers(situation.quiz, 'options'), [situation, practiceSeed]);

  // Roleplay state
  const [rpStep, setRpStep] = useState(0);
  const [rpPicked, setRpPicked] = useState<number | null>(null);
  const [rpCorrect, setRpCorrect] = useState(0);
  const [rpFinished, setRpFinished] = useState(false);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const favSet = useMemo(() => new Set(favorites.map((f) => f.id)), [favorites]);

  const selectCategory = (id: string) => {
    setCatId(id);
    const nextCat = CONVERSATION_CATEGORIES.find((c) => c.id === id) || CONVERSATION_CATEGORIES[0];
    setSitId(nextCat.situations[0].id);
    resetPractice();
  };

  const selectSituation = (id: string) => {
    setSitId(id);
    resetPractice();
  };

  const resetPractice = () => {
    setPracticeSeed((s) => s + 1);
    setRpStep(0);
    setRpPicked(null);
    setRpCorrect(0);
    setRpFinished(false);
    setQuizAnswers({});
  };

  const currentRp = roleplay[rpStep];

  const handleRpChoice = (idx: number) => {
    if (rpPicked !== null || !currentRp) return;
    setRpPicked(idx);
    const best = currentRp.choices[idx].isBest;
    if (best) {
      setRpCorrect((c) => c + 1);
      playTone('ok', soundEnabled);
    } else {
      playTone('err', soundEnabled);
    }
  };

  const nextRpStep = () => {
    if (rpStep + 1 >= situation.roleplay.length) {
      setRpFinished(true);
      playTone('win', soundEnabled);
      onCompleteConversation(
        createRecord({
          playerName,
          gameId: `conv-${situation.id}`,
          gameTitle: `Conversación · ${situation.title}`,
          mode: 'solo',
          score: rpCorrect * 120,
          correct: rpCorrect,
          wrong: Math.max(0, situation.roleplay.length - rpCorrect),
          streak: rpCorrect,
          durationSec: 60,
          level: situation.level,
        }),
      );
      return;
    }
    setRpStep((s) => s + 1);
    setRpPicked(null);
  };

  return (
    <div className="space-y-6">
      {/* Category Selector */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-2.5">
        {CONVERSATION_CATEGORIES.map((c) => {
          const active = c.id === category.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => selectCategory(c.id)}
              className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                active
                  ? 'bg-gradient-to-br from-[#103480] to-[#301c78] border-amber-400/75 text-white shadow-lg'
                  : 'bg-[#081d4b]/80 border-sky-400/20 text-slate-200 hover:border-sky-300/45'
              }`}
            >
              <div className="font-display font-bold text-sm leading-snug">{c.title}</div>
              <div className="text-[11px] text-sky-300 mt-1">{c.situations.length} situaciones</div>
            </button>
          );
        })}
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Situations list in chosen category */}
        <div className="lg:col-span-4 space-y-3">
          <div className="p-4 rounded-2xl bg-[#081c48]/90 border border-sky-400/20 space-y-1">
            <ClickTranslate es={category.title} hy={category.hyTitle} onOpen={onTranslationOpened} className="font-display font-bold text-white text-lg" />
            <ClickTranslate es={category.descriptionEs} hy={category.descriptionHy} onOpen={onTranslationOpened} className="text-xs text-slate-300" />
          </div>

          <div className="space-y-2">
            {category.situations.map((s) => {
              const active = s.id === situation.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => selectSituation(s.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#123682] border-amber-400 text-white'
                      : 'bg-[#081d4b]/75 border-sky-400/20 text-slate-200 hover:bg-[#0d2862]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-amber-300 mb-1">
                    <span>Nivel {s.level}</span>
                    <span>{s.dialogue.length} réplicas</span>
                  </div>
                  <div className="font-display font-bold text-sm">{s.title}</div>
                  <div className="text-xs text-slate-300 mt-1 line-clamp-2">{s.summaryEs}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Active Situation Studio */}
        <div className="lg:col-span-8 space-y-4">
          <div className="p-5 rounded-2xl bg-gradient-to-br from-[#0c2762] to-[#1e185b] border border-sky-400/30 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono text-amber-300 font-bold">
                {category.title} · Nivel {situation.level}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'dialogo', label: 'Diálogo y frases', icon: MessagesSquare },
                    { id: 'rol', label: 'Juego de rol', icon: Sparkles },
                    { id: 'quiz', label: 'Preguntas', icon: CheckCircle2 },
                    { id: 'profesor', label: 'Con el profesor', icon: UserCheck },
                  ] as const
                ).map((t) => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTab(t.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                        tab === t.id ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-200 hover:bg-white/20'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <ClickTranslate es={situation.title} hy={situation.hyTitle} onOpen={onTranslationOpened} className="font-display font-extrabold text-2xl text-white" />
            <ClickTranslate es={situation.summaryEs} hy={situation.summaryHy} onOpen={onTranslationOpened} className="text-sm text-slate-200" />
          </div>

          {/* TAB 1: Full Dialogue + Useful Phrases */}
          {tab === 'dialogo' && (
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-[#081c48]/90 border border-sky-400/20 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display font-bold text-white text-base">
                    Diálogo real (haz clic en cualquier frase para ver el armenio)
                  </h3>
                  <button
                    type="button"
                    onClick={() => speakSpanish(situation.dialogue.map((d) => `${d.speaker}: ${d.es}`).join('. '), 0.92)}
                    className="px-3 py-1.5 rounded-xl bg-sky-500/20 text-sky-200 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" /> Escuchar todo
                  </button>
                </div>

                <div className="space-y-3">
                  {situation.dialogue.map((line, i) => {
                    const favId = `dlg-${situation.id}-${i}`;
                    const isFav = favSet.has(favId);
                    return (
                      <div
                        key={i}
                        className={`p-4 rounded-2xl border ${
                          line.role === 'A'
                            ? 'bg-[#051435] border-sky-400/25 mr-0 sm:mr-10'
                            : 'bg-indigo-950/65 border-amber-400/25 ml-0 sm:ml-10'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className={`text-xs font-bold ${line.role === 'A' ? 'text-sky-300' : 'text-amber-300'}`}>
                            {line.speaker}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onToggleFavorite({
                                id: favId,
                                type: 'dialogue',
                                es: line.es,
                                hy: line.hy,
                                meta: `${situation.title} · ${line.speaker}`,
                              })
                            }
                            className={`p-1 rounded-lg cursor-pointer ${isFav ? 'text-amber-400' : 'text-slate-400 hover:text-sky-300'}`}
                          >
                            {isFav ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                          </button>
                        </div>
                        <ClickTranslate es={line.es} hy={line.hy} onOpen={onTranslationOpened} showAudio className="text-white text-base leading-relaxed" />
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#081c48]/90 border border-sky-400/20 space-y-3">
                <h3 className="font-display font-bold text-amber-300 text-base">Frases clave para memorizar</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {situation.usefulPhrases.map((p, i) => (
                    <div key={i} className="p-3.5 rounded-xl bg-[#051435] border border-sky-400/20">
                      <ClickTranslate es={p.es} hy={p.hy} onOpen={onTranslationOpened} showAudio className="text-sm text-white font-medium" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Interactive Role-Play Simulator */}
          {tab === 'rol' && (
            <div className="p-6 rounded-2xl bg-[#081c48]/90 border border-sky-400/25 space-y-5">
              {rpFinished ? (
                <div className="text-center space-y-4 py-4">
                  <MessageSquare className="w-12 h-12 text-amber-400 mx-auto" />
                  <h3 className="font-display font-bold text-2xl text-white">¡Simulación completada!</h3>
                  <div className="text-sky-200 tabular-nums">
                    Respuestas naturales elegidas: {rpCorrect} / {situation.roleplay.length}
                  </div>
                  <button
                    type="button"
                    onClick={resetPractice}
                    className="px-5 py-3 rounded-xl bg-amber-400 text-slate-950 font-bold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" /> Repetir simulación
                  </button>
                </div>
              ) : currentRp ? (
                <>
                  <div className="text-xs font-mono text-sky-300">
                    Turno {rpStep + 1} de {situation.roleplay.length} · Elige la respuesta más natural y educada
                  </div>
                  <div className="p-4 rounded-xl bg-[#051435] border border-sky-400/30">
                    <div className="text-xs text-sky-300 font-bold mb-1">Tu interlocutor dice:</div>
                    <ClickTranslate es={currentRp.partnerLineEs} hy={currentRp.partnerLineHy} onOpen={onTranslationOpened} showAudio className="text-lg font-bold text-white" />
                  </div>

                  <div className="space-y-2.5">
                    {currentRp.choices.map((ch, i) => {
                      let cls = 'bg-[#051435] border-sky-400/25 hover:border-amber-400';
                      if (rpPicked !== null) {
                        if (ch.isBest) cls = 'bg-emerald-950/60 border-emerald-400';
                        else if (rpPicked === i) cls = 'bg-rose-950/60 border-rose-400';
                      }
                      return (
                        <div key={i} className={`p-4 rounded-xl border transition-all ${cls}`}>
                          <div className="flex items-start justify-between gap-2">
                            <button
                              type="button"
                              disabled={rpPicked !== null}
                              onClick={() => handleRpChoice(i)}
                              className="flex-1 text-left font-semibold text-white cursor-pointer"
                            >
                              {ch.es}
                            </button>
                            <ClickTranslate es="HY" hy={ch.hy} onOpen={onTranslationOpened} className="text-[11px] font-mono text-sky-300 px-1.5 py-0.5 rounded bg-white/5" />
                          </div>
                          {rpPicked === i && (
                            <div className="mt-2.5 pt-2.5 border-t border-white/10">
                              <ClickTranslate es={ch.feedbackEs} hy={ch.feedbackHy} onOpen={onTranslationOpened} className="text-sm text-amber-200" />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {rpPicked !== null && (
                    <div className="flex justify-end">
                      <button type="button" onClick={nextRpStep} className="px-6 py-2.5 rounded-xl bg-sky-400 text-slate-950 font-bold cursor-pointer">
                        {rpStep + 1 >= situation.roleplay.length ? 'Finalizar simulación' : 'Siguiente turno →'}
                      </button>
                    </div>
                  )}
                </>
              ) : null}
            </div>
          )}

          {/* TAB 3: Situation Quiz */}
          {tab === 'quiz' && (
            <div className="space-y-4">
              {quiz.map((q, qIdx) => {
                const picked = quizAnswers[qIdx];
                return (
                  <div key={qIdx} className="p-5 rounded-2xl bg-[#081c48]/90 border border-sky-400/25 space-y-3">
                    <ClickTranslate es={`${qIdx + 1}. ${q.promptEs}`} hy={q.promptHy} onOpen={onTranslationOpened} showAudio className="font-display font-bold text-white text-base" />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt, oIdx) => {
                        let cls = 'bg-[#051435] border-sky-400/20 hover:border-amber-400';
                        if (picked !== undefined) {
                          if (opt.correct) cls = 'bg-emerald-950/60 border-emerald-400';
                          else if (picked === oIdx) cls = 'bg-rose-950/60 border-rose-400';
                        }
                        return (
                          <div key={oIdx} className={`p-3 rounded-xl border flex items-center justify-between gap-2 ${cls}`}>
                            <button
                              type="button"
                              disabled={picked !== undefined}
                              onClick={() => {
                                setQuizAnswers((prev) => ({ ...prev, [qIdx]: oIdx }));
                                playTone(opt.correct ? 'ok' : 'err', soundEnabled);
                              }}
                              className="flex-1 text-left text-sm font-semibold text-white cursor-pointer"
                            >
                              {opt.es}
                            </button>
                            <ClickTranslate es="HY" hy={opt.hy} onOpen={onTranslationOpened} className="text-[11px] font-mono text-sky-300 px-1.5 py-0.5 rounded bg-white/5" />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 4: Open Teacher Questions */}
          {tab === 'profesor' && (
            <div className="p-6 rounded-2xl bg-[#081c48]/90 border border-sky-400/25 space-y-4">
              <ClickTranslate
                es="Preguntas abiertas para responder en voz alta con tu profesor o compañero de clase:"
                hy="Բաց հարցեր՝ ուսուցչի կամ դասընկերոջ հետ բարձրաձայն զրուցելու համար։"
                onOpen={onTranslationOpened}
                className="font-display font-bold text-amber-300 text-base"
              />
              <div className="space-y-3">
                {situation.openQuestions.map((oq, i) => (
                  <div key={i} className="p-4 rounded-xl bg-[#051435] border border-sky-400/25 space-y-2.5">
                    <ClickTranslate es={`${i + 1}. ${oq.es}`} hy={oq.hy} onOpen={onTranslationOpened} showAudio className="font-bold text-white text-base" />
                    <div className="p-3 rounded-lg bg-indigo-950/60 border border-sky-400/20 text-sm">
                      <span className="text-xs font-mono text-sky-300 block mb-1">Cómo empezar tu respuesta:</span>
                      <ClickTranslate es={oq.starterEs} hy={oq.starterHy} onOpen={onTranslationOpened} className="text-amber-200" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
