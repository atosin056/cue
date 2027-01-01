import { useRouter } from "expo-router";
import { Plus } from "lucide-react-native";
import { Pressable, StyleProp, StyleSheet, Text, View, ViewStyle } from "react-native";
import Svg, { Path } from "react-native-svg";

type Props = {
  gpa?: number | null;
  target?: number | null;
  closeWithin?: number; // how near counts as "on the verge"
  style?: StyleProp<ViewStyle>;
};
// set your route here

const STATES = {
  reached: {
    color: "#4ADE80",
    icon: "M5 13l4 4L19 7",
    text: "Target reached",
  },
  close: {
    color: "#4ADE80",
    icon: "M5 13l4 4L19 7",
    text: "Almost at your target",
  },
  behind: {
    color: "#FBBF24",
    icon: "M12 19V5M5 12l7-7 7 7",
    text: "Keep pushing",
  },
  noGpa: {
    color: "#BEF514",
    icon: "M12 5v14M5 12h14",
    text: "Add your grades",
  },
  noTarget: {
    color: "#BEF514",
    icon: "M12 5v14M5 12h14",
    text: "Set a target",
  },
};

function getState(
  gpa: number | null | undefined,
  target: number | null | undefined,
  closeWithin: number,
) {
  if (target == null) return STATES.noTarget;
  if (gpa == null) return STATES.noGpa;
  // compare in hundredths to avoid decimal rounding errors
  const gap = Math.round(target * 100) - Math.round(gpa * 100);
  if (gap <= 0) return STATES.reached;
  return gap <= Math.round(closeWithin * 100) ? STATES.close : STATES.behind;
}

export default function TargetStatus({ gpa, target, closeWithin = 0.25, style }: Props) {
  const router = useRouter();
  const { color, icon, text } = getState(gpa, target, closeWithin);

  return (
    <View style={[styles.wrapper, style]}>
      <View style={styles.badge}>
        <Svg width={24} height={24} viewBox="0 0 24 24">
          <Path
            d={icon}
            stroke={color}
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </Svg>
      </View>
      <Text style={styles.text}>{text}</Text>
      <Pressable
        style={styles.addButton}
        onPress={() =>
          router.push({
            pathname: "/edit-goal",
            params: { target: String(target ?? "") },
          })
        }
        accessibilityRole="button"
        accessibilityLabel="Add"
      >
        <Plus size={24} color="#000" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, alignItems: "flex-end", gap: 12, paddingHorizontal: 8 },
  badge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#2A2A2A",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: "#7C7C7C",
    fontSize: 13,
    fontFamily: "InstrumentSans_400Regular",
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#FFF",
    alignItems: "center",
    justifyContent: "center",
  },
});
