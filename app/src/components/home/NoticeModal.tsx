// app/src/components/home/NoticeModal.tsx
import { Colors } from "@/constants/theme";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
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

// 📋 공지사항 데이터 타입 정의
export interface NoticeItem {
  id: string;
  title: string;
  content: string;
  date: string;
  isImportant: boolean;
}

interface NoticeModalProps {
  isVisible: boolean;
  onClose: () => void;
  notices: NoticeItem[];
}

export function NoticeModal({ isVisible, onClose, notices }: NoticeModalProps) {
  const themeSurface = (Colors as any).surface || "#FFFFFF";
  const themeBackground = (Colors as any).background || "#F8F9FA";
  const themeTextMain = (Colors as any).textMain || "#212529";
  const themeTextMuted = (Colors as any).textMuted || "#868E96";
  const themePrimary = (Colors as any).primary || "#4A90E2";

  return (
    <Modal visible={isVisible} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { backgroundColor: themeSurface }]}>
          {/* 헤더 */}
          <View style={styles.modalHeader}>
            <View style={styles.headerTitleRow}>
              <MaterialCommunityIcons
                name="bullhorn-outline"
                size={22}
                color={themePrimary}
              />
              <Text style={[styles.modalTitle, { color: themeTextMain }]}>
                공지사항
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <MaterialCommunityIcons
                name="close"
                size={24}
                color={themeTextMain}
              />
            </TouchableOpacity>
          </View>

          {/* 공지사항 스크롤 리스트 */}
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {notices.map((notice) => (
              <View
                key={notice.id}
                style={[
                  styles.noticeCard,
                  { backgroundColor: themeBackground },
                ]}
              >
                <View style={styles.noticeCardHeader}>
                  {notice.isImportant && (
                    <Text
                      style={[
                        styles.importantBadge,
                        { backgroundColor: "#FF3B30" },
                      ]}
                    >
                      중요
                    </Text>
                  )}
                  <Text style={[styles.noticeDate, { color: themeTextMuted }]}>
                    {notice.date}
                  </Text>
                </View>
                <Text style={[styles.noticeTitle, { color: themeTextMain }]}>
                  {notice.title}
                </Text>
                <Text style={[styles.noticeContent, { color: "#495057" }]}>
                  {notice.content}
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  modalContent: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    height: SCREEN_HEIGHT * 0.75,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F3F5",
    paddingBottom: 12,
  },
  headerTitleRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  modalTitle: { fontSize: 16, fontWeight: "700" },
  closeButton: { padding: 4 },
  scrollContent: { paddingBottom: 20 },
  noticeCard: {
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E9ECEF",
  },
  noticeCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  importantBadge: {
    color: "#FFF",
    fontSize: 10,
    fontWeight: "700",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    overflow: "hidden",
  },
  noticeDate: { fontSize: 11 },
  noticeTitle: { fontSize: 14, fontWeight: "700", marginBottom: 6 },
  noticeContent: { fontSize: 13, lineHeight: 18 },
});
