import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  ChefHat,
  Flame,
  ListOrdered,
  RotateCcw,
  Sparkles,
  Utensils,
  Volume2,
} from 'lucide-react';
import { KITCHEN_GLOSSARY, RECIPES } from './dataKitchen';
import { ClickTranslate } from './ClickTranslate';
import { createRecord, playTone, speakSpanish } from './storage';
import type { GameRecord } from './types';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface KitchenSimProps {
  playerName: string;
  soundEnabled: boolean;
  onCookCompleted: (record: GameRecord) => void;
  onTranslationOpened: () => void;
}

export const KitchenSim: React.FC<KitchenSimProps> = ({
  playerName,
  soundEnabled,
  onCookCompleted,
  onTranslationOpened,
}) => {
  const [section, setSection] = useState<'recetas' | 'glosario'>('recetas');
  const [recipeId, setRecipeId] = useState(RECIPES[0].id);
  const recipe = useMemo(() => RECIPES.find((r) => r.id === recipeId) || RECIPES[0], [recipeId]);

  const [modeTab, setModeTab] = useState<'cocinar' | 'ordenar' | 'quiz'>('cocinar');

  // Interactive cooking stage state
  const [stepIdx, setStepIdx] = useState(0);
  const [addedIngredients, setAddedIngredients] = useState<string[]>([]);
  const [lastCommentary, setLastCommentary] = useState<{ es: string; hy: string } | null>(null);
  const [dishDone, setDishDone] = useState(false);

  // Order steps game state
  const [orderList, setOrderList] = useState(() => shuffle(recipe.steps));
  const [orderChecked, setOrderChecked] = useState(false);

  // Quiz state
  const [quizPicked, setQuizPicked] = useState<Record<number, number>>({});

  const selectRecipe = (id: string) => {
    const next = RECIPES.find((r) => r.id === id) || RECIPES[0];
    setRecipeId(id);
    setStepIdx(0);
    setAddedIngredients([]);
    setLastCommentary(null);
    setDishDone(false);
    setOrderList(shuffle(next.steps));
    setOrderChecked(false);
    setQuizPicked({});
  };

  const currentStep = recipe.steps[stepIdx];
  const requiredIds = currentStep?.requiredIngredientIds || [];
  const allRequiredAdded = requiredIds.every((id) => addedIngredients.includes(id));

  const toggleIngredient = (ingId: string) => {
    if (dishDone) return;
    if (!requiredIds.includes(ingId)) {
      playTone('pass', soundEnabled);
      return;
    }
    if (!addedIngredients.includes(ingId)) {
      setAddedIngredients((prev) => [...prev, ingId]);
      playTone('ok', soundEnabled);
    }
  };

  const performCookingAction = () => {
    if (!currentStep || !allRequiredAdded) return;
    setLastCommentary({ es: currentStep.commentaryEs, hy: currentStep.commentaryHy });
    speakSpanish(currentStep.commentaryEs, 0.95);
    if (stepIdx + 1 >= recipe.steps.length) {
      setDishDone(true);
      playTone('win', soundEnabled);
      onCookCompleted(
        createRecord({
          playerName,
          gameId: `cocina-${recipe.id}`,
          gameTitle: `Cocina interactiva · ${recipe.title}`,
          mode: 'solo',
          score: recipe.steps.length * 100,
          correct: recipe.steps.length,
          wrong: 0,
          streak: recipe.steps.length,
          durationSec: 60,
          level: recipe.level,
        }),
      );
    } else {
      playTone('ok', soundEnabled);
      setStepIdx((i) => i + 1);
      setAddedIngredients([]);
    }
  };

  const moveOrder = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= orderList.length) return;
    const copy = [...orderList];
    [copy[i], copy[j]] = [copy[j], copy[i]];
    setOrderList(copy);
    setOrderChecked(false);
  };

  const progressPct = dishDone ? 100 : Math.round((stepIdx / recipe.steps.length) * 100);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-[#0c2762] via-[#091f4d] to-[#29175e] border border-sky-400/25 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-amber-300 uppercase tracking-wider">
            Simulador gastronómico en español · 6 recetas completas
          </div>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white mt-1 flex items-center gap-2.5">
            <ChefHat className="w-7 h-7 text-amber-400" />
            <span>Cocina interactiva</span>
          </h2>
          <ClickTranslate
            es="Aprende ingredientes, utensilios y verbos de cocina preparando platos paso a paso con comentarios en español."
            hy="Սովորիր բաղադրիչները, խոհանոցային պարագաներն ու բայերը՝ քայլ առ քայլ պատրաստելով 6 ուտեստ իսպաներեն մեկնաբանություններով։"
            onOpen={onTranslationOpened}
            className="text-sm text-slate-300 mt-1"
          />
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setSection('recetas')}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer ${
              section === 'recetas' ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-white'
            }`}
          >
            6 Recetas interactivas
          </button>
          <button
            type="button"
            onClick={() => setSection('glosario')}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer ${
              section === 'glosario' ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-white'
            }`}
          >
            <Utensils className="w-4 h-4" /> Ingredientes y utensilios
          </button>
        </div>
      </div>

      {section === 'glosario' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {KITCHEN_GLOSSARY.map((item) => (
            <div key={item.id} className="p-4 rounded-2xl bg-[#081d4b]/85 border border-sky-400/20 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-3xl">{item.symbol}</span>
                <span className="text-xs font-mono uppercase text-sky-300">{item.type}</span>
              </div>
              <ClickTranslate es={item.es} hy={item.hy} onOpen={onTranslationOpened} showAudio className="font-display font-bold text-white text-lg" />
              <ClickTranslate es={item.noteEs} hy={item.noteHy} onOpen={onTranslationOpened} className="text-xs text-slate-300" />
            </div>
          ))}
        </div>
      ) : (
        <>
          {/* 6 Recipe Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {RECIPES.map((r) => {
              const active = r.id === recipe.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => selectRecipe(r.id)}
                  className={`p-3.5 rounded-2xl border text-center transition-all cursor-pointer space-y-1 ${
                    active
                      ? 'bg-gradient-to-br from-[#123888] to-[#321d7d] border-amber-400 shadow-lg'
                      : 'bg-[#081d4b]/80 border-sky-400/20 hover:border-sky-300/50'
                  }`}
                >
                  <div className="text-3xl">{r.symbol}</div>
                  <div className="font-display font-bold text-white text-sm leading-tight">{r.title}</div>
                  <div className="text-[11px] font-mono text-amber-300">
                    {r.level} · {r.timeLabel}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Recipe Workspace */}
          <div className="p-5 sm:p-6 rounded-2xl bg-[#081c48]/90 border border-sky-400/25 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-400/15 pb-4">
              <div>
                <ClickTranslate
                  es={`${recipe.symbol} ${recipe.title}`}
                  hy={recipe.hyTitle}
                  onOpen={onTranslationOpened}
                  className="font-display font-extrabold text-2xl text-white"
                />
                <ClickTranslate es={recipe.summaryEs} hy={recipe.summaryHy} onOpen={onTranslationOpened} className="text-sm text-slate-300 mt-0.5" />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'cocinar', label: 'Cocinar paso a paso', icon: Flame },
                    { id: 'ordenar', label: 'Ordena los pasos', icon: ListOrdered },
                    { id: 'quiz', label: 'Preguntas del chef', icon: Sparkles },
                  ] as const
                ).map((t) => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setModeTab(t.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                        modeTab === t.id ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-200'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" /> {t.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* MODE 1: Interactive Step-by-Step Cooking */}
            {modeTab === 'cocinar' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Kitchen Counter & Ingredients */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="p-4 rounded-2xl bg-[#051435] border border-sky-400/20 space-y-3">
                    <div className="text-xs font-semibold text-sky-300 uppercase tracking-wide">
                      Ingredientes (pulsa los que pide el paso actual)
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      {recipe.ingredients.map((ing) => {
                        const isReq = requiredIds.includes(ing.id) && !dishDone;
                        const isAdded = addedIngredients.includes(ing.id);
                        return (
                          <div
                            key={ing.id}
                            className={`p-3 rounded-xl border transition-all ${
                              isAdded
                                ? 'bg-emerald-950/60 border-emerald-400'
                                : isReq
                                  ? 'bg-amber-400/15 border-amber-400/65 hover:bg-amber-400/25'
                                  : 'bg-[#081d4b]/70 border-sky-400/15 opacity-75'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => toggleIngredient(ing.id)}
                              className="w-full text-left cursor-pointer"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-2xl">{ing.symbol}</span>
                                {isAdded && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                              </div>
                              <div className="font-bold text-white text-sm mt-1">{ing.es}</div>
                              <div className="text-[11px] text-sky-300">{ing.qty}</div>
                            </button>
                            <div className="mt-1 pt-1 border-t border-white/10">
                              <ClickTranslate es="Ver armenio" hy={ing.hy} onOpen={onTranslationOpened} className="text-[11px] text-slate-400 hover:text-amber-300" />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#051435] border border-sky-400/20 space-y-2">
                    <div className="text-xs font-semibold text-sky-300 uppercase tracking-wide">Utensilios necesarios</div>
                    <div className="flex flex-wrap gap-2">
                      {recipe.utensils.map((u) => (
                        <div key={u.id} className="px-3 py-1.5 rounded-xl bg-[#081d4b] border border-sky-400/20 text-xs">
                          <ClickTranslate es={`${u.symbol} ${u.es}`} hy={u.hy} onOpen={onTranslationOpened} className="text-white font-semibold" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Active Cooking Pot / Action Console */}
                <div className="lg:col-span-7 space-y-4">
                  {/* Progress Bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono text-sky-200 tabular-nums">
                      <span>Progreso del plato</span>
                      <span>{progressPct}%</span>
                    </div>
                    <div className="h-3 rounded-full bg-[#051435] overflow-hidden border border-sky-400/20">
                      <div
                        className="h-full bg-gradient-to-r from-sky-400 via-amber-400 to-emerald-400 transition-all duration-500"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>

                  {dishDone ? (
                    <div className="p-8 rounded-2xl bg-gradient-to-br from-emerald-950/70 to-[#0c2762] border border-emerald-400/50 text-center space-y-4">
                      <div className="text-6xl">{recipe.symbol}</div>
                      <ClickTranslate
                        es={`¡${recipe.title} listo para servir! ¡Buen provecho!`}
                        hy={`${recipe.hyTitle} պատրաստ է մատուցման։ Բարի ախորժակ։`}
                        onOpen={onTranslationOpened}
                        className="font-display font-extrabold text-2xl text-white text-center w-full"
                      />
                      <button
                        type="button"
                        onClick={() => selectRecipe(recipe.id)}
                        className="px-5 py-3 rounded-xl bg-amber-400 text-slate-950 font-bold inline-flex items-center gap-2 cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" /> Cocinar otra vez
                      </button>
                    </div>
                  ) : currentStep ? (
                    <div className="p-6 rounded-2xl bg-gradient-to-br from-[#0e2d6e] to-[#20195c] border border-sky-400/35 space-y-4">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-amber-300 font-bold">
                          Paso {stepIdx + 1} de {recipe.steps.length} · Utensilio: {currentStep.utensil}
                        </span>
                        <ClickTranslate
                          es={`Verbo: ${currentStep.actionVerb}`}
                          hy={currentStep.hyVerb}
                          onOpen={onTranslationOpened}
                          className="text-sky-300 font-bold"
                        />
                      </div>

                      <ClickTranslate
                        es={currentStep.instructionEs}
                        hy={currentStep.instructionHy}
                        onOpen={onTranslationOpened}
                        showAudio
                        className="text-xl font-bold text-white leading-relaxed"
                      />

                      {requiredIds.length > 0 && !allRequiredAdded && (
                        <div className="text-xs text-amber-300">
                          Primero pulsa los ingredientes resaltados a la izquierda para añadirlos ({addedIngredients.length}/{requiredIds.length}).
                        </div>
                      )}

                      <button
                        type="button"
                        disabled={!allRequiredAdded}
                        onClick={performCookingAction}
                        className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 disabled:opacity-40 text-slate-950 font-display font-extrabold text-lg cursor-pointer transition-all shadow-lg shadow-amber-500/20"
                      >
                        {currentStep.actionVerb} ahora →
                      </button>
                    </div>
                  ) : null}

                  {/* Live Chef Spanish Commentary */}
                  {lastCommentary && (
                    <div className="p-4 rounded-2xl bg-[#051435] border border-amber-400/35 space-y-1.5 animate-reveal">
                      <div className="flex items-center justify-between text-xs text-amber-300 font-bold">
                        <span>Comentario del chef en directo</span>
                        <button type="button" onClick={() => speakSpanish(lastCommentary.es)} className="p-1 text-sky-300 hover:text-white cursor-pointer">
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                      <ClickTranslate es={lastCommentary.es} hy={lastCommentary.hy} onOpen={onTranslationOpened} className="text-sm text-white leading-relaxed" />
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* MODE 2: Order Recipe Steps */}
            {modeTab === 'ordenar' && (
              <div className="space-y-4">
                <div className="text-sm text-sky-200">
                  Coloca los pasos de <strong>{recipe.title}</strong> en el orden lógico correcto:
                </div>
                <div className="space-y-2.5">
                  {orderList.map((st, i) => {
                    const isRight = orderChecked && st.id === recipe.steps[i].id;
                    const isWrong = orderChecked && st.id !== recipe.steps[i].id;
                    return (
                      <div
                        key={st.id}
                        className={`p-3.5 rounded-xl border flex items-center gap-3 ${
                          isRight
                            ? 'bg-emerald-950/60 border-emerald-400'
                            : isWrong
                              ? 'bg-rose-950/60 border-rose-400'
                              : 'bg-[#051435] border-sky-400/20'
                        }`}
                      >
                        <span className="w-7 h-7 rounded-lg bg-sky-500/20 text-amber-300 font-mono font-bold text-sm flex items-center justify-center shrink-0">
                          {i + 1}
                        </span>
                        <div className="flex-1">
                          <ClickTranslate es={st.instructionEs} hy={st.instructionHy} onOpen={onTranslationOpened} className="text-sm text-white" />
                        </div>
                        <div className="flex flex-col gap-1">
                          <button type="button" disabled={i === 0} onClick={() => moveOrder(i, -1)} className="p-1.5 rounded bg-white/10 disabled:opacity-25 cursor-pointer">
                            <ArrowUp className="w-4 h-4 text-white" />
                          </button>
                          <button type="button" disabled={i === orderList.length - 1} onClick={() => moveOrder(i, 1)} className="p-1.5 rounded bg-white/10 disabled:opacity-25 cursor-pointer">
                            <ArrowDown className="w-4 h-4 text-white" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="flex justify-end gap-3">
                  <button type="button" onClick={() => { setOrderList(shuffle(recipe.steps)); setOrderChecked(false); }} className="px-4 py-2.5 rounded-xl bg-white/10 text-white text-sm cursor-pointer">
                    Mezclar
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOrderChecked(true);
                      const ok = orderList.every((s, idx) => s.id === recipe.steps[idx].id);
                      playTone(ok ? 'win' : 'err', soundEnabled);
                    }}
                    className="px-6 py-2.5 rounded-xl bg-amber-400 text-slate-950 font-bold text-sm cursor-pointer"
                  >
                    Comprobar receta
                  </button>
                </div>
              </div>
            )}

            {/* MODE 3: Recipe Quiz */}
            {modeTab === 'quiz' && (
              <div className="space-y-4">
                {recipe.quiz.map((q, qIdx) => {
                  const picked = quizPicked[qIdx];
                  return (
                    <div key={qIdx} className="p-5 rounded-2xl bg-[#051435] border border-sky-400/20 space-y-3">
                      <ClickTranslate es={`${qIdx + 1}. ${q.promptEs}`} hy={q.promptHy} onOpen={onTranslationOpened} showAudio className="font-bold text-white text-base" />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {q.options.map((opt, oIdx) => {
                          let cls = 'bg-[#081d4b] border-sky-400/20 hover:border-amber-400';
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
                                  setQuizPicked((prev) => ({ ...prev, [qIdx]: oIdx }));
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
                      {picked !== undefined && (
                        <div className="pt-2 border-t border-white/10">
                          <ClickTranslate es={q.explanationEs} hy={q.explanationHy} onOpen={onTranslationOpened} className="text-xs text-amber-200" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};
