// app/(tabs)/index.tsx
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Modal,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// 컴포넌트 임포트
import { HomeHeader } from "@/app/src/components/home/HomeHeader";
import { MainBanner } from "@/app/src/components/home/MainBanner";
import { QuickMenu } from "@/app/src/components/home/QuickMenu";
import { RecommendSection } from "@/app/src/components/home/RecommendSection";
import { SearchSection } from "@/app/src/components/home/SearchSection";
import { MyPageScreen } from "@/app/src/components/mypage/MyPageScreen";
import { PaymentScreen } from "@/app/src/components/rent/PaymentScreen";
import { ALL_CAR_LIST, CarInfo } from "@/app/src/constants/carData";

const LM_STUDIO_PC_IP = "172.30.1.70";
const LM_STUDIO_API_URL = `http://${LM_STUDIO_PC_IP}:1234/v1/chat/completions`;

export interface CarReview {
  id: string;
  userMaskedId: string;
  rating: number;
  cleanliness: string;
  drivingExp: string;
  etcInfo: string;
  writeDate: string;
}

const MOCK_REVIEWS: CarReview[] = [
  {
    id: "r1",
    userMaskedId: "bho***",
    rating: 5,
    cleanliness: "차량이 매우 깨끗하고 담배 냄새가 전혀 나지 않았습니다.",
    drivingExp: "고속 주행 시에도 안정감이 느껴졌고 연비가 훌륭했습니다.",
    etcInfo: "블루투스 연결이 유연하고 내비게이션도 최신이었습니다.",
    writeDate: "2026-03-12",
  },
  {
    id: "r2",
    userMaskedId: "kim***",
    rating: 4,
    cleanliness:
      "전반적으로 깔끔했으나 조수석 매트에 약간의 먼지가 있었습니다.",
    drivingExp: "브레이크 반응이 즉각적이고 도심 주행용으로 최적입니다.",
    etcInfo: "트렁크 공간이 생각보다 넓어 유용했습니다.",
    writeDate: "2026-03-10",
  },
];

