// app/src/components/rent/PaymentScreen.tsx
import { CarReview } from "@/app/(tabs)";
import { CarInfo } from "@/app/src/constants/carData";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Alert,
  Dimensions,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

interface PaymentScreenProps {
  car: CarInfo;
  reviews: CarReview[]; // 혹은 확실한 타입을 위해 index.tsx에서 export한 CarReview[] 타입을 사용해도 됩니다.
  location: string | null;
  startDate: number | null;
  endDate: number | null;
  onUpdateLocation: (location: string | null) => void;
  onUpdateDates: (startDate: number | null, endDate: number | null) => void;
  onPressBack: () => void;
  onPaymentComplete: () => void;
}
export function PaymentScreen({
  car,
  reviews, // 구조분해할당 추가
  location,
  startDate,
  endDate,
  onUpdateLocation,
  onUpdateDates,
  onPressBack,
  onPaymentComplete,
}: PaymentScreenProps) {
  const [selectedInsurance, setSelectedInsurance] = useState("full");
  const [paymentMethod, setPaymentMethod] = useState("card");

  const [isMapModalVisible, setIsMapModalVisible] = useState(false);
  const [isCalendarModalVisible, setIsCalendarModalVisible] = useState(false);

  const mockLocations = [
    "서울역 KTX 주차장 본관 스폿",
    "용산역 아이파크몰 달주차장 4F",
    "강남역 2번출구 글라스타워 주차장",
    "홍대입구역 8번출구 롯데시네마 빌딩",
    "김포공항 국내선 제1주차장 C구역",
  ];

  const today = new Date();
  const mockDates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    return d;
  });

  const [localStart, setLocalStart] = useState<Date | null>(
    startDate ? new Date(startDate) : null,
  );
  const [localEnd, setLocalEnd] = useState<Date | null>(
    endDate ? new Date(endDate) : null,
  );

  const formatDate = (ts: number | null, isEnd = false) => {
    if (!ts) return isEnd ? "2026.06.11 18:00" : "2026.06.10 09:00";
    const date = new Date(ts);
    return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, "0")}.${String(date.getDate()).padStart(2, "0")} ${isEnd ? "18:00" : "09:00"}`;
  };

  const handleSelectLocation = (selectedLoc: string) => {
    onUpdateLocation(selectedLoc);
    setIsMapModalVisible(false);
    Alert.alert("장소 변경 완료", `📍 [${selectedLoc}]으로 변경되었습니다.`);
  };

  const handleSelectCalendarDate = (date: Date) => {
    if (!localStart || (localStart && localEnd)) {
      setLocalStart(date);
      setLocalEnd(null);
    } else if (localStart && !localEnd) {
      if (date < localStart) {
        setLocalStart(date);
      } else {
        setLocalEnd(date);
      }
    }
  };

  const handleApplyDates = () => {
    if (!localStart || !localEnd) {
      Alert.alert("알림", "대여일과 반납일을 모두 선택해 주세요.");
      return;
    }
    onUpdateDates(localStart.getTime(), localEnd.getTime());
    setIsCalendarModalVisible(false);
    Alert.alert(
      "일정 변경 완료",
      "📅 이용 일정이 성공적으로 재반영되었습니다.",
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onPressBack}>
          <MaterialCommunityIcons name="arrow-left" size={26} color="#212529" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>확인 및 결제</Text>
        <View style={{ width: 26 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollList}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <Text style={styles.cardTitle}>선택하신 예약 조건</Text>
          <View style={styles.carRow}>
            <View style={styles.imgWrapper}>
              <Image
                source={{ uri: car.imageUrl }}
                style={styles.carImage}
                resizeMode="contain"
              />
            </View>
            <View style={styles.carMeta}>
              <Text style={styles.carBrandText}>
                {car.type} · {car.fuel}
              </Text>
              <Text style={styles.carNameText}>{car.name}</Text>
              <Text style={styles.carTagText}>{car.tag}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <MaterialCommunityIcons
              name="map-marker-radius"
              size={20}
              color="#4A90E2"
              style={{ marginTop: 2 }}
            />
            <View style={styles.infoTextGroup}>
              <View style={styles.rowBetween}>
                <Text style={styles.infoLabel}>대여/반납 장소</Text>
                <TouchableOpacity onPress={() => setIsMapModalVisible(true)}>
                  <Text style={styles.changeActionBtnText}>지도에서 변경</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.infoValue}>
                {location || "서울역 KTX 주차장 종합 스폿"}
              </Text>
            </View>
          </View>

          <View style={[styles.infoRow, { marginTop: 16 }]}>
            <MaterialCommunityIcons
              name="clock-outline"
              size={20}
              color="#26A69A"
              style={{ marginTop: 2 }}
            />
            <View style={styles.infoTextGroup}>
              <View style={styles.rowBetween}>
                <Text style={styles.infoLabel}>이용 일정</Text>
                <TouchableOpacity
                  onPress={() => setIsCalendarModalVisible(true)}
                >
                  <Text style={styles.changeActionBtnText}>일정 변경</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.infoValue}>
                {formatDate(startDate)} ~ {formatDate(endDate, true)}
              </Text>
            </View>
          </View>
        </View>

        {/* 📋 [신규 추가] 실시간 정성 리뷰 섹션 시각화 */}
        {reviews.length > 0 && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              🔥 이 차를 먼저 탄 유저들의 리얼 평
            </Text>
            {reviews.map((rev) => (
              <View key={rev.id} style={{ marginBottom: 12 }}>
                <View style={styles.rowBetween}>
                  <Text
                    style={{
                      fontSize: 13,
                      fontWeight: "700",
                      color: "#495057",
                    }}
                  >
                    {rev.userMaskedId}님
                  </Text>
                  <Text style={{ fontSize: 11, color: "#999" }}>
                    {rev.writeDate}
                  </Text>
                </View>
                <Text style={styles.reviewSubText}>{rev.cleanliness}</Text>
                <Text style={styles.reviewSubText}>{rev.drivingExp}</Text>
                <View style={styles.dividerMini} />
              </View>
            ))}
          </View>
        )}

        <View style={styles.card}>
          <Text style={styles.cardTitle}>차량손해 면책 상품 (보험)</Text>
          <TouchableOpacity
            style={[
              styles.insuranceOption,
              selectedInsurance === "full" && styles.activeOption,
            ]}
            onPress={() => setSelectedInsurance("full")}
          >
            <MaterialCommunityIcons
              name={
                selectedInsurance === "full"
                  ? "radiobox-marked"
                  : "radiobox-blank"
              }
              size={20}
              color={selectedInsurance === "full" ? "#4A90E2" : "#ADB5BD"}
            />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.insuranceName}>
                완전 면책 (고객부담금 0원)
              </Text>
              <Text style={styles.insuranceSub}>
                사고 발생 시 수리비 전액 면제 (추천)
              </Text>
            </View>
            <Text style={styles.insurancePrice}>+ 14,500원</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.insuranceOption,
              { marginTop: 10 },
              selectedInsurance === "light" && styles.activeOption,
            ]}
            onPress={() => setSelectedInsurance("light")}
          >
            <MaterialCommunityIcons
              name={
                selectedInsurance === "light"
                  ? "radiobox-marked"
                  : "radiobox-blank"
              }
              size={20}
              color={selectedInsurance === "light" ? "#4A90E2" : "#ADB5BD"}
            />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.insuranceName}>
                일반 면책 (고객부담금 30만 원)
              </Text>
              <Text style={styles.insuranceSub}>
                사고 발생 시 건당 최대 30만원 부담
              </Text>
            </View>
            <Text style={styles.insurancePrice}>+ 7,200원</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>결제 수단</Text>
          <View style={styles.payMethodGroup}>
            <TouchableOpacity
              style={[
                styles.payMethodBtn,
                paymentMethod === "card" && styles.activeMethod,
              ]}
              onPress={() => setPaymentMethod("card")}
            >
              <MaterialCommunityIcons
                name="credit-card-outline"
                size={22}
                color={paymentMethod === "card" ? "#4A90E2" : "#495057"}
              />
              <Text
                style={[
                  styles.payMethodText,
                  paymentMethod === "card" && { color: "#4A90E2" },
                ]}
              >
                신용/체크카드
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.payMethodBtn,
                paymentMethod === "kakao" && styles.activeMethod,
              ]}
              onPress={() => setPaymentMethod("kakao")}
            >
              <MaterialCommunityIcons
                name="wallet"
                size={22}
                color={paymentMethod === "kakao" ? "#FFB300" : "#495057"}
              />
              <Text
                style={[
                  styles.payMethodText,
                  paymentMethod === "kakao" && { color: "#FFB300" },
                ]}
              >
                카카오페이
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={[styles.card, { marginBottom: 30 }]}>
          <Text style={styles.cardTitle}>금액 정산 내역</Text>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>차량 대여료 기본 요금</Text>
            <Text style={styles.priceVal}>{car.price}</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>면책 상품 보험 적용료</Text>
            <Text style={styles.priceVal}>
              {selectedInsurance === "full" ? "14,500원" : "7,200원"}
            </Text>
          </View>
          <View style={[styles.divider, { marginVertical: 12 }]} />
          <View style={styles.priceRow}>
            <Text
              style={[
                styles.priceLabel,
                { fontWeight: "800", color: "#212529" },
              ]}
            >
              최종 결제 금액
            </Text>
            <Text style={styles.totalPriceText}>
              {selectedInsurance === "full" ? "92,500원" : "85,200원"}
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.paySubmitBtn}
          onPress={onPaymentComplete}
        >
          <Text style={styles.paySubmitBtnText}>안전하게 결제하기</Text>
        </TouchableOpacity>
      </View>

      {/* ==================== [모달 1] 지도 ==================== */}
      <Modal
        visible={isMapModalVisible}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.mapModalContainer}>
            <View style={styles.modalHeaderRow}>
              <Text style={styles.modalMainTitle}>
                대여/반납 가능 스폿 스캔
              </Text>
              <TouchableOpacity onPress={() => setIsMapModalVisible(false)}>
                <MaterialCommunityIcons
                  name="close"
                  size={24}
                  color="#212529"
                />
              </TouchableOpacity>
            </View>
            <View style={styles.mapVisualGraphic}>
              <MaterialCommunityIcons name="map" size={48} color="#B0BEC5" />
              <Text style={styles.mapGraphicText}>
                수원시 팔달구 매산로 인근 대여 구역
              </Text>
              <View style={[styles.mapPinMock, { top: 30, left: 60 }]} />
              <View
                style={[
                  styles.mapPinMock,
                  { top: 90, right: 70, backgroundColor: "#E53935" },
                ]}
              />
            </View>
            <Text style={styles.sectionSubGuide}>
              가까운 추천 대여 구역 선택
            </Text>
            <ScrollView style={{ flex: 1, marginTop: 8 }}>
              {mockLocations.map((item, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={styles.locationSelectItem}
                  onPress={() => handleSelectLocation(item)}
                >
                  <MaterialCommunityIcons
                    name="car-connected"
                    size={20}
                    color="#4A90E2"
                  />
                  <Text style={styles.locationItemText}>{item}</Text>
                  <MaterialCommunityIcons
                    name="chevron-right"
                    size={18}
                    color="#CED4DA"
                    style={{ marginLeft: "auto" }}
                  />
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* ==================== [모달 2] 캘린더 ==================== */}
      <Modal
        visible={isCalendarModalVisible}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.calendarModalContainer}>
            <View style={styles.modalHeaderRow}>
              <Text style={styles.modalMainTitle}>이용 대여 일정 지정</Text>
              <TouchableOpacity
                onPress={() => setIsCalendarModalVisible(false)}
              >
                <MaterialCommunityIcons
                  name="close"
                  size={24}
                  color="#212529"
                />
              </TouchableOpacity>
            </View>
            <Text style={styles.calendarPeriodGuide}>
              {localStart
                ? `${localStart.getMonth() + 1}월 ${localStart.getDate()}일`
                : "시작일"}{" "}
              ~{" "}
              {localEnd
                ? `${localEnd.getMonth() + 1}월 ${localEnd.getDate()}일`
                : "종료일"}
            </Text>
            <View style={styles.calendarGrid}>
              {mockDates.map((dateItem, idx) => {
                const isSelectedStart =
                  localStart &&
                  dateItem.toDateString() === localStart.toDateString();
                const isSelectedEnd =
                  localEnd &&
                  dateItem.toDateString() === localEnd.toDateString();
                const isInRange =
                  localStart &&
                  localEnd &&
                  dateItem > localStart &&
                  dateItem < localEnd;
                return (
                  <TouchableOpacity
                    key={idx}
                    style={[
                      styles.calendarDayCell,
                      (isSelectedStart || isSelectedEnd) &&
                        styles.selectedDayCell,
                      isInRange && styles.rangeDayCell,
                    ]}
                    onPress={() => handleSelectCalendarDate(dateItem)}
                  >
                    <Text
                      style={[
                        styles.dayCellText,
                        (isSelectedStart || isSelectedEnd) && {
                          color: "#FFF",
                          fontWeight: "700",
                        },
                      ]}
                    >
                      {dateItem.getDate()}
                    </Text>
                    <Text
                      style={[
                        styles.dayCellSubText,
                        (isSelectedStart || isSelectedEnd) && { color: "#FFF" },
                      ]}
                    >
                      {
                        ["일", "월", "화", "수", "목", "금", "토"][
                          dateItem.getDay()
                        ]
                      }
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            <Text style={styles.calendarTipText}>
              ℹ️ 대여일과 반납일을 순서대로 각각 원터치 매핑해 주세요.
            </Text>
            <TouchableOpacity
              style={styles.applyCalendarBtn}
              onPress={handleApplyDates}
            >
              <Text style={styles.applyCalendarBtnText}>
                변경 일정 조건 확정 적용
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F9FA" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 56,
    paddingHorizontal: 16,
    backgroundColor: "#FFF",
    borderBottomWidth: 1,
    borderBottomColor: "#F1F3F5",
  },
  headerTitle: { fontSize: 16, fontWeight: "700", color: "#212529" },
  scrollList: { padding: 20 },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E9ECEF",
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#212529",
    marginBottom: 14,
  },
  carRow: { flexDirection: "row", alignItems: "center" },
  imgWrapper: {
    width: 90,
    height: 65,
    backgroundColor: "#FAFAFA",
    borderRadius: 10,
    padding: 4,
    justifyContent: "center",
  },
  carImage: { width: "100%", height: "100%" },
  carMeta: { marginLeft: 14, flex: 1 },
  carBrandText: { fontSize: 11, color: "#868E96", fontWeight: "500" },
  carNameText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#212529",
    marginTop: 1,
  },
  carTagText: {
    fontSize: 11,
    color: "#FF9800",
    fontWeight: "600",
    marginTop: 2,
  },
  divider: { height: 1, backgroundColor: "#F1F3F5", marginVertical: 14 },
  dividerMini: { height: 1, backgroundColor: "#F8F9FA", marginTop: 8 },
  infoRow: { flexDirection: "row", alignItems: "flex-start" },
  infoTextGroup: { marginLeft: 12, flex: 1 },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  infoLabel: { fontSize: 11, color: "#868E96", fontWeight: "600" },
  changeActionBtnText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#4A90E2",
    paddingHorizontal: 4,
  },
  infoValue: { fontSize: 14, color: "#212529", fontWeight: "700" },
  insuranceOption: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E9ECEF",
    backgroundColor: "#FAFAFA",
  },
  activeOption: {
    borderColor: "#4A90E2",
    backgroundColor: "rgba(74, 144, 226, 0.04)",
  },
  insuranceName: { fontSize: 13, fontWeight: "700", color: "#212529" },
  insuranceSub: { fontSize: 11, color: "#868E96", marginTop: 2 },
  insurancePrice: { fontSize: 12, fontWeight: "700", color: "#495057" },
  payMethodGroup: { flexDirection: "row", gap: 10 },
  payMethodBtn: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    height: 46,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E9ECEF",
    backgroundColor: "#FAFAFA",
  },
  activeMethod: {
    borderColor: "#4A90E2",
    backgroundColor: "rgba(74, 144, 226, 0.04)",
  },
  payMethodText: { fontSize: 13, fontWeight: "600", color: "#495057" },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 3,
  },
  priceLabel: { fontSize: 13, color: "#868E96" },
  priceVal: { fontSize: 13, fontWeight: "600", color: "#212529" },
  totalPriceText: { fontSize: 18, fontWeight: "800", color: "#4A90E2" },
  bottomBar: {
    backgroundColor: "#FFF",
    padding: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#F1F3F5",
  },
  paySubmitBtn: {
    backgroundColor: "#4A90E2",
    height: 52,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  paySubmitBtnText: { color: "#FFF", fontSize: 15, fontWeight: "700" },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "flex-end",
  },
  mapModalContainer: {
    height: SCREEN_HEIGHT * 0.72,
    backgroundColor: "#FFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
  },
  calendarModalContainer: {
    height: SCREEN_HEIGHT * 0.45,
    backgroundColor: "#FFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
  },
  modalHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  modalMainTitle: { fontSize: 17, fontWeight: "700", color: "#212529" },
  mapVisualGraphic: {
    height: 160,
    backgroundColor: "#ECEFF1",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
  },
  mapGraphicText: {
    fontSize: 12,
    color: "#78909C",
    fontWeight: "600",
    marginTop: 8,
  },
  mapPinMock: {
    position: "absolute",
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#4A90E2",
    borderWidth: 2,
    borderColor: "#FFF",
  },
  sectionSubGuide: {
    fontSize: 13,
    fontWeight: "700",
    color: "#495057",
    marginTop: 20,
    marginBottom: 6,
  },
  locationSelectItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F3F5",
    gap: 10,
  },
  locationItemText: { fontSize: 14, fontWeight: "600", color: "#343A40" },
  calendarPeriodGuide: {
    backgroundColor: "rgba(74, 144, 226, 0.08)",
    textAlign: "center",
    paddingVertical: 12,
    borderRadius: 10,
    fontSize: 15,
    fontWeight: "700",
    color: "#4A90E2",
    marginBottom: 18,
  },
  calendarGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  calendarDayCell: {
    width: (SCREEN_WIDTH - 50) / 7,
    height: 55,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8F9FA",
  },
  selectedDayCell: { backgroundColor: "#4A90E2" },
  rangeDayCell: { backgroundColor: "rgba(74, 144, 226, 0.15)" },
  dayCellText: { fontSize: 14, fontWeight: "600", color: "#495057" },
  dayCellSubText: { fontSize: 10, color: "#868E96", marginTop: 2 },
  calendarTipText: {
    fontSize: 12,
    color: "#868E96",
    textAlign: "center",
    marginVertical: 10,
  },
  applyCalendarBtn: {
    backgroundColor: "#26A69A",
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  applyCalendarBtnText: { color: "#FFF", fontSize: 14, fontWeight: "700" },
  reviewSubText: { fontSize: 12, color: "#666", marginTop: 4, lineHeight: 16 },
});
