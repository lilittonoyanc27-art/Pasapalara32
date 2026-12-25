export type SubtitleTuple = [number, string, string, string, boolean?];

export interface SubtitleLine {
  id: string;
  index: number;
  timecode: string;
  startSec: number;
  endSec: number;
  es: string;
  hy: string;
  segment: string;
  unclear?: boolean;
  notes?: (string | { term: string; hy: string; esNote: string })[];
}

export interface ProgramInfo {
  id: 'p1' | 'p2' | 'p3';
  title: string;
  hyTitle: string;
  subtitle: string;
  hySubtitle: string;
  youtubeId: string;
  youtubeUrl: string;
  contestants: string;
  guests: string;
  jackpot: string;
  dateLabel: string;
  esDescription: string;
  hyDescription: string;
  segments: string[];
}

export interface RoscoItem {
  id: string;
  letter: string;
  mode: 'Empieza por' | 'Contiene la' | 'Contiene la letra';
  definition: string;
  hyDefinition: string;
  answer: string;
  acceptedAnswers?: string[];
  hyAnswer: string;
  example?: string;
  hyExample?: string;
  explanation?: string;
  hyExplanation?: string;
  source?: string;
}

export interface RoscoSet {
  id: string;
  title: string;
  hyTitle: string;
  level: 'Original' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
  topic?: string;
  hyTopic?: string;
  description: string;
  hyDescription: string;
  source?: string;
  items: RoscoItem[];
}

export interface VocabEntry {
  id: string;
  word: string;
  episode: string;
  level: string;
  category: string;
  hyCategory: string;
  definition: string;
  hy: string;
  hyDefinition: string;
  example: string;
  hyExample: string;
  synonyms?: string[];
  antonyms?: string[];
  timecode?: string;
  startSec?: number;
}

export interface ExpressionEntry {
  id: string;
  expression: string;
  episode: string;
  timecode?: string;
  startSec?: number;
  explanation: string;
  hy: string;
  hyExplanation: string;
  examples: { es: string; hy: string; source?: string }[];
  exercise?: QuizQuestionLegacy;
}

export interface QuizOptionLegacy {
  id: string;
  text: string;
  hy: string;
  isCorrect: boolean;
  wrongReason?: string;
  hyWrongReason?: string;
}

export interface QuizQuestionLegacy {
  id: string;
  topic?: string;
  hyTopic?: string;
  prompt?: string;
  hyPrompt?: string;
  statement?: string;
  hyStatement?: string;
  isTrue?: boolean;
  sentenceWithBlank?: string;
  hySentenceWithBlank?: string;
  correctText?: string;
  acceptedTexts?: string[];
  options?: QuizOptionLegacy[];
  explanation: string;
  hyExplanation: string;
  example?: string;
  hyExample?: string;
  difficulty?: string;
  episode?: string;
  youtubeId?: string;
  startSec?: number;
  endSec?: number;
  timecode?: string;
  type?: string;
  hyType?: string;
  transcriptSnippet?: string;
  hyTranscriptSnippet?: string;
}

export interface SillaAzulItem {
  id: string;
  letter: string;
  definition: string;
  hyDefinition: string;
  answer: string;
  acceptedAnswers?: string[];
  hyAnswer: string;
  example?: string;
  hyExample?: string;
  source?: string;
}

export interface SillaAzulRound {
  id: string;
  title: string;
  hyTitle: string;
  letters: [string, string];
  source: string;
  itemsA: SillaAzulItem[];
  itemsB: SillaAzulItem[];
}

export interface SopaBoard {
  id: string;
  title: string;
  hyTitle: string;
  level?: string;
  words: { word: string; hy: string; clue: string; hyClue: string }[];
}

export interface PistaMusicalItem {
  id: string;
  episode: string;
  youtubeId: string;
  startSec: number;
  endSec: number;
  timecode: string;
  year: string;
  clueEs: string;
  clueHy: string;
  options: QuizOptionLegacy[];
  explanation: string;
  hyExplanation: string;
}

export interface LegacyGamesBank {
  sillaAzul: SillaAzulRound[];
  unaDeCuatro: QuizQuestionLegacy[];
  sopaDeLetras: SopaBoard[];
  pistaMusical: PistaMusicalItem[];
  sinonimosAntonimos: QuizQuestionLegacy[];
  millonario: QuizQuestionLegacy[];
  verdaderoFalso: QuizQuestionLegacy[];
  escuchaYResponde: QuizQuestionLegacy[];
  completaLaFrase: QuizQuestionLegacy[];
  elIntruso: QuizQuestionLegacy[];
  categorias: { id?: string; word: string; hy: string; category: string; example?: string; hyExample?: string }[];
  comprensionAuditiva: QuizQuestionLegacy[];
}

export interface GrammarTopicLegacy {
  id: string;
  title: string;
  hyTitle: string;
  level: string;
  formula: string;
  explanation: string;
  hyExplanation: string;
  examples: { es: string; hy: string; source?: string; timecode?: string }[];
  exercises?: QuizQuestionLegacy[];
}

export type CompetitionMode = 'solo' | 'two_players' | 'vs_cpu';
export type CpuDifficulty = 'facil' | 'medio' | 'dificil';

export interface GameRecord {
  id: string;
  playerName: string;
  gameId: string;
  gameTitle: string;
  mode: CompetitionMode;
  opponentName?: string;
  score: number;
  opponentScore?: number;
  correct: number;
  wrong: number;
  streak: number;
  durationSec: number;
  level: string;
  won?: boolean;
  dateIso: string;
}

export interface FavoriteItem {
  id: string;
  type: 'subtitle' | 'vocab' | 'expression' | 'dialogue' | 'recipe';
  es: string;
  hy: string;
  meta: string;
  programId?: 'p1' | 'p2' | 'p3';
  startSec?: number;
}

export interface AchievementDef {
  id: string;
  title: string;
  hyTitle: string;
  description: string;
  hyDescription: string;
  tier: 'Bronce' | 'Plata' | 'Oro' | 'Platino';
  check: (p: UserProgress) => boolean;
}

export interface UserProgress {
  playerName: string;
  totalPoints: number;
  bestStreak: number;
  currentStreak: number;
  totalCorrect: number;
  totalWrong: number;
  gamesPlayed: number;
  roscosCompleted: number;
  roscosPerfect: number;
  cpuWins: number;
  recipesCooked: number;
  conversationsCompleted: number;
  grammarCompleted: number;
  translationsOpened: number;
  records: GameRecord[];
  favorites: FavoriteItem[];
  unlockedAchievements: string[];
  settings: {
    subtitleSize: 'sm' | 'md' | 'lg' | 'xl';
    soundEnabled: boolean;
    defaultTimer: number;
  };
}
