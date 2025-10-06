import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Question, QuizSession, UserProgress, FilterOptions } from '@/schemas/question';

interface QuizStore {
  currentSession: QuizSession | null;
  userProgress: Record<string, UserProgress>;
  filters: FilterOptions;
  bookmarks: Set<string>;
  
  startQuiz: (questions: Question[], mode: 'practice' | 'exam' | 'review') => void;
  answerQuestion: (answer: string | boolean) => void;
  nextQuestion: () => void;
  previousQuestion: () => void;
  finishQuiz: () => void;
  
  updateProgress: (questionId: string, isCorrect: boolean) => void;
  toggleBookmark: (questionId: string) => void;
  
  setFilters: (filters: Partial<FilterOptions>) => void;
  resetFilters: () => void;
  
  getStats: () => {
    totalQuestions: number;
    correctAnswers: number;
    accuracy: number;
    bookmarkedCount: number;
  };
}

const defaultFilters: FilterOptions = {
  topics: [],
  difficulties: [],
  types: [],
  tags: [],
  searchQuery: '',
};

export const useQuizStore = create<QuizStore>()(
  persist(
    (set, get) => ({
      currentSession: null,
      userProgress: {},
      filters: defaultFilters,
      bookmarks: new Set(),
      
      startQuiz: (questions, mode) => {
        const session: QuizSession = {
          id: Date.now().toString(),
          questions,
          currentIndex: 0,
          answers: [],
          startTime: new Date(),
          mode,
        };
        set({ currentSession: session });
      },
      
      answerQuestion: (answer) => {
        const { currentSession } = get();
        if (!currentSession) return;
        
        const newAnswers = [...currentSession.answers];
        newAnswers[currentSession.currentIndex] = answer;
        
        set({
          currentSession: {
            ...currentSession,
            answers: newAnswers,
          },
        });
      },
      
      nextQuestion: () => {
        const { currentSession } = get();
        if (!currentSession) return;
        
        if (currentSession.currentIndex < currentSession.questions.length - 1) {
          set({
            currentSession: {
              ...currentSession,
              currentIndex: currentSession.currentIndex + 1,
            },
          });
        }
      },
      
      previousQuestion: () => {
        const { currentSession } = get();
        if (!currentSession) return;
        
        if (currentSession.currentIndex > 0) {
          set({
            currentSession: {
              ...currentSession,
              currentIndex: currentSession.currentIndex - 1,
            },
          });
        }
      },
      
      finishQuiz: () => {
        const { currentSession } = get();
        if (!currentSession) return;
        
        set({
          currentSession: {
            ...currentSession,
            endTime: new Date(),
          },
        });
      },
      
      updateProgress: (questionId, isCorrect) => {
        const { userProgress } = get();
        const existing = userProgress[questionId];
        
        const newProgress: UserProgress = {
          questionId,
          isCorrect,
          attempts: (existing?.attempts || 0) + 1,
          lastAttempt: new Date(),
          bookmarked: existing?.bookmarked || false,
        };
        
        set({
          userProgress: {
            ...userProgress,
            [questionId]: newProgress,
          },
        });
      },
      
      toggleBookmark: (questionId) => {
        const { bookmarks, userProgress } = get();
        const newBookmarks = new Set(bookmarks);
        const isBookmarked = newBookmarks.has(questionId);
        
        if (isBookmarked) {
          newBookmarks.delete(questionId);
        } else {
          newBookmarks.add(questionId);
        }
        
        const existing = userProgress[questionId];
        if (existing) {
          set({
            bookmarks: newBookmarks,
            userProgress: {
              ...userProgress,
              [questionId]: {
                ...existing,
                bookmarked: !isBookmarked,
              },
            },
          });
        } else {
          set({ bookmarks: newBookmarks });
        }
      },
      
      setFilters: (newFilters) => {
        set({
          filters: {
            ...get().filters,
            ...newFilters,
          },
        });
      },
      
      resetFilters: () => {
        set({ filters: defaultFilters });
      },
      
      getStats: () => {
        const { userProgress, bookmarks } = get();
        const progressValues = Object.values(userProgress);
        const totalQuestions = progressValues.length;
        const correctAnswers = progressValues.filter(p => p.isCorrect).length;
        const accuracy = totalQuestions > 0 ? (correctAnswers / totalQuestions) * 100 : 0;
        
        return {
          totalQuestions,
          correctAnswers,
          accuracy,
          bookmarkedCount: bookmarks.size,
        };
      },
    }),
    {
      name: 'quiz-storage',
      partialize: (state) => ({
        userProgress: state.userProgress,
        bookmarks: state.bookmarks,
      }),
    }
  )
);
