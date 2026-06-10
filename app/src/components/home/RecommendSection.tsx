// app/src/components/home/RecommendSection.tsx
import { ALL_CAR_LIST } from "@/app/src/constants/carData"; // 🔔 데이터 로드
import { Colors } from "@/constants/theme";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface RecommendSectionProps {
  onPressCar: (carName: string) => void;
  onPressMore: () => void;
}

export function RecommendSection({
  onPressCar,
  onPressMore,
}: RecommendSectionProps) {
  const themeTextMain = (Colors as any).textMain || "#212529";
  const themePrimary = (Colors as any).primary || "#4A90E2";

  // 홈 화면에는 상위 대표 인기 모델 3개(아반떼, 투싼, 그랜저)만 선별 노출
  const popularCars = ALL_CAR_LIST.filter((car) =>
    ["아반떼 CN7", "투싼 하이브리드", "더 뉴 그랜저"].includes(car.name),
  );

  // 만약 필터 결과가 비어있으면 안전하게 앞 3개 노출
  const displayCars =
    popularCars.length > 0 ? popularCars : ALL_CAR_LIST.slice(10, 13);

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={[styles.sectionTitle, { color: themeTextMain }]}>
          지금 가장 인기 있는 차량 🔥
        </Text>
        <TouchableOpacity style={styles.moreBtn} onPress={onPressMore}>
          <Text style={[styles.moreBtnText, { color: themePrimary }]}>
            전체보기
          </Text>
          <MaterialCommunityIcons
            name="chevron-right"
            size={16}
            color={themePrimary}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.cardGrid}>
        {displayCars.map((car) => (
          <TouchableOpacity
            key={car.id}
            style={styles.carCard}
            onPress={() => onPressCar(car.name)}
          >
            {/* 🎯 스튜디오 360 스타일 배경 미니 박스 */}
            <View style={styles.imageWrapper}>
              <Image
                source={{ uri: car.imageUrl }}
                style={styles.carImage}
                resizeMode="contain"
              />
            </View>

            <View style={styles.infoArea}>
              <Text style={styles.tagText}>{car.tag}</Text>
              <Text
                style={[styles.carName, { color: themeTextMain }]}
                numberOfLines={1}
              >
                {car.name}
              </Text>
              <Text style={[styles.capacityText]}>
                👤 {car.capacity}인승 · {car.fuel}
              </Text>
              <Text style={[styles.carPrice, { color: themePrimary }]}>
                {car.price}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 25, paddingHorizontal: 20 },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  sectionTitle: { fontSize: 16, fontWeight: "700" },
  moreBtn: { flexDirection: "row", alignItems: "center" },
  moreBtnText: { fontSize: 13, fontWeight: "600" },
  cardGrid: { flexDirection: "row", justifyContent: "space-between", gap: 8 },
  carCard: {
    flex: 1,
    backgroundColor: "#FFF",
    borderRadius: 14,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E9ECEF",
  },
  imageWrapper: {
    width: "100%",
    height: 90,
    backgroundColor: "#FAFAFA",
    padding: 6,
  },
  carImage: { width: "100%", height: "100%" },
  infoArea: { padding: 10, gap: 1 },
  tagText: {
    fontSize: 9,
    fontWeight: "700",
    color: "#FF9800",
    marginBottom: 2,
  },
  carName: { fontSize: 13, fontWeight: "700" },
  capacityText: { fontSize: 10, color: "#868E96" },
  carPrice: { fontSize: 11, fontWeight: "700", marginTop: 2 },
});
