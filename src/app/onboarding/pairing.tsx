import { useRouter } from "expo-router";
import { useState } from "react";

import { ArrowRight } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Pairing() {
  const code = "4F3A9GHO";
  const router = useRouter();
  const [number, setNumber] = useState("");
  const handleContinue = () => {
    console.log(number);
    // validate, then call your backend / navigate to the next screen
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
            <View style={{ flexDirection: "row", gap: 5 }}>
              {code.split("").map((char, i) => (
                <View
                  key={i}
                  style={{
                    width: 39,
                    height: 39,
                    borderWidth: 1,
                    borderRadius: 10,
                    borderColor: "#333",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{
                      color: "#FFF",
                      fontFamily: "Poppins_400Regular",
                      fontSize: 15,
                      margin: 0,
                      padding: 0,
                    }}
                  >
                    {char}
                  </Text>
                </View>
              ))}
            </View>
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
              onPress={() => router.push("/onboarding/otp")}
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
