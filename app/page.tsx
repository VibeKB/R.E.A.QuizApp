import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더 */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">공인중개사 민법 퀴즈</h1>
              <p className="text-sm text-gray-600">민법/민사특별법 핵심 개념 학습</p>
            </div>
            
            <div className="flex items-center gap-4">
              <Link href="/quiz/practice" className="btn-primary">
                학습 시작
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* 환영 메시지 */}
        <div className="bg-white rounded-lg border border-gray-200 p-8 shadow-sm mb-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              🎉 공인중개사 민법 퀴즈 앱이 완성되었습니다!
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              민법/민사특별법 핵심 개념을 체계적으로 학습할 수 있는 문제은행입니다.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <Link href="/quiz/practice" className="card p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">📚</span>
                  <h3 className="text-lg font-semibold">학습 모드</h3>
                </div>
                <p className="text-gray-600 text-sm">즉시 피드백으로 개념 학습</p>
              </Link>
              
              <Link href="/quiz/exam" className="card p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">⏰</span>
                  <h3 className="text-lg font-semibold">시험 모드</h3>
                </div>
                <p className="text-gray-600 text-sm">시간 제한으로 실전 연습</p>
              </Link>
              
              <Link href="/quiz/review" className="card p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">📝</span>
                  <h3 className="text-lg font-semibold">오답 노트</h3>
                </div>
                <p className="text-gray-600 text-sm">틀린 문제 복습</p>
              </Link>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-800 mb-2">🚀 완성된 기능들</h4>
              <ul className="text-blue-700 text-sm text-left space-y-1">
                <li>• 학습/시험/오답노트 모드</li>
                <li>• 객관식, OX, 빈칸입력 문제 유형</li>
                <li>• 실시간 진행률 및 통계</li>
                <li>• 북마크 및 학습 진도 추적</li>
                <li>• 모바일 최적화 UI</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 기능 소개 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card p-6">
            <h3 className="text-lg font-semibold mb-3">🎯 문제 유형</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• 객관식 (4지선다)</li>
              <li>• OX (참/거짓)</li>
              <li>• 빈칸입력</li>
            </ul>
          </div>
          
          <div className="card p-6">
            <h3 className="text-lg font-semibold mb-3">📊 학습 주제</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• 법률행위</li>
              <li>• 물권법</li>
              <li>• 계약법</li>
              <li>• 민사특별법</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}