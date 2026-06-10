// app/src/components/rent/CarDetailScreen.tsx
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

interface CarDetailScreenProps {
  carName: string;
  basePrice: string; // 예: "45,000"
  selectedLocation: string | null;
  startDate: number | null;
  endDate: number | null;
  onPressBack: () => void;
  onPressConfirmReservation: (totalPrice: number) => void;
}

export function CarDetailScreen({
  carName,
  basePrice,
  selectedLocation,
  startDate,
  endDate,
  onPressBack,
  onPressConfirmReservation,
}: CarDetailScreenProps) {
  // 테마 컬러 안전장치
  const themePrimary = (Colors as any).primary || "#4A90E2";
  const themeSecondary = (Colors as any).secondary || "#26A69A";
  const themeSurface = (Colors as any).surface || "#FFFFFF";
  const themeBackground = (Colors as any).background || "#F8F9FA";
  const themeTextMain = (Colors as any).textMain || "#212529";
  const themeTextMuted = (Colors as any).textMuted || "#868E96";

  // 기본 가격 숫자 변환 (콤마 제거)
  const numBasePrice = parseInt(basePrice.replace(/,/g, "")) || 50000;

  // 대여 일수 계산 (일정이 없으면 기본 1일)
  const rentalDays = startDate && endDate ? endDate - startDate : 1;

  // 🛡️ 자차 보험 선택 상태 관리 ('none': 미가입, 'normal': 일반자차, 'perfect': 완전자차)
  const [insuranceType, setInsuranceType] = useState<"normal" | "perfect">(
    "perfect",
  );

  // 보험료 계산
  const insurancePricePerDay = insuranceType === "perfect" ? 15000 : 8000;
  const totalInsurancePrice = insurancePricePerDay * rentalDays;

  // 차량 대여 총액 (기본가 * 대여일수)
  const totalCarPrice = numBasePrice * rentalDays;

  // 최종 합계 금액
  const finalTotalPrice = totalCarPrice + totalInsurancePrice;

  return (
    <View style={[styles.container, { backgroundColor: themeBackground }]}>
      {/* 1. 상단 네비게이션 헤더 */}
      <View style={[styles.header, { backgroundColor: themeSurface }]}>
        <TouchableOpacity onPress={onPressBack} style={styles.backButton}>
          <MaterialCommunityIcons
            name="arrow-left"
            size={26}
            color={themeTextMain}
          />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: themeTextMain }]}>
          예약 상세 확인
        </Text>
        <View style={{ width: 26 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 🚘 2. 차량 이미지 및 기본 정보 요약 카드 */}
        <View style={[styles.card, { backgroundColor: themeSurface }]}>
          <View style={styles.carVisualSection}>
            <MaterialCommunityIcons
              name="car-sports"
              size={90}
              color={themePrimary}
            />
          </View>
          <Text style={[styles.carName, { color: themeTextMain }]}>
            {carName}
          </Text>
          <View style={styles.specRow}>
            <Text
              style={[
                styles.specTag,
                { backgroundColor: themeBackground, color: themeTextMain },
              ]}
            >
              5인승
            </Text>
            <Text
              style={[
                styles.specTag,
                { backgroundColor: themeBackground, color: themeTextMain },
              ]}
            >
              금연 차량
            </Text>
            <Text
              style={[
                styles.specTag,
                { backgroundColor: themeBackground, color: themeTextMain },
              ]}
            >
              네비게이션 내장
            </Text>
          </View>
        </View>

        {/* 📍 3. 대여 일정 및 장소 정보 정보 카드 */}
        <View style={[styles.card, { backgroundColor: themeSurface }]}>
          <Text style={[styles.sectionTitle, { color: themeTextMain }]}>
            대여 정보
          </Text>

          <View style={styles.infoRow}>
            <MaterialCommunityIcons
              name="map-marker"
              size={20}
              color={themePrimary}
            />
            <View style={styles.infoTextGroup}>
              <Text style={styles.infoLabel}>대여/반납 장소</Text>
              <Text style={[styles.infoValue, { color: themeTextMain }]}>
                {selectedLocation || "수원역 4번 출구 주차장"}
              </Text>
            </View>
          </View>

          <View style={[styles.infoRow, { marginTop: 15 }]}>
            <MaterialCommunityIcons
              name="calendar-clock"
              size={20}
              color={themeSecondary}
            />
            <View style={styles.infoTextGroup}>
              <Text style={styles.infoLabel}>대여 기간 ({rentalDays}일)</Text>
              <Text style={[styles.infoValue, { color: themeTextMain }]}>
                {startDate && endDate
                  ? `2026년 5월 ${startDate}일 ~ 5월 ${endDate}일`
                  : "24시간 대여 (일정 미지정)"}
              </Text>
            </View>
          </View>
        </View>

        {/* 🛡️ 4. 면책 보험 선택 카드 */}
        <View style={[styles.card, { backgroundColor: themeSurface }]}>
          <Text style={[styles.sectionTitle, { color: themeTextMain }]}>
            자차면책 보험 선택
          </Text>

          {/* 완전자차 */}
          <TouchableOpacity
            style={[
              styles.insuranceOption,
              { backgroundColor: themeBackground },
              insuranceType === "perfect" && {
                borderColor: themePrimary,
                borderWidth: 1.5,
              },
            ]}
            onPress={() => setInsuranceType("perfect")}
          >
            <View style={styles.insuranceLeft}>
              <MaterialCommunityIcons
                name={
                  insuranceType === "perfect"
                    ? "checkbox-marked-circle"
                    : "checkbox-blank-circle-outline"
                }
                size={22}
                color={
                  insuranceType === "perfect" ? themePrimary : themeTextMuted
                }
              />
              <View style={styles.insuranceTextContainer}>
                <Text style={[styles.insuranceName, { color: themeTextMain }]}>
                  완전자차 보장
                </Text>
                <Text style={[styles.insuranceDesc, { color: themeTextMuted }]}>
                  고객부담금 0원 / 단독사고 포함 전액 보장
                </Text>
              </View>
            </View>
            <Text style={[styles.insurancePrice, { color: themeTextMain }]}>
              +15,000원<Text style={styles.dayUnit}>/일</Text>
            </Text>
          </TouchableOpacity>

          {/* 일반자차 */}
          <TouchableOpacity
            style={[
              styles.insuranceOption,
              { backgroundColor: themeBackground, marginTop: 10 },
              insuranceType === "normal" && {
                borderColor: themePrimary,
                borderWidth: 1.5,
              },
            ]}
            onPress={() => setInsuranceType("normal")}
          >
            <View style={styles.insuranceLeft}>
              <MaterialCommunityIcons
                name={
                  insuranceType === "normal"
                    ? "checkbox-marked-circle"
                    : "checkbox-blank-circle-outline"
                }
                size={22}
                color={
                  insuranceType === "normal" ? themePrimary : themeTextMuted
                }
              />
              <View style={styles.insuranceTextContainer}>
                <Text style={[styles.insuranceName, { color: themeTextMain }]}>
                  일반자차 보장
                </Text>
                <Text style={[styles.insuranceDesc, { color: themeTextMuted }]}>
                  고객부담금 최대 30만원 한도 보장
                </Text>
              </View>
            </View>
            <Text style={[styles.insurancePrice, { color: themeTextMain }]}>
              +8,000원<Text style={styles.dayUnit}>/일</Text>
            </Text>
          </TouchableOpacity>
        </View>

        {/* 💳 5. 최종 금액 상세 영수증 카드 */}
        <View
          style={[
            styles.card,
            { backgroundColor: themeSurface, marginBottom: 20 },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: themeTextMain }]}>
            금액 상세 내역
          </Text>

          <View style={styles.receiptRow}>
            <Text style={{ color: themeTextMuted }}>
              차량 대여료 ({rentalDays}일)
            </Text>
            <Text style={{ color: themeTextMain, fontWeight: "500" }}>
              {totalCarPrice.toLocaleString()}원
            </Text>
          </View>

          <View style={[styles.receiptRow, { marginTop: 10 }]}>
            <Text style={{ color: themeTextMuted }}>자차 면책 보험료</Text>
            <Text style={{ color: themeTextMain, fontWeight: "500" }}>
              {totalInsurancePrice.toLocaleString()}원
            </Text>
          </View>

          <View style={styles.receiptDivider} />

          <View style={[styles.receiptRow, { marginTop: 5 }]}>
            <Text style={[styles.totalLabel, { color: themeTextMain }]}>
              최종 결제 금액
            </Text>
            <Text style={[styles.totalPrice, { color: themePrimary }]}>
              {finalTotalPrice.toLocaleString()}원
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* 🏁 6. 하단 고정 예약하기 버튼 */}
      <View style={[styles.footer, { backgroundColor: themeSurface }]}>
        <TouchableOpacity
          style={[styles.confirmButton, { backgroundColor: themePrimary }]}
          onPress={() => onPressConfirmReservation(finalTotalPrice)}
        >
          <Text style={styles.confirmButtonText}>결제 및 예약 확정하기</Text>
        </TouchableOpacity>
      </View>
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
  scrollContent: { padding: 16 },
  card: {
    width: SCREEN_WIDTH - 32,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E9ECEF",
  },
  carVisualSection: {
    height: 120,
    backgroundColor: "#F1F3F5",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  carName: { fontSize: 18, fontWeight: "700", textAlign: "center" },
  specRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
    marginTop: 8,
  },
  specTag: {
    fontSize: 11,
    fontWeight: "500",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    overflow: "hidden",
  },
  sectionTitle: { fontSize: 15, fontWeight: "700", marginBottom: 14 },
  infoRow: { flexDirection: "row", alignItems: "center" },
  infoTextGroup: { marginLeft: 12 },
  infoLabel: { fontSize: 11, color: "#868E96" },
  infoValue: { fontSize: 14, fontWeight: "600", marginTop: 2 },
  insuranceOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "transparent",
  },
  insuranceLeft: { flexDirection: "row", alignItems: "center", flex: 1 },
  insuranceTextContainer: { marginLeft: 10, flex: 1 },
  insuranceName: { fontSize: 14, fontWeight: "600" },
  insuranceDesc: { fontSize: 11, marginTop: 2 },
  insurancePrice: { fontSize: 13, fontWeight: "700" },
  dayUnit: { fontSize: 10, fontWeight: "400" },
  receiptRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  receiptDivider: {
    height: 1,
    backgroundColor: "#E9ECEF",
    marginVertical: 12,
  },
  totalLabel: { fontSize: 15, fontWeight: "700" },
  totalPrice: { fontSize: 19, fontWeight: "800" },
  footer: { padding: 16, borderTopWidth: 1, borderTopColor: "#F1F3F5" },
  confirmButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  confirmButtonText: { color: "#FFF", fontSize: 16, fontWeight: "700" },
});
