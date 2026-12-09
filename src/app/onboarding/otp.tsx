import { useRouter } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import OtpInputs from "../../components/otpInputs";

export default function OtpScreen() {
  const router = useRouter();

  const verifyOtp = (code: string) => {
    // Implement your OTP verification logic here
    console.log("Entered OTP code:", code);
  };

  return (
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
});
