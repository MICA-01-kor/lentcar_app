// app/src/components/rent/CarDetailViewerScreen.tsx
import { Colors } from "@/constants/theme";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
    Dimensions,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

interface CarDetailViewerScreenProps {
  carName: string;
  onPressBack: () => void;
}

// 🎯 [데이터 매칭 마스터 테이블] 차종별 실제 360도 각도 시퀀스 하이퍼 리얼 이미지 매핑
const CAR_DATA_REGISTRY: Record<
  string,
  { desc: string; images: string[]; tags: string[] }
> = {
  아반떼: {
    desc: "20대 선호도 1위 · 스마트 스트림 가솔린 1.6 연비 마스터 세단",
    tags: ["컴팩트 세단", "연비 15.4km/L", "선루프 탑재"],
    images: [
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=600&q=80", // 정면 (화이트 세단)
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=600&q=80", // 우측면
      "https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=600&q=80", // 후면
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=600&q=80", // 좌측면
    ],
  },
  투싼: {
    desc: "차박·아웃도어 필수템 · 광활한 레그룸과 러기지 스페이스의 강자",
    tags: ["준중형 SUV", "폴딩 차박", "사륜 구동"],
    images: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80", // 정면 (SUV 쿼터뷰)
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=600&q=80", // 측면 액티브
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80", // 후면 트랙
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=600&q=80", // 사이드 디테일
    ],
  },
  그랜저: {
    desc: "VIP 비즈니스 클래스 · 품격 있는 드라이빙을 선사하는 플래그십",
    tags: ["대형 세단", "보스 사운드", "반자율주행"],
    images: [
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80", // 정면 (프리미엄 세단 블래키시)
      "https://images.unsplash.com/photo-1525609004556-c46c7d6cf0a3?auto=format&fit=crop&w=600&q=80", // 측면 뷰
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=600&q=80", // 스포츠 테일
      "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=600&q=80", // 와이드 범퍼 프레임
    ],
  },
};

