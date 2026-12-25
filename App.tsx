import React, { useCallback, useEffect, useState } from 'react';
import {
  Award,
  BookMarked,
  ChefHat,
  CircleDot,
  Gamepad2,
  GraduationCap,
  Menu,
  MessagesSquare,
  Play,
  Trophy,
  Tv,
  X,
} from 'lucide-react';
import { ProgramPlayer } from './ProgramPlayer';
import { ALL_ROSCOS, RoscoGame } from './RoscoGame';
import { GamesHub } from './GamesHub';
import { ConversationSim } from './ConversationSim';
import { KitchenSim } from './KitchenSim';
import { GrammarLab } from './GrammarLab';
import { VocabHub } from './VocabHub';
import { CompetitionHub } from './CompetitionHub';
import { ClickTranslate } from './ClickTranslate';
import { PROGRAMS } from './dataPrograms';
import { SUBTITLES_P3 } from './dataSubtitlesP3';
import {
  ACHIEVEMENTS,
  DEFAULT_PROGRESS,
  loadProgress,
  saveProgress,
  toggleFavoriteItem,
} from './storage';
import type { FavoriteItem, GameRecord, UserProgress } from './types';

type MainSection = 'inicio' | 'programas' | 'rosco' | 'juegos' | 'practica' | 'records';
type PracticeSub = 'conversacion' | 'cocina' | 'gramatica' | 'vocabulario';

const DECORATIVE_LETTERS = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
  'N', 'Ñ', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
];

