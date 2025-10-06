# 공인중개사 민법 퀴즈 앱

공인중개사 민법/민사특별법 핵심 개념 학습을 위한 모바일 퍼스트 문제은행 웹앱입니다.

## 🚀 주요 기능

### 학습 기능
- **3가지 문제 유형**: 객관식(MCQ), OX, 빈칸입력
- **학습 모드**: 즉시 피드백으로 개념 학습
- **시험 모드**: 시간 제한으로 실전 연습
- **오답 노트**: 틀린 문제 복습 및 spaced repetition
- **북마크**: 즐겨찾기 기능
- **검색/필터**: 주제, 난이도, 태그, 문제 유형별 필터링

### 관리/콘텐츠
- **YAML 기반 콘텐츠**: 작성이 쉬운 YAML 형식
- **자동 생성**: 1,000문제 규모의 대량 생성 스크립트
- **품질 관리**: 스키마 검증, 중복 제거, 난이도 균형화
- **함정 보기**: 헷갈리는 유사개념을 포함한 고난도 문제

## 🛠 기술 스택

- **Frontend**: Next.js 14 (App Router), TypeScript, TailwindCSS
- **상태관리**: Zustand
- **검색**: MiniSearch (클라이언트 측 인덱싱)
- **데이터**: YAML 정적 파일
- **배포**: Vercel
- **CI/CD**: GitHub Actions

## 📁 프로젝트 구조

```
/
├── app/                    # Next.js App Router
│   ├── page.tsx           # 메인 대시보드
│   ├── quiz/              # 퀴즈 페이지들
│   │   ├── practice/      # 학습 모드
│   │   ├── exam/          # 시험 모드
│   │   ├── review/        # 오답 노트
│   │   └── result/        # 결과 화면
│   └── layout.tsx         # 루트 레이아웃
├── components/            # React 컴포넌트
│   ├── QuestionCard.tsx   # 문제 카드
│   └── ChoiceButton.tsx   # 선택지 버튼
├── lib/                   # 유틸리티 및 로직
│   ├── store.ts           # Zustand 스토어
│   ├── loader.ts          # 데이터 로더
│   └── utils.ts           # 유틸리티 함수
├── schemas/               # TypeScript 타입
│   └── question.ts        # 문제 스키마
└── .github/workflows/     # CI/CD
    └── ci-cd.yml
```

## 🚀 시작하기

### 1. 저장소 클론
```bash
git clone https://github.com/VibeKB/R.E.A.QuizApp.git
cd R.E.A.QuizApp
```

### 2. 의존성 설치
```bash
npm install
```

### 3. 개발 서버 실행
```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 🌐 라이브 데모

**Vercel 배포**: [https://r-e-a-quiz-app.vercel.app](https://r-e-a-quiz-app.vercel.app)

## 📝 문제 유형

### 객관식 (MCQ)
- 4개의 선택지
- 함정 보기 포함으로 난이도 상향
- 헷갈리는 유사개념 페어 활용

### OX
- 참/거짓 판단
- 핵심 개념의 명확한 이해 확인

### 빈칸입력
- 핵심 용어 직접 입력
- 정확한 법률 용어 습득

## 📊 난이도 체계

- **1단계 (15%)**: 기본 개념
- **2단계 (25%)**: 일반적 적용
- **3단계 (35%)**: 복합적 이해
- **4단계 (20%)**: 고급 적용
- **5단계 (5%)**: 최고 난이도

## 🔍 검색 및 필터

- **주제별**: 법률행위, 물권법, 계약법, 민사특별법
- **난이도별**: 1~5단계
- **유형별**: 객관식, OX, 빈칸
- **태그별**: 세부 개념 태그
- **텍스트 검색**: 문제 내용, 해설, 근거 검색

## 🚀 배포

### Vercel 배포 (권장)
1. Vercel 계정에 GitHub 저장소 연결
2. 자동 배포 활성화
3. 환경 변수 자동 설정

### 수동 배포
```bash
npm run build
npm run start
```

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### 커밋 컨벤션
- `feat(quiz): 새로운 퀴즈 기능 추가`
- `content(law): 법률 문제 콘텐츠 추가`
- `fix(mcq): 객관식 문제 버그 수정`
- `docs(readme): README 업데이트`

## 📋 품질 체크리스트

- [x] MCQ는 항상 보기 4개, 정답 1개
- [x] 해설 2문장 이상 + 오답 반박 1개 이상
- [x] 난이도 분포 균형 (1:15%, 2:25%, 3:35%, 4:20%, 5:5%)
- [x] 주제별 최소 200문항 (총 1,000+)
- [x] 중복률 < 3%
- [x] 금지어('모두', '항상') 남용 금지
- [x] 모바일 Lighthouse 성능 90+

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 `LICENSE` 파일을 참조하세요.

## 📞 연락처

- 프로젝트 링크: [https://github.com/VibeKB/R.E.A.QuizApp](https://github.com/VibeKB/R.E.A.QuizApp)
- 이슈 리포트: [Issues](https://github.com/VibeKB/R.E.A.QuizApp/issues)

## 🙏 감사의 말

- 공인중개사 시험 준비생들을 위한 학습 도구
- 민법/민사특별법 전문가들의 검토와 피드백
- 오픈소스 커뮤니티의 기여

---

**공인중개사 민법 퀴즈 앱**으로 효율적인 학습을 시작하세요! 🎓

## 🎯 사용법

1. **메인 화면**: 통계 확인, 빠른 시작
2. **학습 모드**: 즉시 피드백으로 개념 학습
3. **시험 모드**: 시간 제한으로 실전 연습
4. **오답 노트**: 틀린 문제만 복습
5. **검색/필터**: 원하는 문제 찾기
