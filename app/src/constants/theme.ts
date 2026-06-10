// constants/theme.ts

// 1. 기존 Expo 템플릿의 구조를 유지한 시스템 컬러 (라이트/다크 모드용)
export const Colors = {
  light: {
    text: "#111827",
    background: "#fff",
    tint: "#4A90E2",
    icon: "#687076",
    tabIconDefault: "#687076",
    tabIconSelected: "#4A90E2",
  },
  dark: {
    text: "#ECEDEE",
    background: "#151718",
    tint: "#fff",
    icon: "#9BA1A6",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: "#fff",
  },

  // 🔔 [해결 포인트] index.tsx가 바로 접근할 수 있도록 일차원 객체 속성으로 추가 정의
  primary: "#4A90E2", // 단기 렌트, 활성화용 블루
  secondary: "#26A69A", // 월간 렌트, 일정용 민트
  darkIndigo: "#5C6BC0", // 장기 대여용 인디고
  accent: "#FFB300", // 포인트용 옐로우
  danger: "#FF3B30", // 알림 배지, 에러용 레드

  background: "#F8F9FA", // 앱 전체 기본 배경색
  surface: "#FFFFFF", // 카드, 헤더 등 컴포넌트 배경색
  surfaceDark: "#1E293B", // 메인 프로모션 배너용 어두운 배경색
  surfaceNotice: "#E9ECEF", // 안내 문구용 회색 배경색

  textDark: "#1A1A1A", // 가장 어두운 텍스트 (타이틀, 로고)
  textMain: "#212529", // 일반 본문 텍스트
  textSub: "#495057", // 서브 메뉴 텍스트
  textMuted: "#868E96", // 비활성화, 설명용 회색 텍스트
  textLight: "#FFFFFF", // 어두운 배경 위의 밝은 텍스트
} as const;

// 2. ❌ 누락되어 2305 에러를 발생시켰던 GlobalStyles를 확실하게 export 해줍니다.
export const GlobalStyles = {
  shadowLight: {
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  shadowMedium: {
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
};

// 기존 템플릿에 있던 Fonts 규격도 안전하게 유지해 줍니다.
export const Fonts = {
  mono: "SpaceMono",
  rounded: "System",
};
