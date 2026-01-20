
export enum Difficulty {
  EASY = 'easy',
  MEDIUM = 'medium',
  HARD = 'hard'
}

export interface QuizSettings {
  topic: string;
  language: string;
  difficulty: Difficulty;
  numQuestions: number;
  timeLimit: number;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface QuizResult {
  date: string;
  topic: string;
  score: number;
  total: number;
  difficulty: Difficulty;
  language: string;
}

export interface UserProfile {
  username: string;
  avatarEmoji: string;
}

export enum AppState {
  SETUP = 'setup',
  LOADING = 'loading',
  QUIZ = 'quiz',
  RESULTS = 'results',
  PROFILE = 'profile'
}
