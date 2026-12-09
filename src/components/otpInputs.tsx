import { useRef, useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";

type Props = {
  length?: number;
  onComplete?: (code: string) => void;
};

function OtpInputs({ length = 4, onComplete }: Props) {
  const [otp, setOtp] = useState<string[]>(Array(length).fill(""));
  const inputs = useRef<Array<TextInput | null>>([]);

  function handleChange(text: string, index: number) {
    if (!/^\d?$/.test(text)) return;

    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text) {
      if (index < length - 1) {
        inputs.current[index + 1]?.focus();
      } else {
        inputs.current[index]?.blur();
      }
    }

    if (newOtp.every((d) => d !== "")) {
      onComplete?.(newOtp.join(""));
    }
  }

  function handleKeyPress(key: string, index: number) {
    if (key === "Backspace" && !otp[index] && index > 0) {
      const newOtp = [...otp];
      newOtp[index - 1] = "";
      setOtp(newOtp);
      inputs.current[index - 1]?.focus();
    }
  }

  return (
    <View style={styles.otpContainer}>
      {otp.map((digit, index) => (
        <TextInput
          key={index}
          ref={(ref) => {
            inputs.current[index] = ref;
          }}
          autoFocus={index === 0}
          value={digit}
          onChangeText={(text) => handleChange(text, index)}
          onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
          keyboardType="number-pad"
          maxLength={1}
          textContentType="oneTimeCode"
          autoComplete="sms-otp"
          style={styles.otpInput}
        />
      ))}
    </View>
  );
}

export default OtpInputs;

const styles = StyleSheet.create({
  otpContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
  },
  otpInput: {
    width: 54,
    height: 54,
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 10,
    textAlign: "center",
    fontSize: 16,
    color: "#fff",
  },
});
