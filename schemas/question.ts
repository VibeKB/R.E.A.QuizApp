export type QType = 'MCQ' | 'OX' | 'FILL';

export type Topic = '법률행위' | '물권법' | '계약법' | '민사특별법';

export type Difficulty = 1 | 2 | 3 | 4 | 5;

export interface Question {
  id: string;
  type: QType;
  topic: Topic;
  subtopic: string;
  tags: string[];
  difficulty: Difficulty;
  stem: string;
  choices?: string[];
  answer: string | boolean;
  explanation: string;
  rationale?: string;
  source?: string;
}

export interface QuizSession {
  id: string;
  questions: Question[];
  currentIndex: number;
  answers: (string | boolean)[];
  startTime: Date;
  endTime?: Date;
  mode: 'practice' | 'exam' | 'review';
}

export interface UserProgress {
  questionId: string;
  isCorrect: boolean;
  attempts: number;
  lastAttempt: Date;
  nextReview?: Date;
  bookmarked: boolean;
}

export interface FilterOptions {
  topics: Topic[];
  difficulties: Difficulty[];
  types: QType[];
  tags: string[];
  searchQuery: string;
}
