import { useRouter } from "expo-router";
import { ArrowRight } from "lucide-react-native";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Inputfield from "../../components/Inputfield";
import { useOnboarding } from "../../context/OnboardingContext";

export default function CreateProfile() {
  const router = useRouter();
  const { data, updateData } = useOnboarding();

  const [firstname, setFirstName] = useState(data.firstname);
  const [lastname, setLastName] = useState(data.lastname);
  const [level, setLevel] = useState(data.level);

  const canContinue = firstname.trim() && lastname.trim() && level;

  const handleContinue = () => {
    if (!canContinue) return;
    updateData({ firstname: firstname.trim(), lastname: lastname.trim(), level });
    router.push("/onboarding/uploadDocs");
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#0D0D0D" }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "space-between",
            paddingTop: 100,
            paddingBottom: 24,
            paddingHorizontal: 20,
            gap: 24,
          }}
        >
          {/* TOP: title + inputs */}
          <View style={{ gap: 8 }}>
            <Text
              style={{ color: "#fff", fontSize: 25, fontFamily: "Poppins_600SemiBold" }}
            >
              Create your account
            </Text>
            <Text
              style={{
                color: "grey",
                fontSize: 14,
                lineHeight: 28,
                fontFamily: "Poppins_400Regular",
              }}
            >
              Limitless learning, powered by innovation and designed for you.
            </Text>

            <View style={{ gap: 10, marginTop: 18 }}>
              <Inputfield
                value={firstname}
                onChangeText={setFirstName}
                placeholder="firstname"
                autoCapitalize="words"
                autoCorrect={false}
                returnKeyType="next"
              />
              <Inputfield
                value={lastname}
                onChangeText={setLastName}
                placeholder="lastname"
                autoCapitalize="words"
                autoCorrect={false}
                returnKeyType="done"
              />
              <Inputfield
                value={level}
                onChangeText={setLevel}
                placeholder="level"
                options={[
                  { label: "100 Level", value: "100" },
                  { label: "200 Level", value: "200" },
                  { label: "300 Level", value: "300" },
                  { label: "400 Level", value: "400" },
                ]}
              />
            </View>
          </View>

          {/* BOTTOM: terms + button */}
          <View style={{ gap: 20 }}>
            <Text
              style={{
                color: "grey",
                fontSize: 12,
                lineHeight: 23,
                textAlign: "center",
                fontFamily: "Poppins_400Regular",
              }}
            >
              By pressing Sign up securely, you agree to our{" "}
              <Text style={{ fontFamily: "Poppins_600SemiBold" }}>
                Terms & conditions
              </Text>{" "}
              and{" "}
              <Text style={{ fontFamily: "Poppins_600SemiBold" }}>Privacy Policy.</Text>{" "}
              Digital-only support available 24/7 via the in-app chat. Your data will be
              securely encrypted with TLS.
            </Text>

            <Pressable
              onPress={handleContinue}
              disabled={!canContinue}
              style={({ pressed }) => ({
                backgroundColor: "#A8F312",
                height: 45,
                borderRadius: 999,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                opacity: !canContinue ? 0.4 : pressed ? 0.85 : 1,
              })}
            >
              <Text
                style={{ color: "#000", fontSize: 14, fontFamily: "Poppins_400Regular" }}
              >
                Next
              </Text>
              <ArrowRight color="#000" size={18} />
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
