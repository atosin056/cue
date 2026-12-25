import { useRouter } from "expo-router";
import { useState } from "react";

import { ArrowRight } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Inputfield from "../../components/Inputfield";
import { useOnboarding } from "../../context/OnboardingContext";

export default function Whatsapp() {
  const router = useRouter();
  const { data, updateData } = useOnboarding();
  const [number, setNumber] = useState(data.whatsappNumber);
  const handleContinue = () => {
    updateData({ whatsappNumber: number });
    router.push("/onboarding/pairing");
  };
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#000",
        paddingVertical: 80,
        paddingHorizontal: 20,
      }}
    >
      <View>
        <View style={{ gap: 20 }}>
          <View style={{ gap: 6 }}>
            <Text
              style={{ fontFamily: "Poppins_600SemiBold", color: "#FFF", fontSize: 25 }}
            >
              Final Step
            </Text>
            <Text
              style={{
                color: "grey",
                fontFamily: "Poppins_400Regular",
                fontSize: 15,
                lineHeight: 25,
              }}
            >
              Limitless learning, powered by innovation and designed for your country.
            </Text>
          </View>
          <View>
            <Text
              style={{
                color: "#FFF",
                fontFamily: "Poppins_400Regular",
                fontSize: 15,
                marginVertical: 10,
              }}
            >
              Enter your whatsapp number
            </Text>
            <Inputfield
              value={number}
              onChangeText={setNumber}
              placeholder="+234 70******83"
              placeholderTextColor="grey"
              keyboardType="phone-pad"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="tel"
              returnKeyType="done"
              onSubmitEditing={handleContinue}
            />
          </View>
          <View>
            <Pressable
              style={{
                flexDirection: "row",
                backgroundColor: "#A8F312",
                borderRadius: 100,
                justifyContent: "center",
                alignItems: "center",
                height: 40,
                gap: 3,
              }}
              onPress={handleContinue}
            >
              <Text
                style={{ fontSize: 12, color: "#000", fontFamily: "Poppins_400Regular" }}
              >
                Next
              </Text>
              <ArrowRight size={16} color="#000" />
            </Pressable>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
