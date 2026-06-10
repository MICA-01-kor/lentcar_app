// app/src/components/auth/AuthScreen.tsx
import { Colors } from "@/constants/theme";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

interface AuthScreenProps {
  onLoginSuccess: (userName: string) => void;
  onPressBack: () => void;
}

export function AuthScreen({ onLoginSuccess, onPressBack }: AuthScreenProps) {
  const [isLoginMode, setIsLoginMode] = useState(true); // true: 로그인, false: 회원가입

  // 입력 필드 상태 관리
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const themePrimary = (Colors as any).primary || "#4A90E2";
  //   const themeSurface = (Colors as any).surface || "#FFFFFF";
  const themeTextMain = (Colors as any).textMain || "#212529";
  const themeTextMuted = (Colors as any).textMuted || "#868E96";

  const handleSubmit = () => {
    if (!email || !password) {
      alert("이메일과 비밀번호를 입력해 주세요.");
      return;
    }
    if (!isLoginMode && !name) {
      alert("이름을 입력해 주세요.");
      return;
    }

    if (isLoginMode) {
      // 로그인 시뮬레이션 성공
      onLoginSuccess("변호영"); // 기본 정해진 유저 네임 전달
    } else {
      // 회원가입 시뮬레이션 성공 후 로그인 모드로 전환
      alert("회원가입이 완료되었습니다! 가입하신 정보로 로그인 해주세요.");
      setIsLoginMode(true);
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      {/* 뒤로가기 헤더 */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onPressBack}>
          <MaterialCommunityIcons
            name="close"
            size={26}
            color={themeTextMain}
          />
        </TouchableOpacity>
      </View>

      {/* 타이틀 구역 */}
      <View style={styles.titleSection}>
        <MaterialCommunityIcons
          name="car-connected"
          size={48}
          color={themePrimary}
        />
        <Text style={[styles.mainTitle, { color: themeTextMain }]}>
          {isLoginMode
            ? "반갑습니다!\n커넥트 카렌트입니다"
            : "환영합니다!\n첫 걸음을 시작하세요"}
        </Text>
      </View>

      {/* 탭 스위처 */}
      <View style={styles.tabRow}>
        <TouchableOpacity
          style={[
            styles.tab,
            isLoginMode && {
              borderBottomColor: themePrimary,
              borderBottomWidth: 2,
            },
          ]}
          onPress={() => setIsLoginMode(true)}
        >
          <Text
            style={[
              styles.tabText,
              {
                color: isLoginMode ? themePrimary : themeTextMuted,
                fontWeight: isLoginMode ? "700" : "500",
              },
            ]}
          >
            로그인
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tab,
            !isLoginMode && {
              borderBottomColor: themePrimary,
              borderBottomWidth: 2,
            },
          ]}
          onPress={() => setIsLoginMode(false)}
        >
          <Text
            style={[
              styles.tabText,
              {
                color: !isLoginMode ? themePrimary : themeTextMuted,
                fontWeight: !isLoginMode ? "700" : "500",
              },
            ]}
          >
            회원가입
          </Text>
        </TouchableOpacity>
      </View>

      {/* 입력 폼 구역 */}
      <View style={styles.form}>
        {!isLoginMode && (
          <View style={styles.inputContainer}>
            <Text style={[styles.inputLabel, { color: themeTextMain }]}>
              이름
            </Text>
            <TextInput
              style={[styles.input, { backgroundColor: "#F1F3F5" }]}
              placeholder="이름을 입력하세요"
              value={name}
              onChangeText={setName}
            />
          </View>
        )}

        <View style={styles.inputContainer}>
          <Text style={[styles.inputLabel, { color: themeTextMain }]}>
            이메일 주소
          </Text>
          <TextInput
            style={[styles.input, { backgroundColor: "#F1F3F5" }]}
            placeholder="example@connect.com"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={[styles.inputLabel, { color: themeTextMain }]}>
            비밀번호
          </Text>
          <TextInput
            style={[styles.input, { backgroundColor: "#F1F3F5" }]}
            placeholder="비밀번호를 입력하세요"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        {/* 메인 액션 버튼 */}
        <TouchableOpacity
          style={[styles.submitBtn, { backgroundColor: themePrimary }]}
          onPress={handleSubmit}
        >
          <Text style={styles.submitBtnText}>
            {isLoginMode ? "로그인하기" : "가입 완료하기"}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: "#FFF", padding: 24 },
  header: { height: 48, justifyContent: "center", marginTop: 20 },
  titleSection: { marginTop: 20, marginBottom: 40, gap: 12 },
  mainTitle: { fontSize: 24, fontWeight: "800", lineHeight: 32 },
  tabRow: { flexDirection: "row", marginBottom: 30 },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: "#E9ECEF",
  },
  tabText: { fontSize: 15 },
  form: { gap: 20 },
  inputContainer: { gap: 8 },
  inputLabel: { fontSize: 13, fontWeight: "700" },
  input: { height: 50, borderRadius: 12, paddingHorizontal: 16, fontSize: 14 },
  submitBtn: {
    height: 52,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 15,
  },
  submitBtnText: { color: "#FFF", fontSize: 15, fontWeight: "700" },
});
