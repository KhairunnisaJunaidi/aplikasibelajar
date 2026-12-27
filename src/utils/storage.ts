import { LearningProgress } from '../types/learning';

const PROGRESS_KEY = 'akademi_damkar_khalid_progress_v1';
const AUTH_KEY = 'akademi_damkar_khalid_auth_v1';

export const DEFAULT_PROGRESS: LearningProgress = {
  totalStars: 0,
  flamesExtinguished: 0,
  currentStreak: 0,
  bestStreak: 0,
  mathByCategory: {
    'penjumlahan-belasan': { answered: 0, correct: 0, roundsCompleted: 0 },
    'pengurangan-belasan': { answered: 0, correct: 0, roundsCompleted: 0 },
    'penjumlahan-puluhan': { answered: 0, correct: 0, roundsCompleted: 0 },
    'pengurangan-puluhan': { answered: 0, correct: 0, roundsCompleted: 0 },
  },
  bahasaAnswered: {},
  subjectFillCompleted: {},
  soundEnabled: true,
};

export function loadProgress(): LearningProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return structuredClone(DEFAULT_PROGRESS);
    const parsed = JSON.parse(raw) as Partial<LearningProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      mathByCategory: {
        ...DEFAULT_PROGRESS.mathByCategory,
        ...(parsed.mathByCategory ?? {}),
      },
      bahasaAnswered: parsed.bahasaAnswered ?? {},
      subjectFillCompleted: parsed.subjectFillCompleted ?? {},
    };
  } catch {
    return structuredClone(DEFAULT_PROGRESS);
  }
}

export function saveProgress(progress: LearningProgress): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage quota failures
  }
}

export function loadAuthState(): boolean {
  try {
    return localStorage.getItem(AUTH_KEY) === 'khalid_ok';
  } catch {
    return false;
  }
}

export function saveAuthState(loggedIn: boolean): void {
  try {
    if (loggedIn) {
      localStorage.setItem(AUTH_KEY, 'khalid_ok');
    } else {
      localStorage.removeItem(AUTH_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

export function getDamkarRank(flames: number): {
  title: string;
  nextTitle: string | null;
  minFlames: number;
  maxFlames: number;
} {
  if (flames < 15) {
    return { title: 'Kadet Damkar', nextTitle: 'Petugas Air', minFlames: 0, maxFlames: 15 };
  }
  if (flames < 40) {
    return { title: 'Petugas Air', nextTitle: 'Penyelamat Cilik', minFlames: 15, maxFlames: 40 };
  }
  if (flames < 80) {
    return { title: 'Penyelamat Cilik', nextTitle: 'Kapten Damkar', minFlames: 40, maxFlames: 80 };
  }
  if (flames < 140) {
    return { title: 'Kapten Damkar', nextTitle: 'Komandan Khalid', minFlames: 80, maxFlames: 140 };
  }
  return { title: 'Komandan Khalid', nextTitle: null, minFlames: 140, maxFlames: 140 };
}
