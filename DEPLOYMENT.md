# 🚀 GitHub 업로드 및 배포 가이드

## 📋 GitHub 업로드 방법

### 방법 1: Git 명령어 사용 (권장)

```bash
# 1. 프로젝트 폴더로 이동
cd C:\Users\lsy\Desktop\RealEstateQuizApp

# 2. Git 초기화 (이미 되어있다면 생략)
git init

# 3. 원격 저장소 연결
git remote add origin https://github.com/VibeKB/R.E.A.QuizApp.git

# 4. 모든 파일 추가
git add .

# 5. 커밋
git commit -m "feat: 공인중개사 민법 퀴즈 앱 완성"

# 6. GitHub에 푸시
git push -u origin main
```

### 방법 2: GitHub Desktop 사용

1. **GitHub Desktop** 다운로드 및 설치
2. **File** → **Add Local Repository**
3. `C:\Users\lsy\Desktop\RealEstateQuizApp` 선택
4. **Publish repository** 클릭
5. 저장소 이름: `R.E.A.QuizApp`
6. **Publish** 클릭

### 방법 3: 웹 브라우저에서 직접 업로드

1. [GitHub 저장소](https://github.com/VibeKB/R.E.A.QuizApp) 접속
2. **Add file** → **Upload files** 클릭
3. 모든 파일을 드래그 앤 드롭
4. 커밋 메시지 입력 후 **Commit changes**

## 🌐 Vercel 배포 방법

### 자동 배포 (권장)

1. **Vercel 계정 생성**: [vercel.com](https://vercel.com)
2. **GitHub 연동**: Vercel에서 GitHub 계정 연결
3. **프로젝트 Import**: `VibeKB/R.E.A.QuizApp` 선택
4. **자동 배포**: 코드 푸시 시 자동 배포

### 수동 배포

1. **Vercel CLI 설치**:
   ```bash
   npm i -g vercel
   ```

2. **프로젝트 폴더에서 배포**:
   ```bash
   cd C:\Users\lsy\Desktop\RealEstateQuizApp
   vercel
   ```

3. **프로덕션 배포**:
   ```bash
   vercel --prod
   ```

## 🔗 공유 가능한 URL

배포 완료 후 다음 URL로 공유 가능:

- **Vercel**: `https://r-e-a-quiz-app.vercel.app`
- **GitHub Pages**: `https://vibekb.github.io/R.E.A.QuizApp`
- **Netlify**: `https://realestate-quiz-app.netlify.app`

## 📱 모바일 최적화

- **반응형 디자인**: 모든 화면 크기 지원
- **터치 친화적**: 모바일 터치 최적화
- **빠른 로딩**: 3초 이내 첫 화면 표시
- **PWA 준비**: 오프라인 지원 가능

## 🔧 환경 변수 설정

Vercel 대시보드에서 다음 환경 변수 설정:

```
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://r-e-a-quiz-app.vercel.app
```

## 📊 성능 최적화

- **이미지 최적화**: Next.js Image 컴포넌트 사용
- **코드 분할**: 자동 코드 분할
- **캐싱**: 정적 파일 캐싱
- **CDN**: 글로벌 CDN 배포

## 🚀 배포 후 확인사항

- [ ] 메인 페이지 로딩 확인
- [ ] 퀴즈 페이지 정상 작동 확인
- [ ] 모바일 반응형 확인
- [ ] 성능 점수 확인 (Lighthouse)
- [ ] SEO 메타태그 확인

## 📞 문제 해결

### 배포 실패 시
1. **빌드 로그 확인**: Vercel 대시보드에서 빌드 로그 확인
2. **의존성 문제**: `package.json` 의존성 확인
3. **환경 변수**: 필요한 환경 변수 설정 확인

### 성능 문제 시
1. **번들 크기**: 불필요한 의존성 제거
2. **이미지 최적화**: 이미지 압축 및 최적화
3. **코드 분할**: 동적 임포트 사용

---

**🎉 배포 완료 후 공유 가능한 URL을 받게 됩니다!**
