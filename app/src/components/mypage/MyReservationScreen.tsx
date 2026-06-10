// app/src/components/mypage/MyReservationScreen.tsx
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
import { useReservation } from "../../context/ReservationContext";

interface MyReservationScreenProps {
  onPressBack: () => void;
}

export function MyReservationScreen({ onPressBack }: MyReservationScreenProps) {
  const { currentReservation, clearReservation } = useReservation();

  const themePrimary = (Colors as any).primary || "#4A90E2";
  const themeSurface = (Colors as any).surface || "#FFFFFF";
  const themeBackground = (Colors as any).background || "#F8F9FA";
  const themeTextMain = (Colors as any).textMain || "#212529";
  const themeTextMuted = (Colors as any).textMuted || "#868E96";

  return (
    <View style={[styles.container, { backgroundColor: themeBackground }]}>
      {/* 헤더 */}
      <View style={[styles.header, { backgroundColor: themeSurface }]}>
        <TouchableOpacity onPress={onPressBack} style={styles.backButton}>
          <MaterialCommunityIcons
            name="arrow-left"
            size={26}
            color={themeTextMain}
          />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: themeTextMain }]}>
          내 예약 확인
        </Text>
        <View style={{ width: 26 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {currentReservation ? (
          /* 🎫 실시간 예약 완료 바우처 영수증 */
          <View style={[styles.voucherCard, { backgroundColor: themeSurface }]}>
            <View
              style={[
                styles.voucherTop,
                { borderBottomColor: themeBackground },
              ]}
            >
              <MaterialCommunityIcons
                name="ticket-confirmation"
                size={40}
                color={themePrimary}
              />
              <Text style={[styles.statusText, { color: themePrimary }]}>
                이용 대기중
              </Text>
              <Text style={[styles.carName, { color: themeTextMain }]}>
                {currentReservation.carName}
              </Text>
            </View>

            <View style={styles.voucherBody}>
              <View style={styles.infoGroup}>
                <Text style={styles.infoLabel}>대여/반납 장소</Text>
                <Text style={[styles.infoValue, { color: themeTextMain }]}>
                  {currentReservation.location}
                </Text>
              </View>

              <View style={[styles.infoGroup, { marginTop: 16 }]}>
                <Text style={styles.infoLabel}>이용 일정</Text>
                <Text style={[styles.infoValue, { color: themeTextMain }]}>
                  {currentReservation.period}
                </Text>
              </View>

              <View style={[styles.infoGroup, { marginTop: 16 }]}>
                <Text style={styles.infoLabel}>결제 금액</Text>
                <Text
                  style={[
                    styles.infoValue,
                    { color: themePrimary, fontSize: 18, fontWeight: "800" },
                  ]}
                >
                  {currentReservation.totalPrice.toLocaleString()}원
                </Text>
              </View>
            </View>

            <View
              style={[
                styles.voucherFooter,
                { backgroundColor: themeBackground },
              ]}
            >
              <Text style={[styles.dateText, { color: themeTextMuted }]}>
                결제 일시: {currentReservation.reservedAt}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => {
                clearReservation();
                alert("예약이 취소되었습니다.");
                onPressBack();
              }}
            >
              <Text style={{ color: "#FF3B30", fontWeight: "600" }}>
                예약 취소하기
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          /* 📭 예약 내역이 없을 때의 화면 */
          <View style={styles.emptyState}>
            <MaterialCommunityIcons
              name="car-off"
              size={60}
              color={themeTextMuted}
            />
            <Text style={[styles.emptyText, { color: themeTextMuted }]}>
              현재 예약된 차량이 없습니다.
            </Text>
          </View>
        )}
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
  scrollContent: { padding: 20, flexGrow: 1, justifyContent: "center" },
  voucherCard: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E9ECEF",
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
  },
  voucherTop: {
    alignItems: "center",
    padding: 24,
    borderBottomWidth: 2,
    borderStyle: "dashed",
  },
  statusText: {
    fontSize: 13,
    fontWeight: "700",
    marginTop: 8,
    textTransform: "uppercase",
  },
  carName: { fontSize: 22, fontWeight: "800", marginTop: 6 },
  voucherBody: { padding: 24 },
  infoGroup: { gap: 4 },
  infoLabel: { fontSize: 12, color: "#868E96", fontWeight: "500" },
  infoValue: { fontSize: 15, fontWeight: "600" },
  voucherFooter: { padding: 14, alignItems: "center" },
  dateText: { fontSize: 11 },
  cancelButton: {
    paddingVertical: 16,
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#F1F3F5",
  },
  emptyState: { alignItems: "center", gap: 12 },
  emptyText: { fontSize: 15, fontWeight: "500" },
});
