import { useRouter } from "expo-router";
import { useState } from "react";

import { ArrowRight } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import Inputfield from "../../components/Inputfield";

export default function Monitor() {
  const router = useRouter();
  const [group, setGroup] = useState("");
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#000",
        paddingVertical: 80,
        paddingHorizontal: 20,
      }}
    >
      <View style={{ gap: 8 }}>
        <Text style={{ fontFamily: "Poppins_600SemiBold", color: "#FFF", fontSize: 25 }}>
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
      <View style={{ gap: 5, marginTop: 35 }}>
        <Text style={{ color: "#FFF", fontFamily: "Poppins_400Regular", fontSize: 14 }}>
          Pick what group we should monitor
        </Text>
        <View>
          <Inputfield
            value={group}
            onChangeText={setGroup}
            placeholder="--Select Group--"
            options={[
              { label: "Whatsapp Group 1", value: "group1" },
              { label: "Whatsapp Group 2", value: "group2" },
              { label: "Whatsapp Group 3", value: "group3" },
              { label: "Whatsapp Group 4", value: "group4" },
            ]}
          />
        </View>
        <View style={{ marginTop: 30 }}>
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
            onPress={() => router.push("/onboarding/setgoal")}
          >
            <Text
              style={{ fontSize: 12, color: "#000", fontFamily: "Poppins_400Regular" }}
            >
              Finish
            </Text>
            <ArrowRight size={16} color="#000" />
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
