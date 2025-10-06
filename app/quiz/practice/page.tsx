'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useQuizStore } from '@/lib/store';
import { loadQuestions } from '@/lib/loader';
import { ChoiceButton } from '@/components/ChoiceButton';
import { cn, formatTime } from '@/lib/utils';
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';

export default function PracticePage() {
  const router = useRouter();
  const [questions, setQuestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showResult, setShowResult] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  
  const { 
    currentSession, 
    startQuiz, 
    answerQuestion, 
    nextQuestion, 
    previousQuestion,
    updateProgress 
  } = useQuizStore();

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await loadQuestions();
        setQuestions(data);
        startQuiz(data, 'practice');
      } catch (error) {
        console.error('Failed to load questions:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [startQuiz]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (loading || !currentSession) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">문제를 불러오는 중...</p>
        </div>
      </div>
    );
  }

  const currentQuestion = currentSession.questions[currentSession.currentIndex];
  const userAnswer = currentSession.answers[currentSession.currentIndex];
  const isCorrect = userAnswer === currentQuestion.answer;

  const handleAnswer = (answer: string | boolean) => {
    answerQuestion(answer);
    setShowResult(true);
  };

  const handleNext = () => {
    if (showResult) {
      updateProgress(currentQuestion.id, isCorrect);
      setShowResult(false);
    }
    
    if (currentSession.currentIndex < currentSession.questions.length - 1) {
      nextQuestion();
    } else {
      router.push('/quiz/result');
    }
  };

  const handlePrevious = () => {
    if (currentSession.currentIndex > 0) {
      previousQuestion();
      setShowResult(false);
    }
  };

  const progress = ((currentSession.currentIndex + 1) / currentSession.questions.length) * 100;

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
            
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-600">
                {currentSession.currentIndex + 1} / {currentSession.questions.length}
              </div>
            </div>
          </div>
          
          {/* 진행률 바 */}
          <div className="mt-3">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {!showResult ? (
          /* 문제 화면 */
          <div className="space-y-6">
            {/* 문제 정보 */}
            <div className="flex items-center gap-2">
              <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                {currentQuestion.topic}
              </span>
              <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                {currentQuestion.difficulty}단계
              </span>
              <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                {currentQuestion.type === 'MCQ' ? '객관식' : currentQuestion.type === 'OX' ? 'OX' : '빈칸'}
              </span>
            </div>

            {/* 문제 내용 */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
              <h2 className="text-xl font-medium text-gray-900 leading-relaxed mb-6">
                {currentQuestion.stem}
              </h2>

              {/* 선택지 */}
              {currentQuestion.type === 'MCQ' && currentQuestion.choices && (
                <div className="space-y-3">
                  {currentQuestion.choices.map((choice, index) => (
                    <ChoiceButton
                      key={index}
                      choice={choice}
                      index={index}
                      onClick={() => handleAnswer(choice)}
                    />
                  ))}
                </div>
              )}

              {/* OX 문제 */}
              {currentQuestion.type === 'OX' && (
                <div className="flex gap-4">
                  <button
                    onClick={() => handleAnswer(true)}
                    className="flex-1 p-6 bg-white border-2 border-gray-300 rounded-lg text-center text-lg font-medium hover:bg-gray-50 transition-colors"
                  >
                    O (맞음)
                  </button>
                  <button
                    onClick={() => handleAnswer(false)}
                    className="flex-1 p-6 bg-white border-2 border-gray-300 rounded-lg text-center text-lg font-medium hover:bg-gray-50 transition-colors"
                  >
                    X (틀림)
                  </button>
                </div>
              )}

              {/* 빈칸 문제 */}
              {currentQuestion.type === 'FILL' && (
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="정답을 입력하세요"
                    className="w-full p-4 border border-gray-300 rounded-lg text-lg"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        handleAnswer((e.target as HTMLInputElement).value);
                      }
                    }}
                  />
                  <button
                    onClick={() => {
                      const input = document.querySelector('input') as HTMLInputElement;
                      if (input?.value) {
                        handleAnswer(input.value);
                      }
                    }}
                    className="btn-primary w-full"
                  >
                    답안 제출
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* 결과 화면 */
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className={cn(
                  'p-2 rounded-full',
                  isCorrect ? 'bg-green-100' : 'bg-red-100'
                )}>
                  {isCorrect ? (
                    <CheckCircle size={24} className="text-green-600" />
                  ) : (
                    <CheckCircle size={24} className="text-red-600" />
                  )}
                </div>
                
                <div>
                  <h3 className={cn(
                    'text-lg font-semibold',
                    isCorrect ? 'text-green-800' : 'text-red-800'
                  )}>
                    {isCorrect ? '정답입니다!' : '틀렸습니다.'}
                  </h3>
                  <p className="text-sm text-gray-600">
                    정답: {typeof currentQuestion.answer === 'boolean' ? (currentQuestion.answer ? 'O' : 'X') : currentQuestion.answer}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-800 leading-relaxed">
                  {currentQuestion.explanation}
                </p>
              </div>
            </div>
            
            {/* 네비게이션 버튼 */}
            <div className="flex items-center justify-between">
              <button
                onClick={handlePrevious}
                disabled={currentSession.currentIndex === 0}
                className={cn(
                  'flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors',
                  currentSession.currentIndex === 0
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                )}
              >
                <ArrowLeft size={16} />
                이전 문제
              </button>

              <button
                onClick={handleNext}
                className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                {currentSession.currentIndex < currentSession.questions.length - 1 ? (
                  <>
                    다음 문제
                    <ArrowRight size={16} />
                  </>
                ) : (
                  <>
                    퀴즈 완료
                    <CheckCircle size={16} />
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
