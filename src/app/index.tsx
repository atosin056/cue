// src/app/index.tsx
import { useRouter } from "expo-router";
import { Image, StyleSheet, View } from "react-native";
import splashbg from "../../assets/images/splashbg.png";
import CueLogo from "../components/CueLogo/CueLogo";

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Image source={splashbg} style={StyleSheet.absoluteFill} resizeMode="cover" />
      <CueLogo
        width={120}
        onFinish={() => {
          console.log("logo done");
          router.replace("/onboarding/welcome");
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
});