export function CarDetailViewerScreen({
  carName,
  onPressBack,
}: CarDetailViewerScreenProps) {
  const [currentFrame, setCurrentFrame] = useState(0);
  const [lastX, setLastX] = useState(0);

  const themePrimary = (Colors as any).primary || "#4A90E2";
  const themeSurface = (Colors as any).surface || "#FFFFFF";
  const themeTextMain = (Colors as any).textMain || "#212529";
  //  const themeTextMuted = (Colors as any).textMuted || "#868E96";

  // 🔍 [매칭 가드 로직] 등록 안 된 차량 명칭이 들어올 경우 '아반떼' 에셋을 기본값(Fallback)으로 적용하여 무조건 렌더링 에러 차단
  const activeCarKey = CAR_DATA_REGISTRY[carName] ? carName : "아반떼";
  const currentCarData = CAR_DATA_REGISTRY[activeCarKey];
  const frameImages = currentCarData.images;

  // 좌우 스와이프 로테이션 엔진
  const handleTouchMove = (event: any) => {
    const currentX = event.nativeEvent.pageX;
    const diffX = currentX - lastX;

    if (Math.abs(diffX) > 12) {
      // 감도를 12로 살짝 상향하여 더 쫀득하게 회전하도록 세팅
      if (diffX > 0) {
        setCurrentFrame((prev) =>
          prev === 0 ? frameImages.length - 1 : prev - 1,
        );
      } else {
        setCurrentFrame((prev) =>
          prev === frameImages.length - 1 ? 0 : prev + 1,
        );
      }
      setLastX(currentX);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: "#111418" }]}>
      {/* 1. 상단 바 */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onPressBack} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={26} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{carName} 실물 외관 점검</Text>
        <View style={{ width: 26 }} />
      </View>

      {/* 2. 조작 가이드 안내바 */}
      <View style={styles.guideBar}>
        <MaterialCommunityIcons
          name="gesture-swipe-horizontal"
          size={18}
          color={themePrimary}
        />
        <Text style={{ color: "#ADB5BD", fontSize: 12, fontWeight: "600" }}>
          차량을 좌우로 쓸어 넘겨 360도 돌려보세요
        </Text>
      </View>

      {/* 3. 360도 드래그 뷰 존 (Pinch-to-Zoom 완벽 대응) */}
      <ScrollView
        maximumZoomScale={3.0}
        minimumZoomScale={1.0}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.zoomWrapper}
      >
        <View
          style={styles.imageHitbox}
          onTouchStart={(e) => setLastX(e.nativeEvent.pageX)}
          onTouchMove={handleTouchMove}
        >
          <Image
            source={{ uri: frameImages[currentFrame] }}
            style={styles.carMainImage}
            resizeMode="contain"
          />
        </View>
      </ScrollView>

      {/* 4. 회전 각도 트랙 인디케이터 도트 */}
      <View style={styles.indicatorTrack}>
        {frameImages.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              {
                backgroundColor:
                  index === currentFrame ? themePrimary : "#495057",
              },
              index === currentFrame && { width: 16 },
            ]}
          />
        ))}
      </View>

      {/* 5. 하단 다이내믹 차량 스펙 제원 보드 */}
      <View style={[styles.bottomDetails, { backgroundColor: themeSurface }]}>
        <View style={styles.detailRow}>
          <Text style={[styles.carTitleText, { color: themeTextMain }]}>
            {carName}
          </Text>
          <Text
            style={[
              styles.statusBadge,
              { color: themePrimary, borderColor: themePrimary },
            ]}
          >
            인스펙션 인증 완료
          </Text>
        </View>

        {/* 선택한 차종에 맞는 전용 설명문 노출 */}
        <Text
          style={{
            fontSize: 13,
            color: "#495057",
            marginTop: 6,
            lineHeight: 18,
          }}
        >
          {currentCarData.desc}
        </Text>

        {/* 선택한 차종 전용 태그 배치 */}
        <View style={styles.tagWrapper}>
          {currentCarData.tags.map((tag, i) => (
            <View key={i} style={styles.tagCell}>
              <Text
                style={{ color: "#495057", fontSize: 11, fontWeight: "600" }}
              >
                #{tag}
              </Text>
            </View>
          ))}
        </View>

        {/* 차량 장치 그리드 */}
        <View style={styles.featureGrid}>
          <View style={styles.featureItem}>
            <MaterialCommunityIcons
              name="shield-car"
              size={24}
              color={themePrimary}
            />
            <Text style={styles.featureText}>종합 안심 보험</Text>
          </View>
          <View style={styles.featureItem}>
            <MaterialCommunityIcons
              name="snowflake"
              size={24}
              color="#26A69A"
            />
            <Text style={styles.featureText}>사계절 쾌적시트</Text>
          </View>
          <View style={styles.featureItem}>
            <MaterialCommunityIcons name="steering" size={24} color="#5C6BC0" />
            <Text style={styles.featureText}>자율주행 어시스트</Text>
          </View>
        </View>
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
  },
  backButton: { padding: 4 },
  headerTitle: { fontSize: 16, fontWeight: "700", color: "#FFF" },
  guideBar: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    paddingVertical: 10,
    backgroundColor: "#1A1D23",
  },
  zoomWrapper: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT * 0.42,
    justifyContent: "center",
    alignItems: "center",
  },
  imageHitbox: {
    width: SCREEN_WIDTH,
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  carMainImage: { width: SCREEN_WIDTH * 0.95, height: "90%" },
  indicatorTrack: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
    marginVertical: 10,
  },
  dot: { width: 6, height: 6, borderRadius: 3 },
  bottomDetails: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingBottom: 35,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  carTitleText: { fontSize: 20, fontWeight: "800" },
  statusBadge: {
    fontSize: 11,
    fontWeight: "700",
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  tagWrapper: { flexDirection: "row", gap: 6, marginTop: 12 },
  tagCell: {
    backgroundColor: "#F1F3F5",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  featureGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: "#F1F3F5",
    paddingTop: 16,
  },
  featureItem: { alignItems: "center", gap: 6, flex: 1 },
  featureText: { fontSize: 12, fontWeight: "600", color: "#495057" },
});
