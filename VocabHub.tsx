import React, { useMemo, useState } from 'react';
import {
  BookMarked,
  Bookmark,
  BookmarkCheck,
  ChevronLeft,
  ChevronRight,
  Layers,
  Play,
  Search,
  Sparkles,
  Trash2,
  Volume2,
} from 'lucide-react';
import { LEGACY_EXPRESSIONS, LEGACY_VOCAB, SPANISH_HY_DICT } from './dataVocabLegacy';
import { ClickTranslate } from './ClickTranslate';
import { speakSpanish } from './storage';
import type { FavoriteItem } from './types';

interface VocabHubProps {
  favorites: FavoriteItem[];
  onToggleFavorite: (item: FavoriteItem) => void;
  onJumpToProgram: (programId: 'p1' | 'p2' | 'p3', sec: number) => void;
  onTranslationOpened: () => void;
}

export const VocabHub: React.FC<VocabHubProps> = ({
  favorites,
  onToggleFavorite,
  onJumpToProgram,
  onTranslationOpened,
}) => {
  const [tab, setTab] = useState<'vocab' | 'expresiones' | 'diccionario' | 'tarjetas' | 'favoritos'>('vocab');
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState('Todos');
  const [dictPage, setDictPage] = useState(0);

  // Flashcards state
  const [cardIdx, setCardIdx] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

  const favIds = useMemo(() => new Set(favorites.map((f) => f.id)), [favorites]);

  const filteredVocab = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LEGACY_VOCAB.filter((v) => {
      if (levelFilter !== 'Todos' && v.level !== levelFilter) return false;
      if (!q) return true;
      return (
        v.word.toLowerCase().includes(q) ||
        v.definition.toLowerCase().includes(q) ||
        v.hy.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q)
      );
    });
  }, [query, levelFilter]);

  const dictEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    const all = Object.entries(SPANISH_HY_DICT);
    if (!q) return all;
    return all.filter(([es, hy]) => es.toLowerCase().includes(q) || hy.toLowerCase().includes(q));
  }, [query]);

  const PAGE_SIZE = 60;
  const pageDict = dictEntries.slice(dictPage * PAGE_SIZE, (dictPage + 1) * PAGE_SIZE);
  const totalPages = Math.max(1, Math.ceil(dictEntries.length / PAGE_SIZE));

  const currentCard = LEGACY_VOCAB[cardIdx % LEGACY_VOCAB.length];

  return (
    <div className="space-y-6">
      {/* Header & Tabs */}
      <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-[#0c2762] via-[#091f4d] to-[#26165e] border border-sky-400/25 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs font-mono text-amber-300 uppercase tracking-wider">
              {Object.keys(SPANISH_HY_DICT).length.toLocaleString('es-ES')} entradas · {LEGACY_VOCAB.length} fichas · {LEGACY_EXPRESSIONS.length} expresiones
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white mt-1 flex items-center gap-2.5">
              <BookMarked className="w-7 h-7 text-amber-400" />
              <span>Vocabulario, Diccionario y Favoritos</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'vocab', label: `Vocabulario (${LEGACY_VOCAB.length})` },
                { id: 'expresiones', label: `Expresiones (${LEGACY_EXPRESSIONS.length})` },
                { id: 'diccionario', label: 'Diccionario (2.001)' },
                { id: 'tarjetas', label: 'Tarjetas' },
                { id: 'favoritos', label: `Favoritos (${favorites.length})` },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setTab(t.id);
                  setDictPage(0);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                  tab === t.id ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-200 hover:bg-white/20'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {(tab === 'vocab' || tab === 'diccionario') && (
          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-sky-400/15">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="w-4 h-4 text-sky-300 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setDictPage(0);
                }}
                placeholder="Buscar palabra en español o armenio..."
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#051332] border border-sky-400/25 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-amber-400"
              />
            </div>

            {tab === 'vocab' && (
              <div className="flex gap-1 bg-[#051332] p-1 rounded-xl border border-sky-400/25">
                {['Todos', 'A1', 'A2', 'B1', 'B2', 'C1'].map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setLevelFilter(l)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                      levelFilter === l ? 'bg-sky-400 text-slate-950' : 'text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* TAB 1: 200 Vocab Cards */}
      {tab === 'vocab' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredVocab.map((v) => {
            const isFav = favIds.has(v.id);
            return (
              <div key={v.id} className="p-4 rounded-2xl bg-[#081d4b]/85 border border-sky-400/20 space-y-2.5 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-amber-300 font-bold">
                      {v.level} · {v.category}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onToggleFavorite({
                          id: v.id,
                          type: 'vocab',
                          es: `${v.word} — ${v.definition}`,
                          hy: `${v.hy} — ${v.hyDefinition}`,
                          meta: `Vocabulario · ${v.level}`,
                        })
                      }
                      className={`p-1 rounded-lg cursor-pointer ${isFav ? 'text-amber-400' : 'text-slate-400 hover:text-sky-300'}`}
                    >
                      {isFav ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                    </button>
                  </div>
                  <ClickTranslate es={v.word} hy={v.hy} onOpen={onTranslationOpened} showAudio className="font-display font-extrabold text-xl text-white" />
                  <ClickTranslate es={v.definition} hy={v.hyDefinition} onOpen={onTranslationOpened} className="text-sm text-slate-200 leading-relaxed" />
                </div>

                {v.example && (
                  <div className="p-3 rounded-xl bg-[#051435] border border-sky-400/15">
                    <ClickTranslate es={`«${v.example}»`} hy={v.hyExample} onOpen={onTranslationOpened} className="text-xs text-sky-200 italic" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: 16 Spanish Expressions */}
      {tab === 'expresiones' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {LEGACY_EXPRESSIONS.map((exp) => {
            const isFav = favIds.has(exp.id);
            return (
              <div key={exp.id} className="p-5 rounded-2xl bg-[#081d4b]/85 border border-sky-400/20 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <ClickTranslate es={exp.expression} hy={exp.hy} onOpen={onTranslationOpened} showAudio className="font-display font-extrabold text-xl text-amber-300" />
                  <button
                    type="button"
                    onClick={() =>
                      onToggleFavorite({
                        id: exp.id,
                        type: 'expression',
                        es: exp.expression,
                        hy: exp.hy,
                        meta: `Expresión · ${exp.episode.toUpperCase()}`,
                      })
                    }
                    className={`p-1 rounded-lg cursor-pointer ${isFav ? 'text-amber-400' : 'text-slate-400 hover:text-sky-300'}`}
                  >
                    {isFav ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                  </button>
                </div>
                <ClickTranslate es={exp.explanation} hy={exp.hyExplanation} onOpen={onTranslationOpened} className="text-sm text-slate-200" />
                <div className="space-y-1.5 pt-2 border-t border-sky-400/15">
                  {exp.examples.map((ex, i) => (
                    <div key={i} className="p-2.5 rounded-xl bg-[#051435]">
                      <ClickTranslate es={ex.es} hy={ex.hy} onOpen={onTranslationOpened} showAudio className="text-xs text-sky-100" />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 3: Full 2,001-word Spanish-Armenian Dictionary (Armenian on click) */}
      {tab === 'diccionario' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-sky-300">
            <span>
              Mostrando {pageDict.length} de {dictEntries.length.toLocaleString('es-ES')} palabras · Haz clic en cualquier palabra para abrir su traducción al armenio
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={dictPage === 0}
                onClick={() => setDictPage((p) => Math.max(0, p - 1))}
                className="px-3 py-1.5 rounded-lg bg-white/10 disabled:opacity-30 text-white cursor-pointer"
              >
                ← Anterior
              </button>
              <span className="font-mono text-amber-300">
                {dictPage + 1} / {totalPages}
              </span>
              <button
                type="button"
                disabled={dictPage + 1 >= totalPages}
                onClick={() => setDictPage((p) => Math.min(totalPages - 1, p + 1))}
                className="px-3 py-1.5 rounded-lg bg-white/10 disabled:opacity-30 text-white cursor-pointer"
              >
                Siguiente →
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {pageDict.map(([es, hy]) => (
              <div key={es} className="p-3.5 rounded-xl bg-[#081d4b]/80 border border-sky-400/20">
                <ClickTranslate es={es} hy={hy} onOpen={onTranslationOpened} showAudio className="font-display font-bold text-white text-base capitalize" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: Interactive Flashcards (Tarjetas) */}
      {tab === 'tarjetas' && currentCard && (
        <div className="max-w-xl mx-auto space-y-4">
          <div className="flex items-center justify-between text-xs font-mono text-sky-300">
            <span className="inline-flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-amber-300" /> Tarjeta {(cardIdx % LEGACY_VOCAB.length) + 1} de {LEGACY_VOCAB.length}
            </span>
            <span className="text-amber-300 font-bold">Nivel {currentCard.level}</span>
          </div>

          <div
            onClick={() => {
              const next = !cardFlipped;
              setCardFlipped(next);
              if (next) onTranslationOpened();
            }}
            className="min-h-[260px] p-8 rounded-3xl bg-gradient-to-br from-[#0e3078] via-[#133885] to-[#2d1c75] border border-amber-400/50 shadow-2xl flex flex-col items-center justify-center text-center space-y-4 cursor-pointer select-none transition-transform active:scale-[0.99]"
          >
            {!cardFlipped ? (
              <>
                <span className="text-xs font-mono text-sky-300 uppercase">{currentCard.category}</span>
                <div className="font-display font-extrabold text-3xl sm:text-4xl text-white">{currentCard.word}</div>
                <p className="text-sm text-sky-100 max-w-md">{currentCard.definition}</p>
                <div className="text-xs text-amber-300 pt-2">Haz clic en la tarjeta para ver el ejemplo y la traducción al armenio</div>
              </>
            ) : (
              <div className="space-y-3 animate-reveal">
                <div className="font-armenian font-bold text-2xl sm:text-3xl text-amber-300">{currentCard.hy}</div>
                <div className="font-armenian text-sm text-amber-100">{currentCard.hyDefinition}</div>
                {currentCard.example && (
                  <div className="p-3 rounded-xl bg-[#051435]/80 text-sm text-sky-100">
                    <div>«{currentCard.example}»</div>
                    <div className="font-armenian text-xs text-amber-200 mt-1">{currentCard.hyExample}</div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setCardIdx((i) => (i - 1 + LEGACY_VOCAB.length) % LEGACY_VOCAB.length);
                setCardFlipped(false);
              }}
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> Anterior
            </button>
            <button
              type="button"
              onClick={() => speakSpanish(`${currentCard.word}. ${currentCard.example || currentCard.definition}`)}
              className="px-4 py-2.5 rounded-xl bg-sky-500/20 text-sky-200 font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" /> Escuchar
            </button>
            <button
              type="button"
              onClick={() => {
                setCardIdx((i) => (i + 1) % LEGACY_VOCAB.length);
                setCardFlipped(false);
              }}
              className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              Siguiente <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 5: Saved Favorites */}
      {tab === 'favoritos' && (
        <div className="space-y-3">
          {favorites.length === 0 ? (
            <div className="p-10 rounded-2xl bg-[#081c48]/85 border border-sky-400/20 text-center space-y-2">
              <Sparkles className="w-10 h-10 text-amber-400 mx-auto" />
              <div className="font-display font-bold text-white text-lg">Aún no tienes favoritos guardados</div>
              <p className="text-sm text-slate-300">
                Pulsa el icono de marcador en cualquier subtítulo de los programas, palabra, expresión o diálogo para repasarlo aquí.
              </p>
            </div>
          ) : (
            favorites.map((fav) => (
              <div key={fav.id} className="p-4 rounded-2xl bg-[#081d4b]/85 border border-sky-400/20 flex items-start justify-between gap-3">
                <div className="flex-1 space-y-1">
                  <div className="text-xs font-mono text-sky-300">{fav.meta}</div>
                  <ClickTranslate es={fav.es} hy={fav.hy} onOpen={onTranslationOpened} showAudio className="text-white font-medium text-base" />
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {fav.programId && fav.startSec !== undefined && (
                    <button
                      type="button"
                      onClick={() => onJumpToProgram(fav.programId!, fav.startSec!)}
                      className="px-3 py-1.5 rounded-lg bg-sky-500 text-slate-950 font-bold text-xs inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" /> Ir al vídeo
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(fav)}
                    className="p-2 rounded-lg bg-rose-500/15 hover:bg-rose-500/30 text-rose-300 cursor-pointer"
                    title="Eliminar de favoritos"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
