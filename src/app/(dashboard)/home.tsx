import ClassesChart from "@/components/ClassesChart";
import CourseProgressBar from "@/components/CourseProgressBar";
import FilterBar from "@/components/FilterBar";
import GpaRing from "@/components/GpaRing";
import { sampleTimetable } from "@/components/sampleTimetable";
import TargetStatus from "@/components/TargetStatus";
import { useOnboarding } from "@/context/OnboardingContext";
import { useRouter } from "expo-router";
import { Bell, Search } from "lucide-react-native";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  const { data } = useOnboarding();
  const target = data.gpaGoal ? Number(data.gpaGoal) : 4.8;
  const router = useRouter();
  const [filters, setFilters] = useState([
    { id: "this-week", label: "This Week", removable: false }, // no X
    { id: "last-week", label: "Last Week" }, // has X
    { id: "last-month", label: "Last Month" }, // has X
  ]);

  const [selected, setSelected] = useState<string>();
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 17, paddingVertical: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <View>
            <View style={{ flexDirection: "row", gap: 8 }}>
              <View
                style={{
                  width: 45,
                  height: 45,
                  backgroundColor: "#D9D9D9",
                  borderRadius: 100,
                }}
              ></View>
              <View>
                <Text
                  style={{
                    color: "white",
                    fontSize: 15,
                    fontFamily: "Poppins_400Regular",
                  }}
                >
                  Oluwatosin Akinfenwa
                </Text>
                <Text
                  style={{
                    color: "grey",
                    fontSize: 13,
                    fontFamily: "Poppins_400Regular",
                  }}
                >
                  Good Morning
                </Text>
              </View>
            </View>
          </View>
          <Pressable
            style={{
              backgroundColor: "#3D3D3D",
              justifyContent: "center",
              paddingHorizontal: 10,
              height: 40,
              borderRadius: 200,
            }}
            onPress={() => router.push("/notifications")}
          >
            <Bell size={20} color="#fff" />
          </Pressable>
        </View>
        <View
          style={{ marginTop: 30, flexDirection: "row", justifyContent: "space-between" }}
        >
          <View>
            <Text
              style={{
                fontFamily: "InstrumentSans_400Regular",
                color: "#fff",
                fontSize: 29,
                lineHeight: 45,
              }}
            >
              Your Classes
            </Text>
          </View>
          <View
            style={{
              backgroundColor: "#3D3D3D",
              borderRadius: 200,
              width: 40,
              height: 40,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Search size={20} color="#FFF" />
          </View>
        </View>
        <View>
          <FilterBar
            filters={filters}
            onRemove={(id) => setFilters((f) => f.filter((x) => x.id !== id))}
          />
        </View>
        <View style={{ marginTop: 20 }}>
          <ClassesChart
            sessions={sampleTimetable.sessions}
            onExpand={() => router.push("/(dashboard)/calendar")}
          />
        </View>
        <View style={{ marginTop: 20 }}>
          <View style={{ flexDirection: "row" }}>
            <GpaRing gpa={4.75} previousGpa={4.85} level={100} semester={2} />

            <TargetStatus
              gpa={4.75}
              target={target}
              style={{ marginTop: 10, paddingLeft: 20 }}
            />
          </View>
        </View>
        <CourseProgressBar style={{ marginTop: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}
