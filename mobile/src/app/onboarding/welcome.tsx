import { useRouter } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import pencils from "../../../assets/images/pencils.png";
import CueLogo from "../../components/CueLogo/CueLogo";

export default function Welcome() {
  const router = useRouter();
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#0D0D0D",
        paddingVertical: 60,
        paddingHorizontal: 20,
      }}
    >
      <View style={{ gap: 60 }}>
        <View>
          <CueLogo width={60} />
        </View>
        <View>
          <View>
            <Image source={pencils} />
          </View>
        </View>
        <View style={{ gap: 10 }}>
          <View>
            <Text
              style={{ color: "white", fontFamily: "Poppins_500Medium", fontSize: 16 }}
            >
              Get your campus life on schedule
            </Text>
          </View>
          <View>
            <Text
              style={{
                color: "white",
                fontFamily: "InstrumentSans_500Medium",
                fontSize: 32,
                letterSpacing: -1,
              }}
            >
              Smart reminders for every class and deadline
            </Text>
          </View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 10,
            }}
          >
            <Pressable
              onPress={() => router.push("/onboarding/register")}
              style={{ width: "65%", borderRadius: 100, backgroundColor: "#D9D9D9" }}
            >
              <Text
                style={{
                  color: "#000",
                  fontFamily: "InstrumentSans_500Medium",
                  fontSize: 16,
                  paddingVertical: 15,
                  textAlign: "center",
                }}
              >
                Sign Up
              </Text>
            </Pressable>
            <Pressable
              style={{
                width: "32%",
                borderRadius: 100,
                backgroundColor: "#2D2D2D",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  color: "white",
                  fontFamily: "InstrumentSans_500Medium",
                  fontSize: 16,
                }}
              >
                Login
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
