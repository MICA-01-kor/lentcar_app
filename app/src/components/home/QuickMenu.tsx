// app/src/components/home/QuickMenu.tsx
import { Colors } from "@/constants/theme"; // 💡 경로 확인 필요 (기존 인덱스 설정에 맞춤)
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useColorScheme, // 🔔 시스템 모드 감지를 위해 추가
} from "react-native";

const { width } = Dimensions.get("window");

interface QuickMenuProps {
  onPressMenu: (menuName: string) => void;
}

export function QuickMenu({ onPressMenu }: QuickMenuProps) {
  // 🎯 사용자의 시스템 테마 모드 감지 (light 또는 dark, 기본값은 light)
  const colorScheme = useColorScheme() || "light";
  const currentTheme = Colors[colorScheme] as any;

  // 🎯 테마 내부에 해당 색상이 없을 경우를 대비한 안전한 컬러 매핑 (Fallback)
  const themePrimary = currentTheme?.primary || "#4A90E2";
  const themeDarkIndigo = currentTheme?.darkIndigo || "#5C6BC0";
  const themeSecondary = currentTheme?.secondary || "#26A69A";
  const themeAccent = currentTheme?.accent || "#FFB300";
  const themeTextSub = currentTheme?.textSub || "#495057";

  const quickMenus = [
    {
      id: 1,
      title: "단기 렌트",
      icon: "car-side",
      color: themePrimary,
      bgColor: "rgba(74, 144, 226, 0.1)",
    },
    {
      id: 2,
      title: "장기 대여",
      icon: "calendar-clock",
      color: themeDarkIndigo,
      bgColor: "rgba(92, 107, 192, 0.1)",
    },
    {
      id: 3,
      title: "월간 렌트",
      icon: "calendar-month",
      color: themeSecondary,
      bgColor: "rgba(38, 166, 154, 0.1)",
    },
    {
      id: 4,
      title: "내 예약",
      icon: "file-document-edit",
      color: themeAccent,
      bgColor: "rgba(255, 179, 0, 0.1)",
    },
  ];

  return (
    <View style={styles.menuGrid}>
      {quickMenus.map((menu) => (
        <TouchableOpacity
          key={menu.id}
          style={styles.menuItem}
          onPress={() => onPressMenu(menu.title)}
        >
          <View
            style={[styles.menuIconCircle, { backgroundColor: menu.bgColor }]}
          >
            <MaterialCommunityIcons
              name={menu.icon as any}
              size={28}
              color={menu.color}
            />
          </View>
          {/* 🎯 텍스트 색상도 테마에 맞게 유연하게 대응 */}
          <Text style={[styles.menuItemText, { color: themeTextSub }]}>
            {menu.title}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  menuGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  menuItem: {
    alignItems: "center",
    width: (width - 40) / 4 - 10,
  },
  menuIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  menuItemText: {
    fontSize: 13,
    fontWeight: "600",
  },
});
