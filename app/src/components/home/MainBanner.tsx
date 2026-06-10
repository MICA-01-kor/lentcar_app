// app/src/components/home/MainBanner.tsx
import { Colors, GlobalStyles } from "@/app/src/constants/theme";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface MainBannerProps {
  onPressBanner: () => void;
}

export function MainBanner({ onPressBanner }: MainBannerProps) {
  // 🔔 안전장치 컬러 정의
  const themeSurfaceDark = (Colors as any).surfaceDark || "#1E293B";
  const themeTextLight = (Colors as any).textLight || "#FFFFFF";

  // GlobalStyles 누락에 대비한 안전장치 스타일 정의
  const shadowStyle = GlobalStyles?.shadowMedium || {
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  };

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPressBanner}
      style={[
        styles.bannerContainer,
        { backgroundColor: themeSurfaceDark },
        shadowStyle,
      ]}
    >
      <View style={styles.bannerTextWrapper}>
        <Text style={styles.bannerSubTitle}>신규 회원 가입 이벤트</Text>
        <Text style={[styles.bannerTitle, { color: themeTextLight }]}>
          지금 가입하면{"\n"}24시간 무료 쿠폰 증정!
        </Text>
      </View>
      <MaterialCommunityIcons
        name="gift-outline"
        size={64}
        color="rgba(255,255,255,0.2)"
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  bannerContainer: {
    margin: 20,
    padding: 24,
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  bannerTextWrapper: {
    flex: 1,
  },
  bannerSubTitle: {
    color: "#38BDF8",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 6,
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    lineHeight: 24,
  },
});
