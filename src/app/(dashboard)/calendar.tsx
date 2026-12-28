import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function Calendar() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 17, paddingVertical: 50 }}
        showsVerticalScrollIndicator={false}
      >
        <View>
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
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
