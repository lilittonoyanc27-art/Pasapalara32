import type { AchievementDef, FavoriteItem, GameRecord, UserProgress } from './types';

const STORAGE_KEY = 'pasapalabra_academia_progress_v3';

export const DEFAULT_PROGRESS: UserProgress = {
  playerName: 'Jugador 1',
  totalPoints: 0,
  bestStreak: 0,
  currentStreak: 0,
  totalCorrect: 0,
  totalWrong: 0,
  gamesPlayed: 0,
  roscosCompleted: 0,
  roscosPerfect: 0,
  cpuWins: 0,
  recipesCooked: 0,
  conversationsCompleted: 0,
  grammarCompleted: 0,
  translationsOpened: 0,
  records: [],
  favorites: [],
  unlockedAchievements: [],
  settings: {
    subtitleSize: 'md',
    soundEnabled: true,
    defaultTimer: 180,
  },
};

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'ach-primer-paso',
    title: 'Primer acierto en plató',
    hyTitle: 'Առաջին ճիշտ պատասխանը ստուդիայում',
    description: 'Consigue tu primera respuesta correcta en cualquier prueba o juego.',
    hyDescription: 'Ստացիր քո առաջին ճիշտ պատասխանը ցանկացած խաղում։',
    tier: 'Bronce',
    check: (p) => p.totalCorrect >= 1,
  },
  {
    id: 'ach-racha-5',
    title: 'Racha imparable (x5)',
    hyTitle: 'Անկասելի շարք (x5)',
    description: 'Encadena 5 aciertos seguidos sin fallar.',
    hyDescription: 'Կատարիր 5 ճիշտ պատասխան անընդմեջ՝ առանց սխալվելու։',
    tier: 'Bronce',
    check: (p) => p.bestStreak >= 5,
  },
  {
    id: 'ach-traductor',
    title: 'Explorador bilingüe',
    hyTitle: 'Երկլեզու հետազոտող',
    description: 'Abre al menos 15 traducciones al armenio estudiando.',
    hyDescription: 'Սովորելու ընթացքում բացիր առնվազն 15 հայերեն թարգմանություն։',
    tier: 'Bronce',
    check: (p) => p.translationsOpened >= 15,
  },
  {
    id: 'ach-rosco-1',
    title: 'Concursante de El Rosco',
    hyTitle: 'Ռոսկոյի մասնակից',
    description: 'Completa tu primer círculo completo de El Rosco.',
    hyDescription: 'Ավարտիր քո առաջին ամբողջական Ռոսկոն։',
    tier: 'Plata',
    check: (p) => p.roscosCompleted >= 1,
  },
  {
    id: 'ach-cpu-win',
    title: 'Vencedor de la máquina',
    hyTitle: 'Համակարգչի հաղթող',
    description: 'Derrota al ordenador en una partida competitiva.',
    hyDescription: 'Հաղթիր համակարգչին մրցակցային խաղում։',
    tier: 'Plata',
    check: (p) => p.cpuWins >= 1,
  },
  {
    id: 'ach-chef',
    title: 'Chef en español',
    hyTitle: 'Իսպանախոս շեֆ-խոհարար',
    description: 'Completa una receta entera en Cocina interactiva.',
    hyDescription: 'Պատրաստիր ամբողջական ուտեստ Ինտերակտիվ խոհանոցում։',
    tier: 'Plata',
    check: (p) => p.recipesCooked >= 1,
  },
  {
    id: 'ach-conversador',
    title: 'Conversador natural',
    hyTitle: 'Բնական զրուցակից',
    description: 'Supera 2 simulaciones del Simulador de conversación.',
    hyDescription: 'Հաղթահարիր 2 իրավիճակ Զրույցի սիմուլյատորում։',
    tier: 'Plata',
    check: (p) => p.conversationsCompleted >= 2,
  },
  {
    id: 'ach-gramatico',
    title: 'Maestro de gramática',
    hyTitle: 'Քերականության վարպետ',
    description: 'Completa 10 ejercicios en el Laboratorio de gramática.',
    hyDescription: 'Լուծիր 10 վարժություն Քերականության լաբորատորիայում։',
    tier: 'Oro',
    check: (p) => p.grammarCompleted >= 10,
  },
  {
    id: 'ach-50-aciertos',
    title: 'Leyenda del diccionario',
    hyTitle: 'Բառարանի լեգենդ',
    description: 'Alcanza 50 aciertos acumulados en la plataforma.',
    hyDescription: 'Հասիր ընդհանուր 50 ճիշտ պատասխանի հարթակում։',
    tier: 'Oro',
    check: (p) => p.totalCorrect >= 50,
  },
  {
    id: 'ach-bote',
    title: '¡El Gran Bote de Pasapalabra!',
    hyTitle: 'Պասապալաբրայի Մեծ Գլխավոր մրցանակը',
    description: 'Completa un Rosco perfecto de 27/27 aciertos sin errores.',
    hyDescription: 'Ավարտիր կատարյալ Ռոսկո՝ 27/27 ճիշտ պատասխանով առանց սխալի։',
    tier: 'Platino',
    check: (p) => p.roscosPerfect >= 1,
  },
];

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      settings: { ...DEFAULT_PROGRESS.settings, ...(parsed.settings || {}) },
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(p: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function normalizeSpanish(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/ñ/g, '__enie__')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/__enie__/g, 'ñ')
    .replace(/[¡!¿?.,;:«»"'()-]/g, '')
    .replace(/\s+/g, ' ');
}

export function matchesSpanishAnswer(input: string, target: string, accepted: string[] = []): boolean {
  const normInput = normalizeSpanish(input);
  if (!normInput) return false;
  const targets = [target, ...accepted].map(normalizeSpanish);
  return targets.some((t) => t === normInput || t.replace(/^el |^la |^los |^las |^un |^una /, '') === normInput);
}

export function playTone(kind: 'ok' | 'err' | 'pass' | 'win' | 'tick', enabled = true): void {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    const now = ctx.currentTime;
    if (kind === 'ok') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.14);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.23);
    } else if (kind === 'err') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.2);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.26);
    } else if (kind === 'pass') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.start(now);
      osc.stop(now + 0.13);
    } else if (kind === 'win') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.1);
      osc.frequency.setValueAtTime(783.99, now + 0.2);
      osc.frequency.setValueAtTime(1046.5, now + 0.3);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      osc.start(now);
      osc.stop(now + 0.56);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.06);
    }
  } catch {
    // Ignore audio context errors on restricted browsers
  }
}

export function speakSpanish(text: string, rate = 0.95): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'es-ES';
    utter.rate = rate;
    window.speechSynthesis.speak(utter);
  } catch {
    // Ignore speech synthesis errors
  }
}

export function formatTimeSec(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

export function createRecord(partial: Omit<GameRecord, 'id' | 'dateIso'>): GameRecord {
  return {
    ...partial,
    id: `rec-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    dateIso: new Date().toISOString(),
  };
}

export function toggleFavoriteItem(list: FavoriteItem[], item: FavoriteItem): FavoriteItem[] {
  const exists = list.some((x) => x.id === item.id);
  return exists ? list.filter((x) => x.id !== item.id) : [item, ...list];
}
