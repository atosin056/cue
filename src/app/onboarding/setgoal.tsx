import { useRouter } from "expo-router";
import { ArrowLeft, ArrowRight } from "lucide-react-native";
import { Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function SetGoal() {
  const router = useRouter();
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#0D0D0D",
        paddingVertical: 60,
        paddingHorizontal: 17,
      }}
    >
      <View style={{ gap: 20 }}>
        <View>
          <Pressable onPress={() => router.back()}>
            <ArrowLeft color="#FFF" />
          </Pressable>
        </View>
        <View>
          <View>
            <Text
              style={{ color: "#fff", fontFamily: "Poppins_600SemiBold", fontSize: 32 }}
            >
              Set GPA Goal
            </Text>
          </View>
          <View>
            <Text
              style={{ color: "grey", fontFamily: "Poppins_400Regular", lineHeight: 23 }}
            >
              Pick a target for this semester and we'll help you get there.
            </Text>
          </View>
          <View
            style={{
              borderBottomColor: "grey",
              borderBottomWidth: 0.7,
              paddingVertical: 8,
            }}
          >
            <TextInput
              style={{ fontSize: 55, color: "#FFF" }}
              placeholderTextColor="grey"
              keyboardType="numeric"
              placeholder="5.0"
            />
          </View>
          <View style={{ marginTop: 20 }}>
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
              onPress={() => router.push("/onboarding/monitor")}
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