export default function App() {
  const [section, setSection] = useState<MainSection>('inicio');
  const [practiceTab, setPracticeTab] = useState<PracticeSub>('conversacion');
  const [activeProgram, setActiveProgram] = useState<'p1' | 'p2' | 'p3'>('p3');
  const [seekSec, setSeekSec] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [toastAchievement, setToastAchievement] = useState<{ title: string; hyTitle: string } | null>(null);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const applyProgressUpdate = useCallback((updater: (prev: UserProgress) => UserProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      const newlyUnlocked = ACHIEVEMENTS.filter(
        (ach) => !next.unlockedAchievements.includes(ach.id) && ach.check(next),
      );
      if (newlyUnlocked.length > 0) {
        const first = newlyUnlocked[0];
        setToastAchievement({ title: first.title, hyTitle: first.hyTitle });
        window.setTimeout(() => setToastAchievement(null), 4200);
        return {
          ...next,
          unlockedAchievements: [...next.unlockedAchievements, ...newlyUnlocked.map((a) => a.id)],
        };
      }
      return next;
    });
  }, []);

  const handleTranslationOpened = useCallback(() => {
    applyProgressUpdate((prev) => ({
      ...prev,
      translationsOpened: prev.translationsOpened + 1,
    }));
  }, [applyProgressUpdate]);

  const handleSaveRecord = useCallback(
    (
      record: GameRecord,
      extras?: {
        roscoCompleted?: boolean;
        roscoPerfect?: boolean;
        cpuWin?: boolean;
        recipeCooked?: boolean;
        conversationCompleted?: boolean;
      },
    ) => {
      applyProgressUpdate((prev) => ({
        ...prev,
        totalPoints: prev.totalPoints + record.score,
        totalCorrect: prev.totalCorrect + record.correct,
        totalWrong: prev.totalWrong + record.wrong,
        bestStreak: Math.max(prev.bestStreak, record.streak),
        gamesPlayed: prev.gamesPlayed + 1,
        roscosCompleted: prev.roscosCompleted + (extras?.roscoCompleted ? 1 : 0),
        roscosPerfect: prev.roscosPerfect + (extras?.roscoPerfect ? 1 : 0),
        cpuWins: prev.cpuWins + (extras?.cpuWin ? 1 : 0),
        recipesCooked: prev.recipesCooked + (extras?.recipeCooked ? 1 : 0),
        conversationsCompleted: prev.conversationsCompleted + (extras?.conversationCompleted ? 1 : 0),
        records: [record, ...prev.records].slice(0, 120),
      }));
    },
    [applyProgressUpdate],
  );

  const handleGrammarAnswer = useCallback(
    (correct: boolean, record?: GameRecord) => {
      applyProgressUpdate((prev) => ({
        ...prev,
        totalPoints: prev.totalPoints + (record ? record.score : correct ? 40 : 0),
        totalCorrect: prev.totalCorrect + (record ? record.correct : correct ? 1 : 0),
        totalWrong: prev.totalWrong + (record ? record.wrong : correct ? 0 : 1),
        grammarCompleted: prev.grammarCompleted + 1,
        records: record ? [record, ...prev.records].slice(0, 120) : prev.records,
      }));
    },
    [applyProgressUpdate],
  );

  const handleToggleFavorite = useCallback(
    (item: FavoriteItem) => {
      applyProgressUpdate((prev) => ({
        ...prev,
        favorites: toggleFavoriteItem(prev.favorites, item),
      }));
    },
    [applyProgressUpdate],
  );

  const jumpToProgram = (_pid: 'p1' | 'p2' | 'p3', sec?: number) => {
    setActiveProgram('p3');
    setSeekSec(sec && sec > 0 ? sec : null);
    setSection('programas');
    setMobileMenuOpen(false);
  };

  const openPractice = (sub: PracticeSub) => {
    setPracticeTab(sub);
    setSection('practica');
    setMobileMenuOpen(false);
  };

  const navItems: { id: MainSection; label: string }[] = [
    { id: 'programas', label: 'Programa 3' },
    { id: 'rosco', label: 'El Rosco' },
    { id: 'juegos', label: 'Juegos' },
    { id: 'practica', label: 'Práctica' },
    { id: 'records', label: 'Récords' },
  ];

  const totalSubtitles = SUBTITLES_P3.length;

  return (
    <div className="min-h-screen flex flex-col text-slate-100 overflow-x-clip">
      {/* Clean 3-Zone Studio Top Bar */}
      <header className="sticky top-0 z-40 h-[72px] sm:h-[76px] bg-gradient-to-r from-[#0d2c70]/94 via-[#134299]/92 to-[#0f347d]/94 backdrop-blur-xl border-b border-sky-300/30 shadow-lg shadow-blue-950/40">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 lg:gap-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              setSection('inicio');
              setMobileMenuOpen(false);
            }}
            className="flex items-center gap-2.5 sm:gap-3 shrink-0 cursor-pointer group min-w-0"
          >
            <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-tr from-sky-400 via-indigo-400 to-amber-300 p-[2px] flex items-center justify-center shrink-0 shadow-md shadow-amber-400/20">
              <span className="w-full h-full rounded-full bg-[#05122f] flex items-center justify-center font-display font-black text-amber-300 text-sm sm:text-base">
                Ñ
              </span>
            </span>
            <span className="font-display font-extrabold tracking-tight text-white text-lg sm:text-xl xl:text-2xl whitespace-nowrap group-hover:text-amber-200 transition-colors">
              PASAPALABRA
            </span>
          </button>

          {/* Zone 2: 5 Clean Single-Line Typographic Nav Links (desktop lg+) */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7 min-w-0">
            {navItems.map((item) => {
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={`relative py-2 text-sm xl:text-base font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active ? 'text-amber-300' : 'text-slate-200 hover:text-white'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-[1px] h-[2.5px] rounded-full bg-gradient-to-r from-sky-400 via-amber-300 to-amber-400" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile/Tablet Drawer Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setSection('rosco');
                setMobileMenuOpen(false);
              }}
              className="hidden sm:inline-flex items-center gap-2 px-4 xl:px-5 py-2 sm:py-2.5 rounded-xl studio-gold-btn font-display font-extrabold text-sm xl:text-base whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current shrink-0" />
              <span>Jugar Rosco</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Abrir menú"
              className="lg:hidden p-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-sky-300/20 text-white cursor-pointer transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0e2e75]/98 backdrop-blur-xl border-b border-sky-300/30 px-4 sm:px-6 py-4 space-y-2 shadow-2xl">
            <button
              type="button"
              onClick={() => {
                setSection('inicio');
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold cursor-pointer ${
                section === 'inicio' ? 'bg-amber-400 text-slate-950 font-bold' : 'text-white hover:bg-white/10'
              }`}
            >
              Inicio
            </button>
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSection(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold cursor-pointer ${
                  section === item.id ? 'bg-amber-400 text-slate-950 font-bold' : 'text-slate-200 hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setSection('rosco');
                setMobileMenuOpen(false);
              }}
              className="sm:hidden w-full mt-2 px-4 py-3 rounded-xl studio-gold-btn font-display font-extrabold text-base inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Jugar Rosco</span>
            </button>
          </div>
        )}
      </header>

      {/* Achievement Toast Notification */}
      {toastAchievement && (
        <div className="fixed bottom-6 right-6 z-50 max-w-md p-5 rounded-2xl bg-gradient-to-r from-[#103480] to-[#341c78] border border-amber-300/80 shadow-2xl animate-reveal flex items-center gap-4">
          <Award className="w-9 h-9 text-amber-300 shrink-0" />
          <div>
            <div className="text-xs font-mono text-amber-300">Nuevo logro desbloqueado</div>
            <div className="font-display font-bold text-white text-base">{toastAchievement.title}</div>
            <div className="font-armenian text-sm text-amber-100 mt-0.5">{toastAchievement.hyTitle}</div>
          </div>
        </div>
      )}

      {/* Main Content Stage */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
        {/* HOME / STUDIO LOBBY */}
        {section === 'inicio' && (
          <div className="space-y-12">
            {/* Grand Studio Hero */}
            <section className="relative overflow-hidden rounded-3xl studio-hero-stage p-7 sm:p-11 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-6">
                  <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-sky-200">
                    <span>Programa 3 completo (HD)</span>
                    <span className="text-amber-300" aria-hidden="true">·</span>
                    <span>{ALL_ROSCOS.length} Roscos de 27 letras</span>
                    <span className="text-amber-300" aria-hidden="true">·</span>
                    <span>26 Juegos interactivos</span>
                  </div>

                  <h1
                    className="font-display font-extrabold text-white tracking-tight leading-[1.06]"
                    style={{ fontSize: 'clamp(2.35rem, 4.3vw, 3.75rem)' }}
                  >
                    Domina el español en el plató de{' '}
                    <span className="bg-gradient-to-r from-amber-200 via-amber-300 to-yellow-400 bg-clip-text text-transparent">
                      Pasapalabra
                    </span>
                  </h1>

                  <ClickTranslate
                    es="Estudia con el Programa 3 completo y sus 1.091 subtítulos sincronizados, compite en 84 círculos de El Rosco, disfruta de 20 juegos intelectuales y practica conversación, cocina y gramática. Haz clic en cualquier frase en español para descubrir su traducción al armenio."
                    hy="Սովորիր 3-րդ ամբողջական հաղորդմամբ և 1.091 համաժամեցված ենթագրերով, մրցիր 84 Ռոսկոներում, խաղա 20 ինտելեկտուալ խաղ և մարզիր զրույցը, խոհանոցն ու քերականությունը։ Սեղմիր ցանկացած իսպաներեն նախադասության վրա՝ հայերեն թարգմանությունը տեսնելու համար։"
                    onOpen={handleTranslationOpened}
                    className="text-lg sm:text-xl text-slate-200 leading-relaxed max-w-2xl"
                  />

                  <div className="flex flex-wrap gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => jumpToProgram('p3', 0)}
                      className="px-7 py-4 rounded-2xl studio-gold-btn font-display font-extrabold text-lg inline-flex items-center gap-2.5 cursor-pointer"
                    >
                      <Tv className="w-5 h-5" />
                      <span>Ver Programa 3</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSection('rosco')}
                      className="px-7 py-4 rounded-2xl studio-sky-btn font-display font-bold text-lg inline-flex items-center gap-2.5 cursor-pointer"
                    >
                      <CircleDot className="w-5 h-5 text-sky-300" />
                      <span>Abrir El Rosco</span>
                    </button>
                  </div>

                  {/* Clean Studio Proof Strip */}
                  <div className="grid grid-cols-3 gap-6 pt-6 border-t border-sky-300/20 max-w-xl tabular-nums">
                    <div>
                      <div className="font-display font-extrabold text-3xl sm:text-4xl text-white">
                        {totalSubtitles.toLocaleString('es-ES')}
                      </div>
                      <div className="text-sm text-sky-200/90 mt-0.5">Subtítulos ES–HY</div>
                    </div>
                    <div>
                      <div className="font-display font-extrabold text-3xl sm:text-4xl text-amber-300">
                        {ALL_ROSCOS.length}
                      </div>
                      <div className="text-sm text-sky-200/90 mt-0.5">Roscos completos</div>
                    </div>
                    <div>
                      <div className="font-display font-extrabold text-3xl sm:text-4xl text-white">
                        {progress.totalPoints.toLocaleString('es-ES')}
                      </div>
                      <div className="text-sm text-sky-200/90 mt-0.5">Tus puntos</div>
                    </div>
                  </div>
                </div>

                {/* Iconic 27-Letter Illuminated Rosco Emblem */}
                <div className="lg:col-span-5 flex items-center justify-center">
                  <div className="relative w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] max-w-full select-none">
                    {/* Concentric Broadcast Halo */}
                    <div
                      className="absolute inset-2 rounded-full border border-sky-300/20 animate-slow-orbit"
                      style={{
                        background:
                          'conic-gradient(from 0deg, rgba(56,189,248,0.16), transparent 35%, rgba(251,191,36,0.2), transparent 72%, rgba(56,189,248,0.16))',
                      }}
                      aria-hidden="true"
                    />
                    <div
                      className="absolute inset-8 rounded-full bg-[#06183d]/90 border border-sky-300/25 shadow-inner"
                      aria-hidden="true"
                    />

                    {/* Central Prize Medallion */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-12">
                      <span className="text-xs font-mono text-sky-300 tracking-wide">Programa 3 · Bote</span>
                      <span className="font-display font-black text-3xl sm:text-4xl text-amber-300 mt-1 tabular-nums">
                        1.164.000 €
                      </span>
                      <span className="text-sm text-slate-200 mt-1">Antonio Ruiz · 1.091 líneas</span>
                      <button
                        type="button"
                        onClick={() => setSection('rosco')}
                        className="mt-5 px-5 py-2.5 rounded-xl studio-gold-btn font-display font-extrabold text-sm cursor-pointer"
                      >
                        Jugar ahora
                      </button>
                    </div>

                    {/* 27 Illuminated Letter Medallions */}
                    {DECORATIVE_LETTERS.map((letter, idx) => {
                      const angle = (idx / DECORATIVE_LETTERS.length) * Math.PI * 2 - Math.PI / 2;
                      const r = 152;
                      const cx = 185;
                      const cy = 185;
                      const x = cx + r * Math.cos(angle) - 16;
                      const y = cy + r * Math.sin(angle) - 16;
                      const isGold = idx === 0 || idx === 14;
                      const isGreen = idx % 4 === 1 && !isGold;
                      return (
                        <div
                          key={letter}
                          style={{ left: `${(x / 370) * 100}%`, top: `${(y / 370) * 100}%` }}
                          className={`absolute w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center font-display font-extrabold text-xs sm:text-sm border shadow-md ${
                            isGold
                              ? 'bg-gradient-to-b from-amber-300 to-amber-500 text-slate-950 border-amber-100 shadow-amber-400/50 scale-110'
                              : isGreen
                                ? 'bg-gradient-to-b from-emerald-400 to-emerald-600 text-slate-950 border-emerald-200'
                                : 'bg-gradient-to-b from-sky-400 to-blue-700 text-white border-sky-200/70'
                          }`}
                        >
                          {letter}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>

            {/* 6 Core Studio Modules Grid */}
            <section className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="font-display font-extrabold text-3xl text-white">Explora toda la academia</h2>
                  <p className="text-base text-slate-300 mt-1">
                    Todo el contenido en español natural · Traducción al armenio con un clic
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    num: '01',
                    icon: Tv,
                    title: 'Programa 3 — El Bote',
                    hy: 'Հաղորդում 3 — Անտոնիոյի գլխավոր մրցանակը',
                    meta: `${totalSubtitles.toLocaleString('es-ES')} subtítulos`,
                    desc: 'Episodio completo en HD (19/12/2017) con subtítulos sincronizados, traducción instantánea al armenio sin pausar el vídeo y salto directo por minuto.',
                    hyDesc: 'YouTube-ի 3-րդ ամբողջական թողարկումը՝ համաժամեցված իսպաներեն ենթագրերով և հայերեն թարգմանությամբ։',
                    action: () => jumpToProgram('p3', 0),
                  },
                  {
                    num: '02',
                    icon: CircleDot,
                    title: 'El Rosco (84 círculos)',
                    hy: 'Ռոսկո (84 շրջան)',
                    meta: '18 temas · A1–B2',
                    desc: 'Todos los roscos originales, el bote histórico de Antonio y 72 círculos temáticos de 27 letras para 1 jugador, 2 jugadores o CPU.',
                    hyDesc: 'Բոլոր բնօրինակ և 72 թեմատիկ 27-տառանի Ռոսկոները՝ 1, 2 խաղացողով կամ համակարգչի դեմ։',
                    action: () => setSection('rosco'),
                  },
                  {
                    num: '03',
                    icon: Gamepad2,
                    title: '20 Juegos intelectuales',
                    hy: '20 ինտելեկտուալ և դասական խաղեր',
                    meta: '26 retos interactivos',
                    desc: 'Crucigramas, Sopa de letras, Encadenadas, Contrarreloj, Números hasta un millón, Matemáticas, La silla azul y La pista musical.',
                    hyDesc: 'Խաչբառեր, տառերի ապուր, շղթայված բառեր, թվեր մինչև մեկ միլիոն, մաթեմատիկա և երաժշտական հուշում։',
                    action: () => setSection('juegos'),
                  },
                  {
                    num: '04',
                    icon: MessagesSquare,
                    title: 'Simulador de Conversación',
                    hy: 'Զրույցի սիմուլյատոր',
                    meta: '6 ámbitos · Juego de rol',
                    desc: 'Restaurante, aeropuerto, hotel, transporte, tiendas y vida cotidiana con diálogos reales, juego de rol y preguntas para clase.',
                    hyDesc: 'Ռեստորան, օդանավակայան, հյուրանոց, տրանսպորտ, խանութ և առօրյա երկխոսություններ։',
                    action: () => openPractice('conversacion'),
                  },
                  {
                    num: '05',
                    icon: ChefHat,
                    title: 'Cocina interactiva',
                    hy: 'Ինտերակտիվ խոհանոց',
                    meta: '6 recetas paso a paso',
                    desc: 'Prepara desayuno, pizza, tortilla española, ensalada, pasta y flan aprendiendo ingredientes, utensilios y verbos culinarios.',
                    hyDesc: 'Պատրաստիր 6 ուտեստ քայլ առ քայլ՝ սովորելով խոհանոցային բառապաշարն ու բայերը։',
                    action: () => openPractice('cocina'),
                  },
                  {
                    num: '06',
                    icon: GraduationCap,
                    title: 'Gramática y Diccionario',
                    hy: 'Քերականություն, բառարան և ընտրյալներ',
                    meta: '12 módulos · 2.001 palabras',
                    desc: 'Entrena todos los tiempos verbales, ser y estar, por y para, conjugaciones, tarjetas interactivas y diccionario español–armenio.',
                    hyDesc: 'Բայերի ժամանակներ, խոնարհումներ, 21 քերականական թեմա, քարտեր և 2.001-բառանոց բառարան։',
                    action: () => openPractice('gramatica'),
                  },
                ].map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.title}
                      onClick={card.action}
                      className="group p-6 sm:p-7 rounded-3xl studio-card studio-card-hover cursor-pointer flex flex-col justify-between gap-5"
                    >
                      <div className="space-y-3.5">
                        <div className="flex items-center justify-between gap-3">
                          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-400/25 to-indigo-500/35 border border-sky-300/30 flex items-center justify-center text-amber-300 group-hover:scale-105 transition-transform">
                            <Icon className="w-6 h-6" />
                          </div>
                          <span className="text-sm font-mono text-sky-200">
                            {card.num} · {card.meta}
                          </span>
                        </div>
                        <ClickTranslate
                          es={card.title}
                          hy={card.hy}
                          onOpen={handleTranslationOpened}
                          className="font-display font-extrabold text-white text-xl sm:text-2xl leading-snug"
                        />
                        <ClickTranslate
                          es={card.desc}
                          hy={card.hyDesc}
                          onOpen={handleTranslationOpened}
                          className="text-base text-slate-200/90 leading-relaxed"
                        />
                      </div>

                      <div className="pt-4 border-t border-sky-300/15 flex items-center justify-between text-base font-display font-bold text-amber-300 group-hover:text-amber-200 transition-colors">
                        <span>Abrir sección</span>
                        <span className="transition-transform group-hover:translate-x-1">→</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Featured Access to Programa 3 */}
            <section className="space-y-5">
              <h2 className="font-display font-extrabold text-3xl text-white">Episodio completo de televisión</h2>
              <div className="grid grid-cols-1 gap-5">
                {PROGRAMS.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => jumpToProgram(p.id, 0)}
                    className="p-6 sm:p-7 rounded-3xl studio-card studio-card-hover cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-5"
                  >
                    <div className="space-y-2.5 max-w-3xl">
                      <div className="flex flex-wrap items-center gap-3 text-sm font-mono">
                        <span className="text-sky-200">{p.dateLabel}</span>
                        <span className="text-amber-300 font-bold">{p.jackpot}</span>
                        <span className="text-slate-300">{totalSubtitles.toLocaleString('es-ES')} líneas sincronizadas</span>
                      </div>
                      <ClickTranslate
                        es={p.title}
                        hy={p.hyTitle}
                        onOpen={handleTranslationOpened}
                        className="font-display font-bold text-white text-xl sm:text-2xl leading-snug"
                      />
                      <p className="text-base text-slate-300">{p.subtitle}</p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        jumpToProgram(p.id, 0);
                      }}
                      className="studio-gold-btn px-6 py-3.5 rounded-2xl font-display font-extrabold text-base inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>Ver Programa 3</span>
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* PROGRAMS SECTION */}
        {section === 'programas' && (
          <ProgramPlayer
            programId={activeProgram}
            onSelectProgram={(id) => {
              setActiveProgram(id);
              setSeekSec(null);
            }}
            initialSeekSec={seekSec}
            onConsumedSeek={() => setSeekSec(null)}
            subtitleSize={progress.settings.subtitleSize}
            onChangeSubtitleSize={(sz) =>
              applyProgressUpdate((prev) => ({
                ...prev,
                settings: { ...prev.settings, subtitleSize: sz },
              }))
            }
            favorites={progress.favorites}
            onToggleFavorite={handleToggleFavorite}
            onTranslationOpened={handleTranslationOpened}
          />
        )}

        {/* EL ROSCO SECTION */}
        {section === 'rosco' && (
          <RoscoGame
            playerName={progress.playerName}
            soundEnabled={progress.settings.soundEnabled}
            defaultTimer={progress.settings.defaultTimer}
            onSaveRecord={(rec, extras) => handleSaveRecord(rec, extras)}
            onTranslationOpened={handleTranslationOpened}
          />
        )}

        {/* 20 INTELLECTUAL GAMES + LEGACY CLASSICS */}
        {section === 'juegos' && (
          <GamesHub
            playerName={progress.playerName}
            soundEnabled={progress.settings.soundEnabled}
            onSaveRecord={(rec) => handleSaveRecord(rec)}
            onTranslationOpened={handleTranslationOpened}
          />
        )}

        {/* PRACTICE HUB: Conversación, Cocina, Gramática, Vocabulario & Favoritos */}
        {section === 'practica' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 p-2.5 rounded-2xl studio-card">
              {(
                [
                  { id: 'conversacion', label: 'Conversación', icon: MessagesSquare },
                  { id: 'cocina', label: 'Cocina interactiva', icon: ChefHat },
                  { id: 'gramatica', label: 'Gramática', icon: GraduationCap },
                  { id: 'vocabulario', label: 'Diccionario y Favoritos', icon: BookMarked },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = practiceTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setPracticeTab(tab.id)}
                    className={`w-full py-3.5 px-4 rounded-xl font-display font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer transition-all ${
                      active
                        ? 'studio-gold-btn'
                        : 'text-slate-200 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <Icon className="w-5 h-5 shrink-0" />
                    <span className="truncate">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {practiceTab === 'conversacion' && (
              <ConversationSim
                playerName={progress.playerName}
                soundEnabled={progress.settings.soundEnabled}
                favorites={progress.favorites}
                onToggleFavorite={handleToggleFavorite}
                onCompleteConversation={(rec) => handleSaveRecord(rec, { conversationCompleted: true })}
                onTranslationOpened={handleTranslationOpened}
              />
            )}

            {practiceTab === 'cocina' && (
              <KitchenSim
                playerName={progress.playerName}
                soundEnabled={progress.settings.soundEnabled}
                onCookCompleted={(rec) => handleSaveRecord(rec, { recipeCooked: true })}
                onTranslationOpened={handleTranslationOpened}
              />
            )}

            {practiceTab === 'gramatica' && (
              <GrammarLab
                playerName={progress.playerName}
                soundEnabled={progress.settings.soundEnabled}
                onGrammarAnswer={handleGrammarAnswer}
                onTranslationOpened={handleTranslationOpened}
              />
            )}

            {practiceTab === 'vocabulario' && (
              <VocabHub
                favorites={progress.favorites}
                onToggleFavorite={handleToggleFavorite}
                onJumpToProgram={jumpToProgram}
                onTranslationOpened={handleTranslationOpened}
              />
            )}
          </div>
        )}

        {/* COMPETITION, RECORDS & ACHIEVEMENTS */}
        {section === 'records' && (
          <CompetitionHub
            progress={progress}
            onUpdatePlayerName={(name) => applyProgressUpdate((prev) => ({ ...prev, playerName: name }))}
            onUpdateSettings={(patch) =>
              applyProgressUpdate((prev) => ({
                ...prev,
                settings: { ...prev.settings, ...patch },
              }))
            }
            onResetProgress={() => setProgress(DEFAULT_PROGRESS)}
            onTranslationOpened={handleTranslationOpened}
          />
        )}
      </main>

      {/* Clean Studio Footer */}
      <footer className="border-t border-sky-300/25 bg-[#0c2561]/90 py-6 px-5 sm:px-8 text-sm text-sky-100">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="font-display font-bold text-white">
            PASAPALABRA · Academia Interactiva de Español
          </div>
          <div className="flex items-center gap-6">
            <button type="button" onClick={() => openPractice('vocabulario')} className="hover:text-amber-300 transition-colors cursor-pointer">
              Diccionario ES–HY
            </button>
            <button type="button" onClick={() => setSection('records')} className="hover:text-amber-300 transition-colors cursor-pointer inline-flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-amber-300" /> Récords y logros
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
