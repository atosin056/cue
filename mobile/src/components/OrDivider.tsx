// src/components/OrDivider.tsx
import { StyleSheet, Text, View } from "react-native";

type Props = { label?: string };

export default function OrDivider({ label = "or" }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.line} />
      <Text style={styles.label}>{label}</Text>
      <View style={styles.line} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 34,
  },
  line: {
    flex: 1,
    height: StyleSheet.hairlineWidth, // thinnest line the screen can draw
    backgroundColor: "#BDBDBD",
  },
  label: {
    color: "#BDBDBD",
    fontSize: 14,
    fontFamily: "Poppins_400Regular",
  },
});
