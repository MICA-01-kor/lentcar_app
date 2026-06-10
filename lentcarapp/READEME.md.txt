RENTCARAPP- AI컨텍스트 기반의 지능형 모빌리티 렌트카 서비스
사용자의 대화 맥락과 상황을 이해하여 차량 추천 및 그 밖의 서비스를 지원하는 애플리케이션입니다.

맥락 기반 맞춤형 차량 추천: 단순 필터링이 아닌 사용자의 목적(부모님 동반, 주말 여행 등)을 AI가 분석하여 적합한 차량 스펙을 제안

동적 일정 및 대여 조건 최적화: 대화 도중 사용자의 요청에 따라 앱 내부 상태(날짜, 장소)가 동적으로 변경

기술 스택

FRONTEND - React Native, Expo, TypeScript
AI Engine - LM Studio(gemma-3-4b-it), RAG Architecture
Icons & UI Tailwind CSS / StyleSheet

실행 방법

# 1. 저장소 클론
git clone https://github.com/MICA-01-kor/lentcarapp.git

# 2. 의존성 라이브러리 설치
npm install

# 3. Expo 서버 실행
npx expo start

* 주의: AI 기능을 테스트하려면 index.tsx 내의 LM_STUDIO_PC_IP를 본인의 로컬 PC IP로 수정





