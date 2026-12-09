# 하루의 색채 (Palette of Day)

바쁜 일상 속에서 감정과 순간을 **'색깔 + 짧은 메모'**로 가볍게 기록하고, 하루를 마무리하며 **밤의 시선으로 회고를 덧입혀** 감정의 변화를 입체적으로 정리하는 감정 회고 웹 애플리케이션(PWA)입니다.

## 주요 기능

- **빠른 감정 스냅 (1차 기록)**: 8가지 기본 감정 팔레트(및 커스텀 컬러) 선택, 100자 이내 메모, 시각 수정, 색깔만 단독 저장 지원
- **하루 마무리 회고 덧쓰기 (2차 기록)**: 낮에 남긴 1차 감정을 그대로 보존한 채, 밤에 다시 떠올린 색채와 회고 메모를 연결선·듀오톤(Duo-tone) 뱃지로 병치
- **감정 흐름 시각화**:
  - **일간 뷰**: 시간순 감정 색채와 회고 블렌딩이 반영되는 실시간 **오늘의 그라데이션 바** & 세로 타임라인
  - **주간 뷰**: 월~일 7일 연속 그라데이션 흐름 + 규칙 기반(Rule-based) 주간 감정 패턴 인사이트 & 색상 분포 비율 바
  - **월간 캘린더**: 날짜별 대표 그라데이션이 수채화처럼 채워지는 캘린더 (날짜 클릭 시 해당 일간 뷰로 이동)
- **하루 마무리 리마인드 & PWA**: 설정한 저녁 시간 넛지 배너, Web Notification 알림 연동, `manifest.json` 및 Service Worker 기반 홈 화면 앱 설치 지원
- **로컬 저장 및 JSON 백업/복원**: 브라우저 `localStorage` 기반 즉시 사용, JSON 내보내기 및 병합/덮어쓰기 복원 지원

## 기술 스택

- **Framework**: Next.js 15 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS (Warm Paper Minimalism 테마)
- **Storage**: Browser `localStorage` (`palette-of-day:v1`)
- **PWA**: Web App Manifest + Service Worker (`/sw.js`)

## 로컬 실행 방법

Node.js(18.18 이상 또는 20 LTS 권장)가 설치된 환경에서 실행합니다.

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`으로 접속합니다.

프로덕션 빌드 확인:

```bash
npm run typecheck
npm run lint
npm run build
```

## GitHub 및 Vercel 배포 방법

1. 이 프로젝트 폴더를 GitHub 저장소에 푸시합니다.
2. [Vercel](https://vercel.com)에서 해당 GitHub 저장소를 Import합니다.
3. 별도의 환경 변수 없이 기본 Next.js 설정으로 바로 배포됩니다.
