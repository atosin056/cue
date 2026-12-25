import { useState } from "react";

import { ArrowRight } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import Inputfield from "../../components/Inputfield";
import { useOnboarding } from "../../context/OnboardingContext";

import { useRouter } from "expo-router";

export default function Monitor() {
  const router = useRouter();
  const { data, updateData } = useOnboarding();
  const [group, setGroup] = useState(data.monitoringGroup);

  const handleFinish = () => {
    const completedData = { ...data, monitoringGroup: group };
    updateData({ monitoringGroup: group });
    console.log("Completed onboarding data:", completedData);

    //redirect to Dashboard
    router.push("/(dashboard)/home");
  };

  const courseSummary = data.courses
    .filter((course) => course.selected)
    .map((course) => course.code)
    .join(", ");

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
            onChangeText={(value) => {
              setGroup(value);
              updateData({ monitoringGroup: value });
            }}
            placeholder="--Select Group--"
            options={[
              { label: "Whatsapp Group 1", value: "group1" },
              { label: "Whatsapp Group 2", value: "group2" },
              { label: "Whatsapp Group 3", value: "group3" },
              { label: "Whatsapp Group 4", value: "group4" },
            ]}
          />
        </View>
        {/* <View style={{ marginTop: 15, gap: 4 }}>
          <Text style={{ color: "#777", fontSize: 12 }}>Onboarding data</Text>
          <Text style={{ color: "#FFF", fontSize: 12 }}>
            {data.firstname} {data.lastname} · Level {data.level}
          </Text>
          {data.email ? (
            <Text style={{ color: "#FFF", fontSize: 12 }}>Email: {data.email}</Text>
          ) : null}
          {courseSummary ? (
            <Text style={{ color: "#FFF", fontSize: 12 }}>Courses: {courseSummary}</Text>
          ) : null}
          <Text style={{ color: "#FFF", fontSize: 12 }}>
            WhatsApp: {data.whatsappNumber} · GPA goal: {data.gpaGoal}
          </Text>
        </View> */}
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
            onPress={handleFinish}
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
