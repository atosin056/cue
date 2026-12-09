import { useRef, useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";

function OtpInputs() {
    const [otp, setOtp] = useState(["", "", "", ""]);

    const inputs = useRef<Array<React.ComponentRef<TextInput> | null>>([]);

    function handleChange(text: string, index: number) {
        if (!/^\d?$/.test(text)) return;

        const newOtp = [...otp];
        newOtp[index] = text;

        setOtp(newOtp);

        if (text && index < 3) {
            inputs.current[index + 1]?.focus();
        } else {
            inputs.current[index]?.blur();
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
                    keyboardType="number-pad"
                    maxLength={1}
                    style={styles.otpInput}
                    onKeyPress={({ nativeEvent }) => {
                        if (
                            nativeEvent.key === "Backspace" &&
                            !otp[index] &&
                            index > 0
                        ) {
                            inputs.current[index - 1]?.focus();
                        }
                    }}
                />
            ))}
        </View>
                
    )
}

export default OtpInputs;

const styles = StyleSheet.create({
    otpContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
  },

  otpInput: {
    width: 55,
    height: 55,
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 10,
    textAlign: "center",
    fontSize: 22,
    color: "#fff",
  },
})

