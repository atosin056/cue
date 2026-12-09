import { useRouter } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import OtpInputs from "../../components/otpInputs";

export default function OtpScreen() {
    const router = useRouter();

    return (
        <View style={styles.mainText}>
            <Pressable onPress={() => router.back()}>
				<ArrowLeft color="#fff" style={styles.ArrowLeft} />
			</Pressable>
            <View style={styles.secondText}>
                <Text style={styles.TopText}>Verify the Email</Text>
                <Text style={styles.BottomText}>Please enter the 4 digit code we</Text>
                <Text style={styles.BottomerText}>sent to your email</Text>
            </View>
            <OtpInputs />
        </View>
    )
};

const styles = StyleSheet.create({
    mainText: {
        backgroundColor: "#000",
        flex: 1,
        paddingVertical: 60,
    },
    secondText: {
        justifyContent: "center",
        alignItems: "center",
    },
    TopText: {
        color: "#fff",
        fontSize: 25,
        fontFamily: "Poppins_600SemiBold",
        marginTop: 30,
    },
    BottomText: {
        color: "#fff",
        fontSize: 16,
        fontFamily: "Poppins_400Regular",
        marginTop: 30,
        maxWidth: 280,
    },
    BottomerText: {
        color: "#fff",
        fontSize: 16,
        fontFamily: "Poppins_400Regular",
        //marginTop: 20,
        marginBottom: 20,
        maxWidth: 280,
    },
    ArrowLeft: {
        marginTop: 25,
        marginLeft: 10
    }
});