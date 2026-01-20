
export interface Quest {
  id: string;
  title: string;
  subtitle: string;
  xp: number;
  totalSteps?: number;
  completedSteps?: number;
  status: 'locked' | 'not-started' | 'in-progress' | 'completed';
  icon: 'math' | 'science' | 'history' | 'geography' | 'art' | 'default';
  color: string;
  topic?: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface QuizData {
  title: string;
  questions: QuizQuestion[];
}

export interface StudySession {
  id: string;
  durationMinutes: number;
  subject: string;
  completed: boolean;
}

export interface Voucher {
  id: string;
  title: string;
  partner: string;
  cost: number;
  category: 'food' | 'tech' | 'lifestyle';
  image: string;
}

export enum ViewState {
  LANDING = 'LANDING',
  HOME = 'HOME',
  QUESTS = 'QUESTS',
  FOCUS = 'FOCUS',
  PROFILE = 'PROFILE',
  QUIZ = 'QUIZ',
  SHOP = 'SHOP'
}

export const TOPICS = [
  "General Knowledge",
  "Mathematics",
  "Physics",
  "Biology",
  "History",
  "Literature",
  "Computer Science"
];
