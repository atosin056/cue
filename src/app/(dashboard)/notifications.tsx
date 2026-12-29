import type { Notification } from "@/components/NotificationList";
import NotificationList from "@/components/NotificationList";
import { ArrowLeft } from "lucide-react-native";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Notifications() {
  const data: Notification[] = [
    {
      id: "1",
      category: "LESSON REMINDER",
      title: "Get to DLI A, MTH 101 starts in 30mins",
      body: "Your next lesson is ready when you are.",
      time: "8m ago",
      day: "today",
      unread: true,
    },
    {
      id: "2",
      category: "LESSON REMINDER",
      title: "Get to DLI B, COS 101 starts in 5mins",
      body: "Fresh lessons in your course.\nPick up something new today.",
      time: "1h ago",
      day: "today",
      unread: true,
    },
    {
      id: "3",
      category: "YOUR PROGRESS",
      title: "Look at you, showing up.",
      body: "Three days of learning in a row.\nKeep your momentum going.",
      time: "3h ago",
      day: "today",
      unread: true,
    },
    {
      id: "4",
      title: "Your learning starts here",
      body: "A world of knowledge. Made for you.",
      time: "1d",
      day: "yesterday",
      unread: false,
    },
  ];
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView style={{ paddingHorizontal: 17, paddingVertical: 40 }}>
        <View style={{ gap: 20 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View>
              <ArrowLeft size={24} color="#FFF" />
            </View>
            <View>
              <Text
                style={{ color: "#FFF", fontFamily: "Poppins_400Regular", fontSize: 11 }}
              >
                Mark All Read
              </Text>
            </View>
          </View>
          <View>
            <View>
              <Text
                style={{
                  fontFamily: "Poppins_600SemiBold",
                  fontSize: 29,
                  color: "white",
                }}
              >
                Notifications
              </Text>
            </View>
            <View>
              <Text
                style={{
                  color: "#808080",
                  lineHeight: 24,
                  fontFamily: "Poppins_400Regular",
                }}
              >
                Limitless learning, powered by innovation and designed for your country.
              </Text>
            </View>
          </View>
          <View>
            <NotificationList notifications={data} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
