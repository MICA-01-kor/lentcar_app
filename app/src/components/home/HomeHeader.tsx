// app/src/components/home/HomeHeader.tsx
import { Colors } from "@/constants/theme";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface HomeHeaderProps {
  onPressMenu: (menuName: string) => void;
}

export function HomeHeader({ onPressMenu }: HomeHeaderProps) {
  // 🔔 [해결 포인트] 타입스크립트 에러를 방지하기 위한 안전장치 컬러 매핑
  const themeSurface = (Colors as any).surface || "#FFFFFF";
  const themeTextDark = (Colors as any).textDark || "#1A1A1A";
  const themeDanger = (Colors as any).danger || "#FF3B30";

  return (
    <View style={[styles.header, { backgroundColor: themeSurface }]}>
      <Text style={[styles.logoText, { color: themeTextDark }]}>LENTCAR</Text>
      <View style={styles.headerRightIcons}>
        <TouchableOpacity
          onPress={() => onPressMenu("알림")}
          style={styles.iconButton}
        >
          <MaterialCommunityIcons
            name="bell-outline"
            size={24}
            color={themeTextDark}
          />
          <View style={[styles.badge, { backgroundColor: themeDanger }]} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => onPressMenu("마이페이지")}
          style={styles.iconButton}
        >
          <MaterialCommunityIcons
            name="account-outline"
            size={24}
            color={themeTextDark}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F3F5",
  },
  logoText: {
    fontSize: 22,
    fontWeight: "900",
    letterSpacing: 1,
  },
  headerRightIcons: {
    flexDirection: "row",
    gap: 15,
  },
  iconButton: {
    position: "relative",
    padding: 2,
  },
  badge: {
    position: "absolute",
    top: 2,
    right: 2,
    width: 6,
    height: 6,
    borderRadius: 3,
  },
});
