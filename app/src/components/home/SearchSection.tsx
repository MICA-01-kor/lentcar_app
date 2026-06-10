// app/src/components/home/SearchSection.tsx
import { Colors } from "@/constants/theme";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Dimensions,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

interface SearchSectionProps {
  selectedLocation: string | null;
  onLocationChange: (loc: string | null) => void;
  startDate: number | null;
  endDate: number | null;
  onDateChange: (start: number | null, end: number | null) => void;
  onPressLocation: () => void;
  onPressSchedule: () => void;
}

interface RentZone {
  id: string;
  name: string;
  carsAvailable: number;
  top: number;
  left: number;
}

const MOCK_ZONES: RentZone[] = [
  {
    id: "1",
    name: "수원역 4번 출구 주차장",
    carsAvailable: 14,
    top: 35,
    left: 25,
  },
  {
    id: "2",
    name: "강남역 2번 출구 유니온스퀘어",
    carsAvailable: 8,
    top: 20,
    left: 65,
  },
  { id: "3", name: "판교역 커넥트 존", carsAvailable: 21, top: 55, left: 55 },
  {
    id: "4",
    name: "홍대입구역 8번 출구 메가박스 주차장",
    carsAvailable: 5,
    top: 15,
    left: 30,
  },
];

export function SearchSection({
  selectedLocation,
  onLocationChange,
  startDate,
  endDate,
  onDateChange,
  onPressLocation,
  onPressSchedule,
}: SearchSectionProps) {
  const [isScheduleModalVisible, setIsScheduleModalVisible] = useState(false);
  const [isLocationModalVisible, setIsLocationModalVisible] = useState(false);

  // 🎯 6월부터 12월까지 전환 관리를 위한 현재 활성화된 월 인덱스 상태 (0이면 6월, 1이면 7월...)
  const [currentMonthIndex, setCurrentMonthIndex] = useState(0);

  const [activeZoneId, setActiveZoneId] = useState<string | null>(
    MOCK_ZONES.find((z) => z.name === selectedLocation)?.id || null,
  );

  const themePrimary = (Colors as any).primary || "#4A90E2";
  const themeSecondary = (Colors as any).secondary || "#26A69A";
  const themeSurface = (Colors as any).surface || "#FFFFFF";
  const themeTextMain = (Colors as any).textMain || "#212529";
  const themeTextMuted = (Colors as any).textMuted || "#868E96";

  // 🎯 2026년 6월부터 12월까지의 마스터 월 데이터 배열 동적 생성
  // 🎯 2026년 6월부터 12월까지의 마스터 월 데이터 배열 동적 생성
  const START_YEAR = 2026;
  const START_MONTH = 6; // 6월 시작

  const totalMonthsRange = [
    { year: START_YEAR, month: START_MONTH, totalDays: 30 }, // 6월
    { year: START_YEAR, month: START_MONTH + 1, totalDays: 31 }, // 7월
    { year: START_YEAR, month: START_MONTH + 2, totalDays: 31 }, // 8월
    { year: START_YEAR, month: START_MONTH + 3, totalDays: 30 }, // 9월
    { year: START_YEAR, month: START_MONTH + 4, totalDays: 31 }, // 10월
    { year: START_YEAR, month: START_MONTH + 5, totalDays: 30 }, // 11월
    { year: START_YEAR, month: START_MONTH + 6, totalDays: 31 }, // 12월
  ];

  const activeMonthData = totalMonthsRange[currentMonthIndex];

  // 🎯 날짜 클릭 핸들러 (연/월 정보를 결합한 정밀한 타임스탬프 ms 변환)
  const handleDayClick = (day: number) => {
    // 0시 0분 기점의 Date 객체 생성
    const clickedTimestamp = new Date(
      activeMonthData.year,
      activeMonthData.month - 1,
      day,
    ).getTime();

    if (!startDate || (startDate && endDate)) {
      onDateChange(clickedTimestamp, null);
    } else if (startDate && !endDate) {
      if (clickedTimestamp < startDate) {
        onDateChange(clickedTimestamp, null);
      } else {
        onDateChange(startDate, clickedTimestamp);
      }
    }
  };

  const handleSelectZone = (zone: RentZone) => {
    setActiveZoneId(zone.id);
    onLocationChange(zone.name);
  };

  // 🎯 겉 표기용 텍스트 포맷터 유틸리티 함수
  const formatRenderDate = (timestamp: number | null) => {
    if (!timestamp) return "";
    const d = new Date(timestamp);
    return `${d.getMonth() + 1}월 ${d.getDate()}일`;
  };

  return (
    <View style={styles.container}>
      {/* 📍 1. 대여 장소 버튼 카드 */}
      <TouchableOpacity
        style={[styles.searchCard, { backgroundColor: themeSurface }]}
        activeOpacity={0.8}
        onPress={() => {
          onPressLocation();
          setIsLocationModalVisible(true);
        }}
      >
        <View
          style={[
            styles.iconCircle,
            { backgroundColor: "rgba(74, 144, 226, 0.1)" },
          ]}
        >
          <MaterialCommunityIcons
            name="map-marker"
            size={22}
            color={themePrimary}
          />
        </View>
        <View style={styles.locationTextContainer}>
          <Text style={[styles.locationLabel, { color: themeTextMuted }]}>
            어디서 출발하시나요?
          </Text>
          <Text style={[styles.locationName, { color: themeTextMain }]}>
            {selectedLocation || "대여 장소를 선택해 주세요"}
          </Text>
        </View>
        <MaterialCommunityIcons
          name="chevron-right"
          size={20}
          color={themeTextMuted}
        />
      </TouchableOpacity>

      {/* 🗓️ 2. 대여 일정 버튼 카드 (6월 ~ 12월 최적화 반영) */}
      <TouchableOpacity
        style={[
          styles.searchCard,
          { backgroundColor: themeSurface, marginTop: 12 },
        ]}
        activeOpacity={0.8}
        onPress={() => {
          onPressSchedule();
          setIsScheduleModalVisible(true);
        }}
      >
        <View
          style={[
            styles.iconCircle,
            { backgroundColor: "rgba(38, 166, 154, 0.1)" },
          ]}
        >
          <MaterialCommunityIcons
            name="calendar-range"
            size={22}
            color={themeSecondary}
          />
        </View>
        <View style={styles.locationTextContainer}>
          <Text style={[styles.locationLabel, { color: themeTextMuted }]}>
            언제 이용하시나요?
          </Text>
          <Text style={[styles.locationName, { color: themeTextMain }]}>
            {startDate
              ? endDate
                ? `${formatRenderDate(startDate)} ~ ${formatRenderDate(endDate)} (이용 가능)`
                : `${formatRenderDate(startDate)} ~ 반납일 선택 중...`
              : "대여 및 반납 일정을 고르세요"}
          </Text>
        </View>
        <MaterialCommunityIcons
          name="chevron-right"
          size={20}
          color={themeTextMuted}
        />
      </TouchableOpacity>

      {/* 🗺️ 모달 1: 대화형 지도 주차장 선택 */}
      <Modal visible={isLocationModalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalContent,
              { backgroundColor: themeSurface, height: SCREEN_HEIGHT * 0.85 },
            ]}
          >
            <View style={styles.modalHeader}>
              <View>
                <Text style={[styles.modalTitle, { color: themeTextMain }]}>
                  대여 존(Zone) 지도 선택
                </Text>
                <Text
                  style={{ fontSize: 12, color: themeTextMuted, marginTop: 2 }}
                >
                  원하시는 주차장 핀을 터치하세요
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => setIsLocationModalVisible(false)}
                style={styles.closeButton}
              >
                <MaterialCommunityIcons
                  name="close"
                  size={24}
                  color={themeTextMain}
                />
              </TouchableOpacity>
            </View>

            <View
              style={[
                styles.mapCanvas,
                { backgroundColor: "#E3F2FD", borderColor: "#BBDEFB" },
              ]}
            >
              <View style={styles.mapGridLineH} />
              <View style={styles.mapGridLineV} />

              {MOCK_ZONES.map((zone) => {
                const isSelected = activeZoneId === zone.id;
                return (
                  <TouchableOpacity
                    key={zone.id}
                    style={[
                      styles.mapMarker,
                      { top: `${zone.top}%`, left: `${zone.left}%` },
                    ]}
                    onPress={() => handleSelectZone(zone)}
                  >
                    <View style={styles.markerContainer}>
                      <View
                        style={[
                          styles.markerBadge,
                          {
                            backgroundColor: isSelected
                              ? "#212529"
                              : themePrimary,
                          },
                        ]}
                      >
                        <Text style={styles.markerBadgeText}>
                          {zone.carsAvailable}대
                        </Text>
                      </View>
                      <MaterialCommunityIcons
                        name={isSelected ? "map-marker" : "map-marker-outline"}
                        size={34}
                        color={isSelected ? "#FF3B30" : themePrimary}
                      />
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={[styles.listSectionTitle, { color: themeTextMain }]}>
              주변 추천 대여 스폿
            </Text>
            <ScrollView
              style={{ flex: 1 }}
              showsVerticalScrollIndicator={false}
            >
              {MOCK_ZONES.map((item) => {
                const isSelected = activeZoneId === item.id;
                return (
                  <TouchableOpacity
                    key={item.id}
                    style={[
                      styles.locationSelectItem,
                      isSelected
                        ? {
                            backgroundColor: "rgba(74, 144, 226, 0.08)",
                            borderColor: themePrimary,
                          }
                        : { borderColor: "#F1F3F5" },
                    ]}
                    onPress={() => handleSelectZone(item)}
                  >
                    <MaterialCommunityIcons
                      name="map-marker-radius"
                      size={22}
                      color={isSelected ? "#FF3B30" : themePrimary}
                    />
                    <View style={{ flex: 1 }}>
                      <Text
                        style={[
                          styles.locationItemText,
                          {
                            color: themeTextMain,
                            fontWeight: isSelected ? "700" : "500",
                          },
                        ]}
                      >
                        {item.name}
                      </Text>
                      <Text
                        style={{
                          fontSize: 11,
                          color: themeTextMuted,
                          marginTop: 2,
                        }}
                      >
                        현재 즉시 대여 가능한 차량 {item.carsAvailable}대 대기중
                      </Text>
                    </View>
                    {isSelected && (
                      <MaterialCommunityIcons
                        name="check-circle"
                        size={20}
                        color={themePrimary}
                      />
                    )}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {activeZoneId && (
              <TouchableOpacity
                style={[
                  styles.confirmBtn,
                  { backgroundColor: themePrimary, marginTop: 10 },
                ]}
                onPress={() => setIsLocationModalVisible(false)}
              >
                <Text style={styles.confirmBtnText}>
                  이 지점에서 대여하기 선택
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </Modal>

      {/* 📅 모달 2: 대여 기간 선택 (6월 ~ 12월 범위 확장 및 스위처 구조 고도화) */}
      <Modal visible={isScheduleModalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalContent,
              { backgroundColor: themeSurface, height: SCREEN_HEIGHT * 0.7 },
            ]}
          >
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: themeTextMain }]}>
                대여 기간 선택 (2026년)
              </Text>
              <TouchableOpacity
                onPress={() => setIsScheduleModalVisible(false)}
                style={styles.closeButton}
              >
                <MaterialCommunityIcons
                  name="close"
                  size={24}
                  color={themeTextMain}
                />
              </TouchableOpacity>
            </View>

            {/* 🎯 월 변경 상단 컨트롤러 컨트롤러 바 */}
            <View style={styles.monthSwitcherRow}>
              <TouchableOpacity
                disabled={currentMonthIndex === 0}
                onPress={() => setCurrentMonthIndex((prev) => prev - 1)}
                style={[
                  styles.arrowBtn,
                  currentMonthIndex === 0 && { opacity: 0.3 },
                ]}
              >
                <MaterialCommunityIcons
                  name="chevron-left"
                  size={28}
                  color={themeTextMain}
                />
              </TouchableOpacity>

              <Text style={[styles.monthTitle, { color: themeTextMain }]}>
                {activeMonthData.year}년 {activeMonthData.month}월
              </Text>

              <TouchableOpacity
                disabled={currentMonthIndex === totalMonthsRange.length - 1}
                onPress={() => setCurrentMonthIndex((prev) => prev + 1)}
                style={[
                  styles.arrowBtn,
                  currentMonthIndex === totalMonthsRange.length - 1 && {
                    opacity: 0.3,
                  },
                ]}
              >
                <MaterialCommunityIcons
                  name="chevron-right"
                  size={28}
                  color={themeTextMain}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.weekHeader}>
              {["일", "월", "화", "수", "목", "금", "토"].map((w, i) => (
                <Text
                  key={i}
                  style={[
                    styles.weekText,
                    {
                      color:
                        i === 0
                          ? "#FF3B30"
                          : i === 6
                            ? themePrimary
                            : themeTextMuted,
                    },
                  ]}
                >
                  {w}
                </Text>
              ))}
            </View>

            <View style={styles.calendarGrid}>
              {Array.from({ length: activeMonthData.totalDays }).map((_, i) => {
                const day = i + 1;

                // 해당 셀의 절대 타임스탬프 계산
                const cellTimestamp = new Date(
                  activeMonthData.year,
                  activeMonthData.month - 1,
                  day,
                ).getTime();

                const isSelected =
                  cellTimestamp === startDate || cellTimestamp === endDate;
                const isInRange =
                  startDate &&
                  endDate &&
                  cellTimestamp > startDate &&
                  cellTimestamp < endDate;

                return (
                  <TouchableOpacity
                    key={i}
                    style={[
                      styles.dayCell,
                      isSelected
                        ? { backgroundColor: themePrimary, borderRadius: 8 }
                        : null,
                      isInRange
                        ? { backgroundColor: "rgba(74, 144, 226, 0.15)" }
                        : null,
                    ]}
                    onPress={() => handleDayClick(day)}
                  >
                    <Text
                      style={{
                        color: isSelected ? "#FFF" : themeTextMain,
                        fontWeight: isSelected ? "700" : "400",
                      }}
                    >
                      {day}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={styles.calendarTip}>
              ※ 좌우 화살표를 눌러 6월부터 12월까지 일정을 선택할 수 있습니다.
            </Text>

            {startDate && endDate && (
              <TouchableOpacity
                style={[
                  styles.confirmBtn,
                  { backgroundColor: themePrimary, marginTop: "auto" },
                ]}
                onPress={() => setIsScheduleModalVisible(false)}
              >
                <Text style={styles.confirmBtnText}>선택 완료</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 20, marginTop: -20, zIndex: 10 },
  searchCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  locationTextContainer: { flex: 1 },
  locationLabel: { fontSize: 11, fontWeight: "500", marginBottom: 2 },
  locationName: { fontSize: 14, fontWeight: "700" },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  modalContent: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  modalTitle: { fontSize: 16, fontWeight: "700" },
  closeButton: { padding: 4 },
  mapCanvas: {
    width: "100%",
    height: 220,
    borderRadius: 16,
    marginBottom: 15,
    overflow: "hidden",
    position: "relative",
    borderWidth: 1,
  },
  mapGridLineH: {
    position: "absolute",
    top: "50%",
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: "rgba(255,255,255,0.6)",
  },
  mapGridLineV: {
    position: "absolute",
    left: "50%",
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: "rgba(255,255,255,0.6)",
  },
  mapMarker: {
    position: "absolute",
    transform: [{ translateX: -17 }, { translateY: -34 }],
  },
  markerContainer: { alignItems: "center", position: "relative" },
  markerBadge: {
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 6,
    position: "absolute",
    top: -14,
    zIndex: 2,
  },
  markerBadgeText: { color: "#FFF", fontSize: 9, fontWeight: "700" },
  listSectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 10,
    marginTop: 5,
  },
  locationSelectItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    gap: 12,
    borderWidth: 1,
    marginBottom: 8,
  },
  locationItemText: { fontSize: 14 },

  // 🎯 월 스위칭 전용 레이아웃 스타일
  monthSwitcherRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 40,
    marginBottom: 15,
  },
  arrowBtn: { padding: 4, justifyContent: "center", alignItems: "center" },
  monthTitle: { fontSize: 18, fontWeight: "800", textAlign: "center" },

  weekHeader: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 12,
  },
  weekText: {
    fontSize: 12,
    fontWeight: "600",
    width: `${100 / 7}%`,
    textAlign: "center",
  },
  calendarGrid: { flexDirection: "row", flexWrap: "wrap" },
  dayCell: {
    width: `${100 / 7}%`,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 3,
  },
  calendarTip: {
    fontSize: 12,
    color: "#868E96",
    textAlign: "center",
    marginTop: 15,
    fontWeight: "500",
  },
  confirmBtn: { paddingVertical: 14, borderRadius: 12, alignItems: "center" },
  confirmBtnText: { color: "#FFF", fontSize: 14, fontWeight: "700" },
});
