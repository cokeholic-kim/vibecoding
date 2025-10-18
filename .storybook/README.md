# Storybook 설정 완료

## 설치된 구성 요소

### 패키지
- `storybook@^9.1.13` - 메인 Storybook 패키지
- `@storybook/nextjs@^9.1.13` - Next.js 프레임워크 지원
- `@storybook/addon-docs@^9.1.13` - 문서화 애드온
- `@storybook/addon-onboarding@^9.1.13` - 온보딩 가이드
- `@chromatic-com/storybook@^4.1.1` - Chromatic 통합
- `eslint-plugin-storybook@^9.1.13` - ESLint 플러그인

### 설정 파일
- `.storybook/main.ts` - 메인 설정 파일
- `.storybook/preview.ts` - 프리뷰 설정 (글로벌 스타일, 테마 등)
- `.storybook/manager.ts` - 매니저 UI 설정

## 주요 기능

### 1. Next.js 통합
- Next.js 프로젝트와 완전 통합
- Tailwind CSS 지원
- TypeScript 지원
- 정적 파일 (`public/`) 접근 가능

### 2. 테마 지원
- 라이트/다크 모드 토글
- 프로젝트의 CSS 변수 시스템 활용
- 글로벌 스타일 (`globals.css`) 자동 로드

### 3. 반응형 뷰포트
- Mobile (375px)
- Tablet (768px)  
- Desktop (1024px)
- Large Desktop (1440px)

### 4. 배경색 옵션
- Light (#ffffff)
- Dark (#020617)
- Brand (#f0f7ff)

## 사용 방법

### 개발 서버 시작
\`\`\`bash
npm run storybook
\`\`\`
- 포트: 6006
- URL: http://localhost:6006

### 빌드
\`\`\`bash
npm run build-storybook
\`\`\`
- 출력 디렉토리: `storybook-static/`

## 스토리 작성 위치

스토리 파일은 다음 패턴으로 인식됩니다:
- `src/**/*.stories.@(js|jsx|mjs|ts|tsx)`
- `src/**/*.mdx`

## 기존 컴포넌트 위치

프로젝트의 컴포넌트들은 `src/commons/components/`에 위치하고 있습니다:
- `button/`
- `input/`
- `pagination/`
- `search/`
- `selectbox/`
- `toggle/`

각 컴포넌트에 대한 스토리를 작성하여 Storybook에서 확인할 수 있습니다.

## 설정 특징

- TypeScript 지원 완전 활성화
- React Docgen을 통한 자동 Props 문서화
- 프로젝트의 색상 토큰 시스템 활용
- 한국어 폰트 지원 (`SUIT Variable`)
- CSS 모듈 지원

## 다음 단계

1. 각 컴포넌트에 대한 스토리 파일 생성
2. 컴포넌트 Props 문서화
3. 인터랙션 테스트 추가
4. 접근성 테스트 설정

Storybook 설정이 완료되었습니다! 🎉
