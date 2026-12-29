import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Notifications() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView style={{ paddingHorizontal: 17, paddingVertical: 40 }}></ScrollView>
    </SafeAreaView>
  );
}
