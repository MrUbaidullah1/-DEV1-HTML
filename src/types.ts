export type AppLanguage = 'en' | 'ha' | 'ar';
export type AppTheme = 'dark' | 'light' | 'system';

export interface UserProgress {
  username: string;
  xp: number;
  completedLessons: string[]; // lessonIds
  quizzesTaken: number;
  quizScores: { [lessonId: string]: number }; // percentage scores
  streak: number;
  lastActiveDate: string; // YYYY-MM-DD
  language: AppLanguage;
  theme: AppTheme;
  playgroundCode: string;
  avatar: string; // Emoji avatar icon
  unlockedAchievements: string[]; // achievementIds
  accentColor?: 'sky' | 'green' | 'purple' | 'red';
  dailyReminders?: boolean;
  speechRate?: '0.8x' | '1.0x' | '1.2x';
  learningMode?: boolean;
  autoReadQuizzes?: boolean;
}

export type QuestionType = 'multiple-choice' | 'match-items' | 'true-false' | 'fill-in-the-blank';

export interface BaseQuestion {
  id: string;
  type: QuestionType;
  prompt: string;
  explanation: string;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'multiple-choice';
  options: string[];
  correctAnswer: string;
}

export interface MatchItemsQuestion extends BaseQuestion {
  type: 'match-items';
  pairs: { left: string; right: string }[];
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: 'true-false';
  correctAnswer: boolean;
}

export interface FillBlankQuestion extends BaseQuestion {
  type: 'fill-in-the-blank';
  template: string; // e.g. "The <a> element is used to define <blank>."
  correctKeywords: string[]; // acceptable entries, case-insensitive
}

export type QuizQuestion =
  | MultipleChoiceQuestion
  | MatchItemsQuestion
  | TrueFalseQuestion
  | FillBlankQuestion;

export interface Lesson {
  id: string;
  level: number;
  title: string;
  titleHa?: string;
  titleAr?: string;
  readTime: string;
  analogy: {
    object: string;
    objectHa?: string;
    objectAr?: string;
    analogyText: string;
    analogyTextHa?: string;
    analogyTextAr?: string;
  };
  simpleExplanation: string;
  simpleExplanationHa?: string;
  simpleExplanationAr?: string;
  keyConcepts: {
    term: string;
    def: string;
    defHa?: string;
    defAr?: string;
  }[];
  exampleCode: string;
  exampleExplanation: string;
  exampleExplanationHa?: string;
  exampleExplanationAr?: string;
  quizQuestions: QuizQuestion[];
}

export interface LevelConfig {
  level: number;
  title: string;
  titleHa: string;
  titleAr: string;
  desc: string;
  descHa: string;
  descAr: string;
  icon: string; // lucide icon name
}

export interface GlossaryItem {
  term: string;
  pronunciation?: string;
  definition: string;
  definitionHa: string;
  definitionAr: string;
  example?: string;
}

export interface Achievement {
  id: string;
  title: string;
  titleHa: string;
  titleAr: string;
  desc: string;
  descHa: string;
  descAr: string;
  icon: string; // emoji or medal key
  xpReward: number;
}
