export type TabId = 'home' | 'flashcards' | 'math' | 'english' | 'chinese' | 'bookmarks';

export type FlashcardDeck = 'all' | 'english_dianfan' | 'english_spelling' | 'chinese_wenyan' | 'history_mix' | 'politics_bio';

export interface Flashcard {
  id: string;
  deck: Exclude<FlashcardDeck, 'all'>;
  deckLabel: string;
  front: string;
  hint?: string;
  back: string;
  example: string;
  pitfall: string;
}

export interface SRSState {
  intervalDays: number;
  ease: number;
  reps: number;
  dueAt: number; // timestamp ms
  lastRating?: 'again' | 'good' | 'easy';
}

export interface MathQuestion {
  id: string;
  category: 'sign' | 'coeff' | 'dms' | 'fraction_eq' | 'geometry';
  categoryLabel: string;
  prompt: string;
  subPrompt?: string;
  answer: string;
  acceptedAnswers: string[];
  unit?: string;
  trapNote: string;
  solutionSteps: string[];
  /** Optional guided step-by-step blanks for geometry proof */
  guidedBlanks?: {
    before: string;
    answer: string;
    accepted: string[];
    after: string;
  }[];
}

export interface EnglishDrill {
  id: string;
  category: 'verb_base' | 'prep_at' | 'uncountable' | 'phrase' | 'rewrite';
  categoryLabel: string;
  mode: 'fix' | 'transform' | 'fill';
  prompt: string;
  brokenSentence?: string;
  answer: string;
  acceptedAnswers: string[];
  ruleTag: string;
  explanation: string;
}

export interface ChineseSummaryDrill {
  id: string;
  source: string;
  context: string;
  question: string;
  mimiOldAnswer?: string;
  standardAnswer: string;
  requiredElements: {
    label: string; // e.g. '主语', '核心动词', '结果'
    keywords: string[];
    idealText: string;
  }[];
  tip: string;
}

export interface EssayPrompt {
  id: string;
  title: string;
  material: string;
  focusQuestion: string;
  sampleOutline: {
    baseline: string;
    contrast: string;
    detail: string;
    insight: string;
  };
}

export interface DailyStats {
  date: string; // YYYY-MM-DD
  flashcardsReviewed: number;
  mathSolved: number;
  mathCorrect: number;
  englishSolved: number;
  englishCorrect: number;
  chineseCompleted: number;
}
