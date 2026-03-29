## 프로젝트
프다프다(FDFD) — 프리다이빙 강습 예약 앱 (수강생용)
React Native (Expo) + TypeScript

## 기술스택
- React Native (Expo)
- TypeScript
- react-navigation (BottomTabNavigator)
- 상태관리: zustand 또는 context (미확정)

## 명령어
- `npx expo start` : 개발 서버 실행
- `npx expo run:ios` : iOS 실행
- `npx expo run:android` : Android 실행

## 탭바 구성 (순서 고정)
업체 · 일정 · 홈 · 로그 · 마이페이지

## 폴더구조
src/
├── features/
│   ├── auth/
│   │   ├── screens/       # 로그인, 프로필 설정 화면
│   │   └── components/    # 소셜 로그인 버튼 등
│   ├── home/
│   │   ├── screens/       # 홈 대시보드 화면
│   │   └── components/    # 다가오는 일정 카드, PB 요약, 자격증 pill 등
│   ├── company/
│   │   ├── screens/       # 업체 홈, 업체 관리 화면
│   │   └── components/    # 업체 카드, 공지 목록, 강사 목록 등
│   ├── schedule/
│   │   ├── screens/       # 캘린더, 연습반 상세, 신청 화면
│   │   └── components/    # 캘린더 컴포넌트, 연습반 카드 등
│   ├── log/
│   │   ├── screens/       # 다이빙 로그 화면 (스펙 미확정)
│   │   └── components/
│   └── mypage/
│       ├── screens/       # 자격증, PB, 개인정보 화면
│       └── components/    # 자격증 카드, PB 입력폼 등
├── shared/
│   ├── components/        # 앱 전체 공통 컴포넌트 (Button, Card, Badge 등)
│   ├── api/               # API 호출 함수
│   ├── hooks/             # 공통 훅
│   ├── types/             # 공통 타입 정의
│   └── constants/         # COLORS, 상수값 등
└── navigation/            # 탭/스택 네비게이션 설정

## 디자인 시스템
- 톤: 아기자기하고 귀여운 느낌, 이모지 아이콘 적극 활용
- 배경색: #f0f4ff (연한 라벤더)
- 카드: borderRadius 20, borderWidth 1.5, borderColor #eef0f8

### COLORS
primary: '#5b5bd6'
primaryLight: '#eef0ff'
primaryMid: '#c7c2f8'
purple2: '#a78bfa'
purple3: '#c4b5fd'
text: '#2d2b5e'
textMuted: '#9b97c5'
textLight: '#bbbbbb'
border: '#e8e5ff'
borderLight: '#eef0f8'
bg: '#f0f4ff'
bgCard: '#f8f7ff'
white: '#ffffff'

## 주요 UX 규칙
- 업체 가입은 필수 아님 (홈·로그는 업체 없이 사용 가능)
- 업체 미연결 시 홈에 배너로 유도 (강제 팝업 없음)
- 연습반 양도 없음 (취소 시 자리 재오픈)
- borderStyle 'dashed' Android 버그 있음 → 점선 대체 방법 사용

## 컨벤션
- 컴포넌트는 PascalCase
- 함수/변수는 camelCase
- API 호출은 /shared/api/ 에서만
- TypeScript strict 모드 사용