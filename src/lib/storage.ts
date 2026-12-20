import { DailyStats, SRSState } from '../types';

const SRS_KEY = 'mimi_srs_v1';
const STATS_KEY = 'mimi_daily_stats_v1';
const OUTLINES_KEY = 'mimi_essay_outlines_v1';
const CHECKLIST_KEY = 'mimi_checklist_v1';

export function todayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function loadSRS(): Record<string, SRSState> {
  try {
    return JSON.parse(localStorage.getItem(SRS_KEY) || '{}');
  } catch {
    return {};
  }
}

export function saveSRS(map: Record<string, SRSState>) {
  localStorage.setItem(SRS_KEY, JSON.stringify(map));
}

export function rateCard(prev: SRSState | undefined, rating: 'again' | 'good' | 'easy'): SRSState {
  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;
  const base: SRSState = prev ?? { intervalDays: 0, ease: 2.3, reps: 0, dueAt: now };

  if (rating === 'again') {
    return {
      intervalDays: 0,
      ease: Math.max(1.3, base.ease - 0.2),
      reps: 0,
      dueAt: now + 10 * 60 * 1000, // 10 minutes later
      lastRating: 'again',
    };
  }
  if (rating === 'good') {
    const nextInterval = base.reps === 0 ? 1 : base.reps === 1 ? 3 : Math.round(base.intervalDays * base.ease);
    return {
      intervalDays: nextInterval,
      ease: base.ease,
      reps: base.reps + 1,
      dueAt: now + nextInterval * dayMs,
      lastRating: 'good',
    };
  }
  // easy
  const nextInterval = base.reps === 0 ? 3 : Math.round(Math.max(2, base.intervalDays) * (base.ease + 0.3));
  return {
    intervalDays: nextInterval,
    ease: Math.min(2.8, base.ease + 0.15),
    reps: base.reps + 1,
    dueAt: now + nextInterval * dayMs,
    lastRating: 'easy',
  };
}

export function loadTodayStats(): DailyStats {
  const key = todayKey();
  try {
    const all: Record<string, DailyStats> = JSON.parse(localStorage.getItem(STATS_KEY) || '{}');
    return (
      all[key] || {
        date: key,
        flashcardsReviewed: 0,
        mathSolved: 0,
        mathCorrect: 0,
        englishSolved: 0,
        englishCorrect: 0,
        chineseCompleted: 0,
      }
    );
  } catch {
    return {
      date: key,
      flashcardsReviewed: 0,
      mathSolved: 0,
      mathCorrect: 0,
      englishSolved: 0,
      englishCorrect: 0,
      chineseCompleted: 0,
    };
  }
}

export function bumpStats(updater: (s: DailyStats) => DailyStats): DailyStats {
  const key = todayKey();
  let all: Record<string, DailyStats> = {};
  try {
    all = JSON.parse(localStorage.getItem(STATS_KEY) || '{}');
  } catch {
    all = {};
  }
  const current = loadTodayStats();
  const next = updater(current);
  all[key] = next;
  localStorage.setItem(STATS_KEY, JSON.stringify(all));
  return next;
}

export interface SavedOutline {
  promptId: string;
  baseline: string;
  contrast: string;
  detail: string;
  insight: string;
  updatedAt: number;
}

export function loadOutlines(): Record<string, SavedOutline> {
  try {
    return JSON.parse(localStorage.getItem(OUTLINES_KEY) || '{}');
  } catch {
    return {};
  }
}

export function saveOutline(outline: SavedOutline) {
  const all = loadOutlines();
  all[outline.promptId] = outline;
  localStorage.setItem(OUTLINES_KEY, JSON.stringify(all));
}

export function loadChecklist(): Record<string, boolean> {
  try {
    return JSON.parse(localStorage.getItem(CHECKLIST_KEY) || '{}');
  } catch {
    return {};
  }
}

export function saveChecklist(map: Record<string, boolean>) {
  localStorage.setItem(CHECKLIST_KEY, JSON.stringify(map));
}
