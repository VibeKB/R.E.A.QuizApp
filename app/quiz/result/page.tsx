'use client';

import { useRouter } from 'next/navigation';
import { useQuizStore } from '@/lib/store';
import { cn, formatTime, calculateAccuracy } from '@/lib/utils';
import { CheckCircle, Clock, Target, RotateCcw, Home } from 'lucide-react';

export default function ResultPage() {
  const router = useRouter();
  const { currentSession, getStats } = useQuizStore();
  
  if (!currentSession) {
    router.push('/');
    return null;
  }

  const stats = getStats();
  const correctAnswers = currentSession.answers.filter((answer, index) => 
    answer === currentSession.questions[index].answer
  ).length;
  
  const totalQuestions = currentSession.questions.length;
  const accuracy = calculateAccuracy(correctAnswers, totalQuestions);
  
  const timeSpent = currentSession.endTime 
    ? Math.floor((currentSession.endTime.getTime() - currentSession.startTime.getTime()) / 1000)
    : 0;

  const handleRetry = () => {
    router.push('/quiz/practice');
  };

  const handleReview = () => {
    router.push('/quiz/review');
  };

  const handleHome = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더 */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">
              {currentSession.mode === 'exam' ? '시험 결과' : '학습 완료'}
            </h1>
            <button
              onClick={handleHome}
              className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
            >
              <Home size={16} />
              홈으로
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* 결과 요약 */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm mb-6">
          <div className="text-center mb-6">
            <div className={cn(
              'w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center',
              accuracy >= 80 ? 'bg-green-100' : accuracy >= 60 ? 'bg-yellow-100' : 'bg-red-100'
            )}>
              <CheckCircle size={40} className={cn(
                accuracy >= 80 ? 'text-green-600' : accuracy >= 60 ? 'text-yellow-600' : 'text-red-600'
              )} />
            </div>
            
            <h2 className={cn(
              'text-3xl font-bold mb-2',
              accuracy >= 80 ? 'text-green-800' : accuracy >= 60 ? 'text-yellow-800' : 'text-red-800'
            )}>
              {accuracy >= 80 ? '훌륭합니다!' : accuracy >= 60 ? '잘했습니다!' : '더 노력해보세요!'}
            </h2>
            
            <p className="text-lg text-gray-600">
              {correctAnswers}개 정답 / {totalQuestions}개 문제
            </p>
          </div>

          {/* 통계 카드 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">{accuracy.toFixed(1)}%</div>
              <div className="text-sm text-gray-600">정답률</div>
            </div>
            
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">{formatTime(timeSpent)}</div>
              <div className="text-sm text-gray-600">소요시간</div>
            </div>
            
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">{correctAnswers}</div>
              <div className="text-sm text-gray-600">정답</div>
            </div>
            
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">{totalQuestions - correctAnswers}</div>
              <div className="text-sm text-gray-600">오답</div>
            </div>
          </div>

          {/* 진행률 바 */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">정답률</span>
              <span className="text-sm text-gray-600">{accuracy.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className={cn(
                  'h-3 rounded-full transition-all duration-500',
                  accuracy >= 80 ? 'bg-green-500' : accuracy >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                )}
                style={{ width: `${accuracy}%` }}
              />
            </div>
          </div>
        </div>

        {/* 액션 버튼들 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <button
            onClick={handleRetry}
            className="flex items-center justify-center gap-3 p-6 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <RotateCcw size={24} />
            <div className="text-left">
              <div className="font-semibold">다시 풀기</div>
              <div className="text-sm opacity-90">같은 문제로 복습</div>
            </div>
          </button>
          
          <button
            onClick={handleReview}
            className="flex items-center justify-center gap-3 p-6 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Target size={24} />
            <div className="text-left">
              <div className="font-semibold">오답 노트</div>
              <div className="text-sm opacity-90">틀린 문제만 복습</div>
            </div>
          </button>
          
          <button
            onClick={handleHome}
            className="flex items-center justify-center gap-3 p-6 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            <Home size={24} />
            <div className="text-left">
              <div className="font-semibold">홈으로</div>
              <div className="text-sm opacity-90">메인 화면으로</div>
            </div>
          </button>
        </div>

        {/* 문제별 결과 */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">문제별 결과</h3>
          
          <div className="space-y-3">
            {currentSession.questions.map((question, index) => {
              const userAnswer = currentSession.answers[index];
              const isCorrect = userAnswer === question.answer;
              
              return (
                <div key={question.id} className={cn(
                  'p-4 rounded-lg border-2',
                  isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                )}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm font-medium text-gray-600">
                          {index + 1}번
                        </span>
                        <span className={cn(
                          'px-2 py-1 rounded-full text-xs font-medium',
                          isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        )}>
                          {isCorrect ? '정답' : '오답'}
                        </span>
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                          {question.topic}
                        </span>
                      </div>
                      
                      <p className="text-sm text-gray-800 mb-2">
                        {question.stem}
                      </p>
                      
                      <div className="text-xs text-gray-600">
                        <div>정답: {typeof question.answer === 'boolean' ? (question.answer ? 'O' : 'X') : question.answer}</div>
                        <div>내 답: {typeof userAnswer === 'boolean' ? (userAnswer ? 'O' : 'X') : userAnswer}</div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
