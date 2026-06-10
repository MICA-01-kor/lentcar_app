// app/src/components/rent/LongTermRentScreen.tsx
import { Colors } from "@/constants/theme";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

interface LongTermRentScreenProps {
  isMonthRent: boolean; // true면 월간렌트, false면 장기렌트
  onPressBack: () => void;
}

export function LongTermRentScreen({
  isMonthRent,
  onPressBack,
}: LongTermRentScreenProps) {
  // 대여 기간 선택 상태 (월간은 1~12개월, 장기는 12~48개월 기본값 세팅)
  const [selectedTerm, setSelectedTerm] = useState<number>(
    isMonthRent ? 1 : 24,
  );

  const themePrimary = (Colors as any).primary || "#4A90E2";
  const themeSurface = (Colors as any).surface || "#FFFFFF";
  const themeBackground = (Colors as any).background || "#F8F9FA";
  const themeTextMain = (Colors as any).textMain || "#212529";
  const themeTextMuted = (Colors as any).textMuted || "#868E96";

  // 서비스 성격별 맞춤형 기간 옵션 리스트
  const termOptions = isMonthRent ? [1, 3, 6, 12] : [12, 24, 36, 48];

  // 장기/월간 특화 더미 차량 데이터
  const mockLongTermCars = [
    {
      id: "L1",
      name: "그랜저 하이브리드",
      monthlyPrice: 540000,
      badge: "인기",
    },
    {
      id: "L2",
      name: "아이오닉 6 (전기차)",
      monthlyPrice: 480000,
      badge: "즉시출고",
    },
    { id: "L3", name: "스포티지 디젤", monthlyPrice: 390000, badge: "가성비" },
  ];

  return (
    <View style={[styles.container, { backgroundColor: themeBackground }]}>
      {/* 고정 헤더 */}
      <View style={[styles.header, { backgroundColor: themeSurface }]}>
        <TouchableOpacity onPress={onPressBack} style={styles.backButton}>
          <MaterialCommunityIcons
            name="arrow-left"
            size={26}
            color={themeTextMain}
          />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: themeTextMain }]}>
          {isMonthRent ? "구독형 월간 렌트" : "신차 장기 렌트"}
        </Text>
        <View style={{ width: 26 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 🗓️ 1. 특화 UI: 약정 기간 선택 스플리터 탭 */}
        <View style={[styles.sectionCard, { backgroundColor: themeSurface }]}>
          <Text style={[styles.sectionTitle, { color: themeTextMain }]}>
            {isMonthRent
              ? "얼마 동안 구독하시나요?"
              : "사용하실 약정 기간을 선택하세요"}
          </Text>
          <View style={styles.termTabRow}>
            {termOptions.map((term) => {
              const isSelected = selectedTerm === term;
              return (
                <TouchableOpacity
                  key={term}
                  style={[
                    styles.termTab,
                    isSelected
                      ? {
                          backgroundColor: themePrimary,
                          borderColor: themePrimary,
                        }
                      : { borderColor: "#DEE2E6" },
                  ]}
                  onPress={() => setSelectedTerm(term)}
                >
                  <Text
                    style={[
                      styles.termTabText,
                      { color: isSelected ? "#FFF" : themeTextMain },
                    ]}
                  >
                    {term}개월
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* 📋 2. 특화 UI: 비대면 심사 및 계약 프로세스 가이드 안내 바 */}
        <View
          style={[
            styles.guideBanner,
            { backgroundColor: "rgba(74, 144, 226, 0.08)" },
          ]}
        >
          <MaterialCommunityIcons
            name="shield-account-outline"
            size={24}
            color={themePrimary}
          />
          <View style={{ flex: 1 }}>
            <Text style={[styles.guideTitle, { color: themePrimary }]}>
              3분 복잡한 서류 없는 간편 신용심사
            </Text>
            <Text style={[styles.guideSub, { color: themeTextMuted }]}>
              {isMonthRent
                ? "만 26세 이상 면허 취득 1년 이상 시 누구나 승인 가능"
                : "재직 증명 없이 모바일 인증으로 즉시 한도 조회"}
            </Text>
          </View>
        </View>

        {/* 🚗 3. 차량 리스트 영역 */}
        <Text style={[styles.listHeaderTitle, { color: themeTextMain }]}>
          약정 맞춤 추천 차량
        </Text>
        {mockLongTermCars.map((car) => {
          // 기간에 따른 할인율 계산 시뮬레이션 (개월 수가 길어질수록 가격 다운 효과)
          const discountFactor = isMonthRent
            ? 1 - selectedTerm * 0.02
            : 1 - (selectedTerm / 12) * 0.04;
          const finalMonthlyPrice =
            Math.floor((car.monthlyPrice * discountFactor) / 1000) * 1000;

          return (
            <View
              key={car.id}
              style={[styles.carCard, { backgroundColor: themeSurface }]}
            >
              <View style={styles.carMainInfo}>
                <View style={styles.textSection}>
                  <View style={styles.badgeRow}>
                    <Text
                      style={[
                        styles.carBadge,
                        { backgroundColor: themePrimary },
                      ]}
                    >
                      {car.badge}
                    </Text>
                  </View>
                  <Text style={[styles.carName, { color: themeTextMain }]}>
                    {car.name}
                  </Text>
                  <Text style={[styles.termLabel, { color: themeTextMuted }]}>
                    {selectedTerm}개월 약정 기준
                  </Text>
                </View>
                <View style={styles.imagePlaceholder}>
                  <MaterialCommunityIcons
                    name="car-sports"
                    size={48}
                    color="#ADB5BD"
                  />
                </View>
              </View>

              {/* 하단 가격 및 상담 신청 행 */}
              <View style={styles.carFooterRow}>
                <View>
                  <Text style={[styles.pricePeriod, { color: themeTextMuted }]}>
                    월 렌트료 (부가세 포함)
                  </Text>
                  <Text style={[styles.priceValue, { color: themeTextMain }]}>
                    {finalMonthlyPrice.toLocaleString()}원
                    <Text style={styles.priceUnit}>/월</Text>
                  </Text>
                </View>
                <TouchableOpacity
                  style={[styles.actionBtn, { backgroundColor: themePrimary }]}
                  onPress={() =>
                    alert(
                      `${car.name} ${selectedTerm}개월 계약 심사 및 간편 간이 견적서가 생성되었습니다.`,
                    )
                  }
                >
                  <Text style={styles.actionBtnText}>심사하기</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 56,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F3F5",
  },
  backButton: { padding: 4 },
  headerTitle: { fontSize: 16, fontWeight: "700" },
  scrollContent: { padding: 20 },
  sectionCard: { padding: 20, borderRadius: 16, marginBottom: 15 },
  sectionTitle: { fontSize: 14, fontWeight: "700", marginBottom: 14 },
  termTabRow: { flexDirection: "row", gap: 10 },
  termTab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 10,
    borderWidth: 1,
  },
  termTabText: { fontSize: 13, fontWeight: "600" },
  guideBanner: {
    flexDirection: "row",
    gap: 12,
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 20,
  },
  guideTitle: { fontSize: 13, fontWeight: "700" },
  guideSub: { fontSize: 11, marginTop: 2 },
  listHeaderTitle: { fontSize: 15, fontWeight: "700", marginBottom: 12 },
  carCard: {
    width: SCREEN_WIDTH - 40,
    borderRadius: 16,
    padding: 18,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#E9ECEF",
  },
  carMainInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  textSection: { flex: 1 },
  badgeRow: { flexDirection: "row", marginBottom: 6 },
  carBadge: {
    color: "#FFF",
    fontSize: 10,
    fontWeight: "700",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    overflow: "hidden",
  },
  carName: { fontSize: 17, fontWeight: "700" },
  termLabel: { fontSize: 12, marginTop: 4 },
  imagePlaceholder: {
    width: 90,
    height: 70,
    backgroundColor: "#F1F3F5",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  carFooterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#F8F9FA",
    paddingTop: 14,
    marginTop: 14,
  },
  pricePeriod: { fontSize: 11, marginBottom: 2 },
  priceValue: { fontSize: 18, fontWeight: "800" },
  priceUnit: { fontSize: 13, fontWeight: "500" },
  actionBtn: { paddingHorizontal: 18, paddingVertical: 10, borderRadius: 8 },
  actionBtnText: { color: "#FFF", fontSize: 13, fontWeight: "700" },
});
