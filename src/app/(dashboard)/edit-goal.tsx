import { useLocalSearchParams, useRouter } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import { useState } from "react";
import { Modal, Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useOnboarding } from "../../context/OnboardingContext";

export default function EditGoal() {
  const router = useRouter();
  const { target } = useLocalSearchParams<{ target?: string }>();
  const { updateData } = useOnboarding();
  const [goal, setGoal] = useState(target ?? "");
  const [confirming, setConfirming] = useState(false);

  const value = Number(goal.replace(",", "."));
  const isValid = value > 0 && value <= 5;
  const canUpdate = isValid && value !== Number(target);

  const handleConfirm = () => {
    updateData({ gpaGoal: String(value) });
    setConfirming(false);
    router.back();
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#0D0D0D",
        paddingHorizontal: 17,
        paddingVertical: 40,
        gap: 20,
      }}
    >
      <Pressable onPress={() => router.back()}>
        <ArrowLeft color="#FFF" />
      </Pressable>
      <View>
        <Text style={{ color: "#fff", fontSize: 32, fontFamily: "Poppins_600SemiBold" }}>
          Update GPA Goal
        </Text>
        <Text
          style={{
            color: "grey",
            fontSize: 15,
            fontFamily: "Poppins_400Regular",
            lineHeight: 23,
          }}
        >
          Pick a target for this semester and we&apos;ll help you get there.
        </Text>
      </View>
      <TextInput
        style={{
          fontSize: 55,
          color: "#FFF",
          borderBottomWidth: 0.7,
          borderColor: "grey",
        }}
        keyboardType="decimal-pad"
        placeholder="5.0"
        placeholderTextColor="grey"
        value={goal}
        onChangeText={setGoal}
      />
      <Pressable
        disabled={!canUpdate}
        onPress={() => setConfirming(true)}
        style={{
          backgroundColor: "#A8F312",
          borderRadius: 100,
          padding: 12,
          alignItems: "center",
          opacity: canUpdate ? 1 : 0.4,
        }}
      >
        <Text style={{ color: "#000", fontSize: 13, fontFamily: "Poppins_400Regular" }}>
          Update
        </Text>
      </Pressable>

      <Modal
        visible={confirming}
        transparent
        animationType="fade"
        onRequestClose={() => setConfirming(false)}
      >
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            padding: 30,
            backgroundColor: "rgba(0,0,0,0.7)",
          }}
        >
          <View
            style={{ backgroundColor: "#2A2A2A", borderRadius: 20, padding: 20, gap: 20 }}
          >
            <Text style={{ color: "#fff", textAlign: "center" }}>
              Are you sure you want to update your target to {value}?
            </Text>
            <View style={{ flexDirection: "row", justifyContent: "space-around" }}>
              <Pressable onPress={() => setConfirming(false)}>
                <Text style={{ color: "grey" }}>Cancel</Text>
              </Pressable>
              <Pressable onPress={handleConfirm}>
                <Text style={{ color: "#A8F312" }}>Yes, update</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
