'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useQuizStore } from '@/lib/store';
import { loadQuestions } from '@/lib/loader';
import { ChoiceButton } from '@/components/ChoiceButton';
import { cn, formatTime } from '@/lib/utils';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';

export default function ExamPage() {
  const router = useRouter();
  const [questions, setQuestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState(30 * 60); // 30분
  
  const { 
    currentSession, 
    startQuiz, 
    answerQuestion, 
    nextQuestion, 
    previousQuestion,
    finishQuiz 
  } = useQuizStore();

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await loadQuestions();
        setQuestions(data);
        startQuiz(data, 'exam');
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
      setTimeLeft(prev => {
        if (prev <= 0) {
          finishQuiz();
          router.push('/quiz/result');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [finishQuiz, router]);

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

  const handleAnswer = (answer: string | boolean) => {
    answerQuestion(answer);
  };

  const handleNext = () => {
    if (currentSession.currentIndex < currentSession.questions.length - 1) {
      nextQuestion();
    } else {
      finishQuiz();
      router.push('/quiz/result');
    }
  };

  const handlePrevious = () => {
    if (currentSession.currentIndex > 0) {
      previousQuestion();
    }
  };

  const handleFinish = () => {
    if (confirm('시험을 종료하시겠습니까? 답안을 다시 확인할 수 없습니다.')) {
      finishQuiz();
      router.push('/quiz/result');
    }
  };

  const progress = ((currentSession.currentIndex + 1) / currentSession.questions.length) * 100;
  const isTimeWarning = timeLeft <= 300; // 5분 이하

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
              <div className={cn(
                'flex items-center gap-2 text-sm font-medium px-3 py-1 rounded-full',
                isTimeWarning 
                  ? 'bg-red-100 text-red-800' 
                  : 'bg-gray-100 text-gray-600'
              )}>
                <Clock size={16} />
                <span>{formatTime(timeLeft)}</span>
              </div>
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
                    isSelected={userAnswer === choice}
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
                  className={cn(
                    'flex-1 p-6 border-2 rounded-lg text-center text-lg font-medium transition-colors',
                    userAnswer === true
                      ? 'bg-blue-100 border-blue-500 text-blue-800'
                      : 'bg-white border-gray-300 hover:bg-gray-50'
                  )}
                >
                  O (맞음)
                </button>
                <button
                  onClick={() => handleAnswer(false)}
                  className={cn(
                    'flex-1 p-6 border-2 rounded-lg text-center text-lg font-medium transition-colors',
                    userAnswer === false
                      ? 'bg-blue-100 border-blue-500 text-blue-800'
                      : 'bg-white border-gray-300 hover:bg-gray-50'
                  )}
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
                  value={userAnswer as string || ''}
                  onChange={(e) => handleAnswer(e.target.value)}
                  className="w-full p-4 border border-gray-300 rounded-lg text-lg"
                />
              </div>
            )}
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

            <div className="flex gap-2">
              <button
                onClick={handleNext}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                {currentSession.currentIndex < currentSession.questions.length - 1 ? (
                  <>
                    다음 문제
                    <ArrowRight size={16} />
                  </>
                ) : (
                  <>
                    답안 제출
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
              
              <button
                onClick={handleFinish}
                className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
              >
                시험 종료
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
