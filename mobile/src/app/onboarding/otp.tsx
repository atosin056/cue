import { useRouter } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import OtpInputs from "../../components/otpInputs";
import VerifiedBadge from "../../components/VerifiedBadge";
import { useOnboarding } from "../../context/OnboardingContext";

export default function OtpScreen() {
  const router = useRouter();
  const { updateData } = useOnboarding();

  const [verified, setVerified] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const verifyOtp = (code: string) => {
    updateData({ otpCode: code });
    // Implement your OTP verification logic here
    console.log("Entered OTP code:", code);
    setVerified(true);
    setModalVisible(true);

    // OTP verification Logic
    setTimeout(() => {
      setModalVisible(false);
      router.replace("/onboarding/createprofile");
    }, 2000);
  };

  return (
    <>
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalCard}>
            <VerifiedBadge size={40} />
            <Text style={styles.modalTitle}>Verified Successfully!</Text>
          </View>
        </View>
      </Modal>
      <View style={styles.mainText}>
        <Pressable onPress={() => router.back()}>
          <ArrowLeft color="#fff" style={styles.ArrowLeft} />
        </Pressable>
        <View style={styles.secondText}>
          <Text style={styles.TopText}>Verify the Email</Text>
          <Text style={styles.BottomText}>
            Please enter the 4 digit code we sent to your email
          </Text>
        </View>
        <View style={{ marginTop: 25 }}>
          <OtpInputs length={4} onComplete={(code) => verifyOtp(code)} />
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  mainText: {
    backgroundColor: "#000",
    flex: 1,
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  secondText: {
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
  },
  TopText: {
    color: "#fff",
    fontSize: 25,
    fontFamily: "Poppins_600SemiBold",
    marginTop: 30,
  },
  BottomText: {
    color: "grey",
    fontSize: 14,
    fontFamily: "Poppins_400Regular",
    maxWidth: 300,
    textAlign: "center",
  },
  ArrowLeft: {
    marginTop: 25,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalCard: {
    backgroundColor: "#111",
    borderRadius: 20,
    paddingVertical: 30,
    paddingHorizontal: 30,
    alignItems: "center",
    gap: 16,
    maxWidth: 400,
  },
  modalTitle: {
    color: "#fff",
    fontSize: 12,
    fontFamily: "Poppins_400Regular",
  },
  modalText: {
    color: "grey",
    fontSize: 14,
    fontFamily: "Poppins_400Regular",
  },
  modalButton: {
    backgroundColor: "#fff",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 10,
    marginTop: 10,
  },
  modalButtonText: {
    color: "#000",
    fontFamily: "Poppins_600SemiBold",
  },
});
