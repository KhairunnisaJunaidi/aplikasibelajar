export type AppRoute = 'home' | 'math' | 'bahasa' | 'progress';

export type OptionLetter = 'A' | 'B' | 'C' | 'D';

export const OPTION_LETTERS: OptionLetter[] = ['A', 'B', 'C', 'D'];

export type MathCategoryId =
  | 'penjumlahan-belasan'
  | 'pengurangan-belasan'
  | 'penjumlahan-puluhan'
  | 'pengurangan-puluhan'
  | 'campuran';

export type MathAnswerMode = 'pilihan' | 'isian';

export interface MathQuestion {
  id: string;
  category: Exclude<MathCategoryId, 'campuran'>;
  a: number;
  b: number;
  operator: '+' | '-';
  answer: number;
  options: number[];
  correctIndex: number;
  explanation: string;
  storyContext: string;
}

export type BahasaSectionId = 'A' | 'B' | 'C' | 'D' | 'E';

export interface ReadingPassage {
  id: string;
  title: string;
  rangeLabel: string;
  text: string;
}

export interface BahasaQuestion {
  id: number;
  section: BahasaSectionId;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number; // 0 = A, 1 = B, 2 = C, 3 = D
  passageId?: string;
  explanation: string;
}

export interface SubjectFillItem {
  id: string;
  before: string;
  after: string;
  targetType: 'Subjek' | 'Kata Kerja' | 'Kata Tanya' | 'Kata Benda';
  options: [string, string, string, string];
  correctIndex: number;
  hint: string;
  explanation: string;
}

export interface MathCategoryProgress {
  answered: number;
  correct: number;
  roundsCompleted: number;
}

export interface LearningProgress {
  totalStars: number;
  flamesExtinguished: number;
  currentStreak: number;
  bestStreak: number;
  mathByCategory: Record<Exclude<MathCategoryId, 'campuran'>, MathCategoryProgress>;
  bahasaAnswered: Record<number, 'correct' | 'wrong'>;
  subjectFillCompleted: Record<string, boolean>;
  soundEnabled: boolean;
}
