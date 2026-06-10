// app/src/components/rent/ShortTermRentScreen.tsx
import { ALL_CAR_LIST, CarInfo } from "@/app/src/constants/carData"; // 🔔 확장된 20대 데이터 마스터 로드
import { Colors } from "@/constants/theme";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

interface ShortTermRentScreenProps {
  selectedLocation: string | null;
  startDate: number | null;
  endDate: number | null;
  onPressBack: () => void;
  onSelectCar: (car: CarInfo) => void;
}

export function ShortTermRentScreen({
  selectedLocation,
  startDate,
  endDate,
  onPressBack,
  onSelectCar,
}: ShortTermRentScreenProps) {
  const [selectedTabCapacity, setSelectedTabCapacity] = useState<number>(5); // 초기 진입은 대중적인 5인승 선택

  const themePrimary = (Colors as any).primary || "#4A90E2";
  const themeTextMain = (Colors as any).textMain || "#212529";
  const themeTextMuted = (Colors as any).textMuted || "#868E96";

  // 🎯 선택된 인원 필터 탭에 맞춰 정확히 5대씩 필터링 출력
  const filteredCars = ALL_CAR_LIST.filter((car) => {
    if (selectedTabCapacity === 8) return car.capacity >= 8; // 8인승 이상 다인승 처리
    return car.capacity === selectedTabCapacity;
  });

  const capacityTabs = [
    { label: "2인승", val: 2 },
    { label: "4인승", val: 4 },
    { label: "5인승", val: 5 },
    { label: "8인승+", val: 8 },
  ];

  return (
    <View style={styles.container}>
      {/* 고정 상단 헤더 */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onPressBack}>
          <MaterialCommunityIcons
            name="arrow-left"
            size={26}
            color={themeTextMain}
          />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: themeTextMain }]}>
          인원별 차량 선택
        </Text>
        <View style={{ width: 26 }} />
      </View>

      {/* 🎯 탑승 인원별 조건 변경 카테고리 필터 탭 세션 */}
      <View style={styles.tabBar}>
        {capacityTabs.map((tab) => {
          const isActive = selectedTabCapacity === tab.val;
          return (
            <TouchableOpacity
              key={tab.val}
              style={[
                styles.tabItem,
                isActive && {
                  borderBottomColor: themePrimary,
                  borderBottomWidth: 3,
                },
              ]}
              onPress={() => setSelectedTabCapacity(tab.val)}
            >
              <Text
                style={[
                  styles.tabText,
                  {
                    color: isActive ? themePrimary : themeTextMuted,
                    fontWeight: isActive ? "700" : "500",
                  },
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* 매칭 차량 20대 풀 리스트 뷰 영역 */}
      <ScrollView
        contentContainerStyle={styles.scrollList}
        showsVerticalScrollIndicator={false}
      >
        {filteredCars.map((car) => (
          <View key={car.id} style={styles.carRowCard}>
            {/* 🎯 이모티콘을 완벽하게 걷어내고 스튜디오 정렬 스펙 적용 */}
            <View style={styles.imgContainer}>
              <Image
                source={{ uri: car.imageUrl }}
                style={styles.rowCarImage}
                resizeMode="contain"
              />
            </View>

            <View style={styles.carMainInfo}>
              <Text style={[styles.carType, { color: themeTextMuted }]}>
                {car.type} · {car.fuel}
              </Text>
              <Text style={[styles.carNameText, { color: themeTextMain }]}>
                {car.name}
              </Text>
              <Text style={styles.rowTag}>{car.tag}</Text>
              <Text style={[styles.priceText, { color: themePrimary }]}>
                {car.price}
              </Text>
            </View>

            <TouchableOpacity
              style={[styles.bookBtn, { backgroundColor: themePrimary }]}
              onPress={() => onSelectCar(car)} // 🎯 여기를 전달받은 오브젝트 바인딩 함수로 교체!
            >
              <Text style={styles.bookBtnText}>예약</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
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
  headerTitle: { fontSize: 16, fontWeight: "700" },
  tabBar: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E9ECEF",
  },
  tabItem: { flex: 1, alignItems: "center", paddingVertical: 14 },
  tabText: { fontSize: 14 },
  scrollList: { padding: 20 },
  carRowCard: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 14,
    alignItems: "center",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E9ECEF",
  },
  imgContainer: {
    width: 100,
    height: 75,
    backgroundColor: "#FAFAFA",
    borderRadius: 10,
    padding: 4,
    justifyContent: "center",
  },
  rowCarImage: { width: "100%", height: "100%" },
  carMainInfo: { flex: 1, marginLeft: 14, gap: 1 },
  carType: { fontSize: 11, fontWeight: "500" },
  carNameText: { fontSize: 15, fontWeight: "700" },
  rowTag: { fontSize: 11, color: "#FF9800", fontWeight: "600" },
  priceText: { fontSize: 12, fontWeight: "700", marginTop: 2 },
  bookBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8 },
  bookBtnText: { color: "#FFF", fontSize: 12, fontWeight: "700" },
});
