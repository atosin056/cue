import GoogleButton from "@/components/Googlebutton";
import Inputfield from "@/components/Inputfield";
import OrDivider from "@/components/OrDivider";
import { useRouter } from "expo-router";
import { ArrowLeft, ArrowRight } from "lucide-react-native";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  const handleContinue = () => {
    router.push("(auth)/otp");
  };
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#0D0D0D",
        paddingVertical: 60,
        paddingHorizontal: 17,
      }}
    >
      <View>
        <View style={{ gap: 20 }}>
          <Pressable onPress={() => router.back()}>
            <ArrowLeft color="#fff" />
          </Pressable>
          <View>
            <Text
              style={{ color: "#fff", fontSize: 32, fontFamily: "Poppins_600SemiBold" }}
            >
              Login
            </Text>
            <Text
              style={{
                color: "grey",
                fontSize: 15,
                fontFamily: "Poppins_400Regular",
                lineHeight: 23,
              }}
            >
              Enter your email address. We will send you a confirmation code there
            </Text>
          </View>
          <View>
            <Inputfield
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email address"
              placeholderTextColor="grey"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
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
          <View>
            <OrDivider />
          </View>
          <View>
            <GoogleButton onPress={() => console.log("Google login pressed")} />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
