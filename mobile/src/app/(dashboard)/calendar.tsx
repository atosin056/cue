import ClassCalendar from "@/components/ClassCalendar";
import CourseProgressBar from "@/components/CourseProgressBar";
import { toCalendarDays } from "@/components/timetable";
import { useRouter } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { sampleElectives, sampleTimetable } from "../../components/sampleTimetable";

export default function Calendar() {
  const router = useRouter();

  const days = toCalendarDays(
    sampleTimetable.sessions,
    "2026-11-02",
    "2027-02-26",
    sampleElectives,
  );
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 17, paddingVertical: 50 }}
        showsVerticalScrollIndicator={false}
      >
        <View>
          <View
            style={{
              justifyContent: "space-between",
              flexDirection: "row",
              width: "100%",
            }}
          >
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
            <Pressable
              style={{
                backgroundColor: "#3D3D3D",
                justifyContent: "center",
                paddingHorizontal: 10,
                height: 40,
                borderRadius: 200,
              }}
              onPress={() => router.back()}
            >
              <ChevronLeft size={20} color="#fff" />
            </Pressable>
          </View>
          <View style={{ marginTop: 20 }}>
            <View>
              <Text
                style={{
                  fontSize: 30,
                  fontFamily: "InstrumentSans_400Regular",
                  letterSpacing: -0.25,
                  color: "white",
                  lineHeight: 40,
                }}
              >
                Keep track of your classes!
              </Text>
            </View>
            <View style={{ marginTop: 20 }}>
              <ClassCalendar days={days} initialMonth={new Date(2026, 10)} />
            </View>
          </View>
          <CourseProgressBar style={{ marginTop: 20 }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
