// app/(tabs)/_layout.tsx
import { Tabs } from "expo-router";
import React from "react";

import { HapticTab } from "@/components/haptic-tab";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

// 🔔 1단계에서 만든 예약 데이터 전역 컨텍스트 임포트
import { ReservationProvider } from "@/app/src/context/ReservationContext";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    // 🔔 [해결 포인트] 하단 탭을 사용하는 모든 화면(홈, 내예약 등)이 예약 데이터를 공유하도록 프로바이더로 감싸줍니다.
    <ReservationProvider>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
          headerShown: false,
          tabBarButton: HapticTab,
        }}
      >
        {/* 1. 홈 탭 */}
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ color }) => (
              <IconSymbol size={28} name="house.fill" color={color} />
            ),
          }}
        />

        {/* 2. 탐색 탭 */}
        <Tabs.Screen
          name="explore"
          options={{
            title: "Explore",
            tabBarIcon: ({ color }) => (
              <IconSymbol size={28} name="paperplane.fill" color={color} />
            ),
          }}
        />

        {/* 🔔 [추가 포인트] 3. 내 예약 탭 실시간 매핑 */}
        <Tabs.Screen
          name="reservation"
          options={{
            title: "내 예약",
            tabBarIcon: ({ color }) => (
              // 렌트카 앱에 어울리는 차키 혹은 티켓 아이콘 배치 (SF Symbols 기준 카키 아이콘 등 매핑)
              <IconSymbol size={28} name="car.2.fill" color={color} />
            ),
          }}
        />
      </Tabs>
    </ReservationProvider>
  );
}
