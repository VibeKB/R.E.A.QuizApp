'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useQuizStore } from '@/lib/store';
import { loadQuestions } from '@/lib/loader';
import { QuestionCard } from '@/components/QuestionCard';
import { cn } from '@/lib/utils';
import { ArrowLeft, RotateCcw, BookOpen } from 'lucide-react';

export default function ReviewPage() {
  const router = useRouter();
  const [questions, setQuestions] = useState<any[]>([]);
  const [wrongQuestions, setWrongQuestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showExplanation, setShowExplanation] = useState(false);
  
  const { userProgress, bookmarks } = useQuizStore();

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await loadQuestions();
        setQuestions(data);
        
        // 틀린 문제들 필터링
        const wrongIds = Object.entries(userProgress)
          .filter(([_, progress]) => !progress.isCorrect)
          .map(([questionId, _]) => questionId);
        
        const wrong = data.filter(q => wrongIds.includes(q.id));
        setWrongQuestions(wrong);
      } catch (error) {
        console.error('Failed to load questions:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [userProgress]);

  const handleBookmark = (questionId: string) => {
    useQuizStore.getState().toggleBookmark(questionId);
  };

  const handleRetry = () => {
    if (wrongQuestions.length > 0) {
      useQuizStore.getState().startQuiz(wrongQuestions, 'review');
      router.push('/quiz/practice');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">문제를 불러오는 중...</p>
        </div>
      </div>
    );
  }

  const bookmarkQuestions = questions.filter(q => bookmarks.has(q.id));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더 */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft size={20} />
              <span>뒤로</span>
            </button>
            
            <h1 className="text-xl font-semibold text-gray-900">오답 노트</h1>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowExplanation(!showExplanation)}
                className={cn(
                  'px-3 py-1 rounded-full text-xs font-medium transition-colors',
                  showExplanation
                    ? 'bg-blue-100 text-blue-800'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                )}
              >
                {showExplanation ? '해설 숨기기' : '해설 보기'}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* 통계 카드 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="card p-4">
            <div className="flex items-center gap-3">
              <BookOpen size={24} className="text-red-600" />
              <div>
                <div className="text-2xl font-bold text-gray-900">{wrongQuestions.length}</div>
                <div className="text-sm text-gray-600">틀린 문제</div>
              </div>
            </div>
          </div>
          
          <div className="card p-4">
            <div className="flex items-center gap-3">
              <BookOpen size={24} className="text-yellow-600" />
              <div>
                <div className="text-2xl font-bold text-gray-900">{bookmarkQuestions.length}</div>
                <div className="text-sm text-gray-600">북마크</div>
              </div>
            </div>
          </div>
          
          <div className="card p-4">
            <div className="flex items-center gap-3">
              <RotateCcw size={24} className="text-blue-600" />
              <div>
                <div className="text-2xl font-bold text-gray-900">
                  {Object.keys(userProgress).length}
                </div>
                <div className="text-sm text-gray-600">총 학습</div>
              </div>
            </div>
          </div>
        </div>

        {/* 액션 버튼 */}
        {wrongQuestions.length > 0 && (
          <div className="mb-6">
            <button
              onClick={handleRetry}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              <RotateCcw size={20} />
              틀린 문제 다시 풀기 ({wrongQuestions.length}개)
            </button>
          </div>
        )}

        {/* 틀린 문제 목록 */}
        <div className="space-y-4">
          {wrongQuestions.length > 0 ? (
            wrongQuestions.map((question) => {
              const progress = userProgress[question.id];
              return (
                <div key={question.id} className="space-y-4">
                  <QuestionCard
                    question={question}
                    isBookmarked={bookmarks.has(question.id)}
                    onBookmark={handleBookmark}
                  />
                  
                  {showExplanation && (
                    <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 rounded-full bg-red-100">
                          <BookOpen size={24} className="text-red-600" />
                        </div>
                        
                        <div>
                          <h3 className="text-lg font-semibold text-red-800">
                            틀렸습니다.
                          </h3>
                          <p className="text-sm text-gray-600">
                            정답: {typeof question.answer === 'boolean' ? (question.answer ? 'O' : 'X') : question.answer}
                          </p>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 rounded-lg">
                        <p className="text-sm text-gray-800 leading-relaxed">
                          {question.explanation}
                        </p>
                      </div>
                    </div>
                  )}
                  
                  <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span>시도 횟수: {progress?.attempts || 0}회</span>
                      <span>마지막 시도: {progress?.lastAttempt ? new Date(progress.lastAttempt).toLocaleDateString() : '없음'}</span>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-12">
              <BookOpen size={48} className="text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">틀린 문제가 없습니다</h3>
              <p className="text-gray-600">퀴즈를 풀어보시면 틀린 문제들이 여기에 표시됩니다.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