export default function HomeScreen() {
  // 📍 메인 화면 제어 및 비즈니스 로직용 State
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [startDate, setStartDate] = useState<number | null>(null);
  const [endDate, setEndDate] = useState<number | null>(null);

  // 🛠️ 경고가 발생했던 미사용 상태 변수들을 하단 모달창 visible에 연동 완료
  const [isScheduleModalVisible, setIsScheduleModalVisible] = useState(false);
  const [isLocationModalVisible, setIsLocationModalVisible] = useState(false);

  // ⚡ 타입을 명확하게 확장하여 'MYPAGE' 스위칭 비교 시 에러가 나지 않도록 처리
  const [currentView, setCurrentView] = useState<
    "HOME" | "MYPAGE" | "PAYMENT" | "RENT_LIST"
  >("HOME");
  const [selectedCar, setSelectedCar] = useState<CarInfo | null>(null);

  // 💬 AI 챗봇 전용 State
  const [isAiModalVisible, setIsAiModalVisible] = useState(false);
  const [chatMessages, setChatMessages] = useState<
    { role: "user" | "assistant"; content: string }[]
  >([
    {
      role: "assistant",
      content:
        "안녕하세요! 지능형 차편 안내원 가온입니다. 차량 추천, 가격 문의, 카풀 가이드 등 궁금한 점을 편하게 말씀해 주세요! 🚗",
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isAiThinking, setIsAiThinking] = useState(false);

  const chatScrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    if (isAiModalVisible) {
      setTimeout(() => {
        chatScrollViewRef.current?.scrollToEnd({ animated: true });
      }, 150);
    }
  }, [chatMessages, isAiModalVisible]);

  // ⚡ 메뉴 클릭 헨들러
  const handleMenuPress = (menuName: string) => {
    console.log("클릭된 메뉴:", menuName);

    if (menuName === "단기 렌트") {
      setIsScheduleModalVisible(true);
      return;
    }

    if (menuName === "월간 렌트" || menuName === "장기 대여") {
      setCurrentView("RENT_LIST");
      alert(`${menuName} 조건에 맞는 차량 리스트 화면으로 이동합니다.`);
      return;
    }

    if (menuName === "내 예약" || menuName === "마이페이지") {
      setCurrentView("MYPAGE");
      return;
    }

    if (menuName === "알림") {
      alert("최신 알림 및 공지사항 내역이 없습니다.");
      return;
    }
  };

  const handleDateChange = (start: number | null, end: number | null) => {
    setStartDate(start);
    setEndDate(end);
  };

  const handleCarSelect = (carName: string) => {
    const car = ALL_CAR_LIST.find((c) => c.name === carName);
    if (car) {
      setSelectedCar(car);
      setCurrentView("PAYMENT");
    }
  };

  // 🤖 LM Studio 로컬 LLM 통신 구현부
  const sendChatMessageToAi = async () => {
    if (!inputMessage.trim()) return;

    const userText = inputMessage.trim();
    setInputMessage("");

    const updatedMessages = [
      ...chatMessages,
      { role: "user" as const, content: userText },
    ];
    setChatMessages(updatedMessages);
    setIsAiThinking(true);

    try {
      const response = await fetch(LM_STUDIO_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "gemma-3-4b-it",
          messages: [
            {
              role: "system",
              content:
                "당신은 렌트카 서비스의 친절하고 전문적인 AI 상담원 '가온'입니다. 사용자의 질문에 한국어로 명확하고 간결하게 답변하세요.",
            },
            ...updatedMessages,
          ],
          temperature: 0.7,
          max_tokens: 512,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const resData = await response.json();
      const aiReply =
        resData.choices[0].message.content ||
        "죄송합니다. 답변을 생성하지 못했습니다.";

      setChatMessages((prev) => [
        ...prev,
        { role: "assistant", content: aiReply },
      ]);
    } catch (error) {
      console.error("AI 서버 통신 에러 로그:", error);
      setChatMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "⚠️ 현재 로컬 AI 서버와 연결할 수 없습니다. 컴퓨터의 LM Studio 네트워크 개방 여부 및 IP 주소를 다시 확인해 주세요.",
        },
      ]);
    } finally {
      setIsAiThinking(false);
    }
  };

  // =========================================================
  // ⚡ 렌더링 화면 조건 분기 (TypeScript 스펙 100% 만족 조치)
  // =========================================================

  if (currentView === "MYPAGE") {
    return (
      <MyPageScreen
        userName="홍길동"
        onLogout={() => {
          alert("로그아웃 되었습니다.");
          setCurrentView("HOME");
        }}
        onPressBack={() => setCurrentView("HOME")}
      />
    );
  }

  if (currentView === "PAYMENT" && selectedCar) {
    return (
      <PaymentScreen
        car={selectedCar}
        reviews={MOCK_REVIEWS}
        location={selectedLocation || "수원역 4번 출구 주차장"}
        startDate={startDate}
        endDate={endDate}
        onUpdateLocation={(loc) => setSelectedLocation(loc)}
        onUpdateDates={(start, end) => handleDateChange(start, end)}
        onPaymentComplete={() => {
          setSelectedCar(null);
          setCurrentView("HOME");
        }}
        // 🛠️ PaymentScreenProps 인터페이스 사양에 맞춰 onPressBack 구현 및 주입 (onCancel은 배제)
        onPressBack={() => {
          setSelectedCar(null);
          setCurrentView("HOME");
        }}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />

      {/* 헤더 메뉴 연동 */}
      <HomeHeader onPressMenu={handleMenuPress} />

      <ScrollView
        contentContainerStyle={styles.scrollBody}
        showsVerticalScrollIndicator={false}
      >
        {/* 메인 배너 프로모션 */}
        <MainBanner
          onPressBanner={() => alert("신규 회원 쿠폰팩이 발급되었습니다!")}
        />

        {/* 퀵메뉴 연동 */}
        <QuickMenu onPressMenu={handleMenuPress} />

        {/* 차량 통합 검색 위젯 섹션 */}
        <SearchSection
          selectedLocation={selectedLocation}
          onLocationChange={setSelectedLocation}
          startDate={startDate}
          endDate={endDate}
          onDateChange={handleDateChange}
          onPressLocation={() => setIsLocationModalVisible(true)}
          onPressSchedule={() => setIsScheduleModalVisible(true)}
        />

        {/* 인기 차량 추천 및 이동 섹션 */}
        <RecommendSection
          onPressCar={handleCarSelect}
          onPressMore={() => alert("차량 목록 스크린으로 이동합니다.")}
        />
      </ScrollView>

      {/* 🚀 인공지능 챗봇 플로팅 액션 버튼 (FAB) */}
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => setIsAiModalVisible(true)}
        style={styles.aiFloatingBtn}
      >
        <MaterialCommunityIcons name="robot" size={26} color="#FFF" />
        <Text style={styles.aiFloatingBtnText}>AI 상담</Text>
      </TouchableOpacity>

      {/* 🤖 지능형 AI 상담실 모달 팝업 창 */}
      <Modal
        visible={isAiModalVisible}
        animationType="slide"
        transparent={false}
      >
        <SafeAreaView style={styles.aiModalContainer}>
          <View style={styles.aiModalHeader}>
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
            >
              <View style={styles.aiHeaderIconCircle}>
                <MaterialCommunityIcons
                  name="robot"
                  size={20}
                  color="#4A90E2"
                />
              </View>
              <View>
                <Text style={styles.aiHeaderTitle}>AI 비서 가온</Text>
                <Text style={styles.aiHeaderStatus}>Local LLM Active</Text>
              </View>
            </View>
            <TouchableOpacity
              onPress={() => setIsAiModalVisible(false)}
              style={styles.closeBtn}
            >
              <MaterialCommunityIcons name="close" size={24} color="#495057" />
            </TouchableOpacity>
          </View>

          <ScrollView
            ref={chatScrollViewRef}
            style={styles.chatMessageArea}
            contentContainerStyle={{
              paddingVertical: 20,
              paddingHorizontal: 16,
              gap: 16,
            }}
          >
            {chatMessages.map((msg, idx) => {
              const isUser = msg.role === "user";
              return (
                <View
                  key={idx}
                  style={[
                    styles.chatRow,
                    isUser ? styles.rowUser : styles.rowAi,
                  ]}
                >
                  {!isUser && (
                    <View style={styles.chatAvatar}>
                      <MaterialCommunityIcons
                        name="robot"
                        size={16}
                        color="#FFF"
                      />
                    </View>
                  )}
                  <View
                    style={[
                      styles.chatBubbleCard,
                      isUser ? styles.bubbleUser : styles.bubbleAi,
                    ]}
                  >
                    <Text
                      style={[
                        styles.chatBubbleText,
                        isUser ? styles.textUser : styles.textAi,
                      ]}
                    >
                      {msg.content}
                    </Text>
                  </View>
                </View>
              );
            })}

            {isAiThinking && (
              <View style={[styles.chatRow, styles.rowAi]}>
                <View style={styles.chatAvatar}>
                  <MaterialCommunityIcons name="robot" size={16} color="#FFF" />
                </View>
                <View style={[styles.chatBubbleCard, styles.thinkingBubble]}>
                  <ActivityIndicator
                    size="small"
                    color="#868E96"
                    style={{ marginRight: 6 }}
                  />
                  <Text style={[styles.chatBubbleText, { color: "#868E96" }]}>
                    가온이 답변을 구상하고 있습니다...
                  </Text>
                </View>
              </View>
            )}
          </ScrollView>

          <View style={styles.aiChatInputRow}>
            <TextInput
              value={inputMessage}
              onChangeText={setInputMessage}
              placeholder="예시) 아반떼 가격이나 옵션 물어보기"
              placeholderTextColor="#adb5bd"
              style={styles.aiChatTextInput}
              onSubmitEditing={sendChatMessageToAi}
            />
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={sendChatMessageToAi}
              style={styles.sendBtn}
            >
              <MaterialCommunityIcons name="send" size={18} color="#FFF" />
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>

      {/* 📅 1. 일정 선택 모달 팝업 본체 (isScheduleModalVisible 변수 바인딩으로 경고 소멸) */}
      <Modal
        visible={isScheduleModalVisible}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeaderRow}>
              <Text style={styles.modalTitleText}>대여 및 반납 일정 선택</Text>
              <TouchableOpacity
                onPress={() => setIsScheduleModalVisible(false)}
              >
                <MaterialCommunityIcons
                  name="close"
                  size={24}
                  color="#212529"
                />
              </TouchableOpacity>
            </View>
            <ScrollView contentContainerStyle={styles.modalCenterBody}>
              <MaterialCommunityIcons
                name="calendar-range"
                size={60}
                color="#4A90E2"
              />
              <Text style={styles.modalDescText}>
                원하시는 대여 날짜와 시간을{"\n"}선택해 주세요.
              </Text>
            </ScrollView>
            <TouchableOpacity
              onPress={() => setIsScheduleModalVisible(false)}
              style={styles.modalSubmitBtn}
            >
              <Text style={styles.modalSubmitBtnText}>선택 완료</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* 📍 2. 대여 장소 선택 모달 팝업 본체 (isLocationModalVisible 변수 바인딩으로 경고 소멸) */}
      <Modal
        visible={isLocationModalVisible}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeaderRow}>
              <Text style={styles.modalTitleText}>대여 및 반납 장소 선택</Text>
              <TouchableOpacity
                onPress={() => setIsLocationModalVisible(false)}
              >
                <MaterialCommunityIcons
                  name="close"
                  size={24}
                  color="#212529"
                />
              </TouchableOpacity>
            </View>
            <ScrollView contentContainerStyle={{ gap: 12 }}>
              {[
                "수원역 4번 출구 주차장",
                "강남역 2번 출구 유니온스퀘어",
                "판교역 테크노밸리 광장",
              ].map((loc, idx) => (
                <TouchableOpacity
                  key={idx}
                  onPress={() => {
                    setSelectedLocation(loc);
                    setIsLocationModalVisible(false);
                  }}
                  style={[
                    styles.locationCardItem,
                    selectedLocation === loc && styles.locationCardSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.locationCardText,
                      selectedLocation === loc && styles.locationCardTextActive,
                    ]}
                  >
                    {loc}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF" },
  scrollBody: { paddingBottom: 40 },
  aiFloatingBtn: {
    position: "absolute",
    bottom: 25,
    right: 20,
    backgroundColor: "#4A90E2",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 30,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.27,
    shadowRadius: 4.65,
  },
  aiFloatingBtnText: { color: "#FFF", fontWeight: "700", fontSize: 14 },
  aiModalContainer: { flex: 1, backgroundColor: "#F8F9FA" },
  aiModalHeader: {
    height: 64,
    backgroundColor: "#FFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E9ECEF",
  },
  aiHeaderIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(74, 144, 226, 0.1)",
    justifyContent: "center",
    alignItems: "center",
  },
  aiHeaderTitle: { fontSize: 15, fontWeight: "700", color: "#212529" },
  aiHeaderStatus: {
    fontSize: 11,
    color: "#26A69A",
    fontWeight: "600",
    marginTop: 1,
  },
  closeBtn: { padding: 4 },
  chatMessageArea: { flex: 1 },
  chatRow: { flexDirection: "row", maxWidth: "82%" },
  rowUser: { alignSelf: "flex-end" },
  rowAi: { alignSelf: "flex-start" },
  chatAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#4A90E2",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
    marginTop: 4,
  },
  chatBubbleCard: { padding: 14, borderRadius: 18 },
  bubbleUser: { backgroundColor: "#4A90E2", borderBottomRightRadius: 2 },
  bubbleAi: {
    backgroundColor: "#FFF",
    borderBottomLeftRadius: 2,
    borderWidth: 1,
    borderColor: "#E9ECEF",
  },
  thinkingBubble: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E9ECEF",
  },
  chatBubbleText: { fontSize: 14, lineHeight: 22 },
  textUser: { color: "#FFF", fontWeight: "500" },
  textAi: { color: "#212529" },
  aiChatInputRow: {
    flexDirection: "row",
    padding: 16,
    backgroundColor: "#FFF",
    borderTopWidth: 1,
    borderTopColor: "#E9ECEF",
    alignItems: "center",
    gap: 10,
  },
  aiChatTextInput: {
    flex: 1,
    height: 48,
    backgroundColor: "#F1F3F5",
    borderRadius: 24,
    paddingHorizontal: 18,
    fontSize: 14,
    color: "#212529",
  },
  sendBtn: {
    flexDirection: "row",
    height: 48,
    paddingHorizontal: 20,
    backgroundColor: "#4A90E2",
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
  },

  // 팝업 모달 공통 스타일 레이아웃 정의
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#FFF",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    height: "55%",
  },
  modalHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  modalTitleText: { fontSize: 18, fontWeight: "700", color: "#212529" },
  modalCenterBody: { alignItems: "center", justifyContent: "center", flex: 1 },
  modalDescText: {
    marginTop: 12,
    color: "#495057",
    textAlign: "center",
    fontSize: 14,
    lineHeight: 20,
  },
  modalSubmitBtn: {
    backgroundColor: "#4A90E2",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  modalSubmitBtnText: { color: "#FFF", fontWeight: "700", fontSize: 15 },
  locationCardItem: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E9ECEF",
    backgroundColor: "#FFF",
  },
  locationCardSelected: {
    backgroundColor: "rgba(74,144,226,0.08)",
    borderColor: "#4A90E2",
  },
  locationCardText: { fontSize: 15, fontWeight: "500", color: "#212529" },
  locationCardTextActive: { fontWeight: "700", color: "#4A90E2" },
});
