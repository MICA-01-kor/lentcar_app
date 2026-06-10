// app/src/components/mypage/MyPageScreen.tsx
import { Colors } from "@/constants/theme";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

interface MyPageScreenProps {
  userName: string;
  onLogout: () => void;
  onPressBack: () => void;
}

export function MyPageScreen({
  userName,
  onLogout,
  onPressBack,
}: MyPageScreenProps) {
  const themePrimary = (Colors as any).primary || "#4A90E2";
  const themeSurface = (Colors as any).surface || "#FFFFFF";
  const themeBackground = (Colors as any).background || "#F8F9FA";
  const themeTextMain = (Colors as any).textMain || "#212529";
  const themeTextMuted = (Colors as any).textMuted || "#868E96";

  const myMenuOptions = [
    { icon: "card-account-details-outline", text: "면허 및 인증 관리" },
    { icon: "credit-card-outline", text: "결제 카드 등록" },
    { icon: "history", text: "과거 이용 내역 리포트" },
    { icon: "headphones", text: "1:1 고객 커넥트 센터" },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: themeBackground }}>
      {/* 헤더 */}
      <View style={[styles.header, { backgroundColor: themeSurface }]}>
        <TouchableOpacity onPress={onPressBack}>
          <MaterialCommunityIcons
            name="arrow-left"
            size={26}
            color={themeTextMain}
          />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: themeTextMain }]}>
          마이페이지
        </Text>
        <View style={{ width: 26 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* 👤 프로필 카드 */}
        <View style={[styles.profileCard, { backgroundColor: themeSurface }]}>
          <View
            style={[
              styles.avatarCircle,
              { backgroundColor: "rgba(74, 144, 226, 0.1)" },
            ]}
          >
            <MaterialCommunityIcons
              name="account"
              size={36}
              color={themePrimary}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.userNameText, { color: themeTextMain }]}>
              {userName}님
            </Text>
            <Text style={{ fontSize: 12, color: themeTextMuted, marginTop: 2 }}>
              일반 정회원 (면허 인증 완료)
            </Text>
          </View>
        </View>

        {/* 💳 크레딧 & 혜택 요약 바 */}
        <View style={[styles.benefitRow, { backgroundColor: themeSurface }]}>
          <View style={styles.benefitItem}>
            <Text style={{ fontSize: 11, color: themeTextMuted }}>
              보유 포인트
            </Text>
            <Text style={[styles.benefitVal, { color: themePrimary }]}>
              4,500 P
            </Text>
          </View>
          <View style={[styles.dividerv, { backgroundColor: "#E9ECEF" }]} />
          <View style={styles.benefitItem}>
            <Text style={{ fontSize: 11, color: themeTextMuted }}>
              사용 가능 쿠폰
            </Text>
            <Text style={[styles.benefitVal, { color: "#FF3B30" }]}>2 장</Text>
          </View>
        </View>

        {/* 메뉴 스크롤 버튼 목록 */}
        <View style={[styles.menuList, { backgroundColor: themeSurface }]}>
          {myMenuOptions.map((menu, idx) => (
            <TouchableOpacity
              key={idx}
              style={[
                styles.menuItem,
                idx < myMenuOptions.length - 1 && styles.borderb,
              ]}
            >
              <MaterialCommunityIcons
                name={menu.icon as any}
                size={22}
                color={themeTextMain}
              />
              <Text style={[styles.menuItemText, { color: themeTextMain }]}>
                {menu.text}
              </Text>
              <MaterialCommunityIcons
                name="chevron-right"
                size={20}
                color={themeTextMuted}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* 로그아웃 버튼 */}
        <TouchableOpacity style={styles.logoutBtn} onPress={onLogout}>
          <MaterialCommunityIcons
            name="logout"
            size={18}
            color={themeTextMuted}
          />
          <Text
            style={{ color: themeTextMuted, fontSize: 13, fontWeight: "600" }}
          >
            로그아웃 계정 전환
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 56,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F3F5",
  },
  headerTitle: { fontSize: 16, fontWeight: "700" },
  profileCard: {
    flexDirection: "row",
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
    gap: 16,
    marginBottom: 12,
  },
  avatarCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
  },
  userNameText: { fontSize: 18, fontWeight: "700" },
  benefitRow: {
    flexDirection: "row",
    paddingVertical: 14,
    borderRadius: 14,
    marginBottom: 20,
  },
  benefitItem: { flex: 1, alignItems: "center", gap: 4 },
  benefitVal: { fontSize: 14, fontWeight: "700" },
  dividerv: { width: 1, height: "100%" },
  menuList: { borderRadius: 16, paddingHorizontal: 16 },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    gap: 14,
  },
  menuItemText: { flex: 1, fontSize: 14, fontWeight: "500" },
  borderb: { borderBottomWidth: 1, borderBottomColor: "#F8F9FA" },
  logoutBtn: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    marginTop: 30,
    padding: 12,
  },
});
