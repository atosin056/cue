import { Href, useRouter } from "expo-router";
import { BookOpen, Calendar, ChevronRight, LucideIcon } from "lucide-react-native";
import { Pressable, StyleProp, StyleSheet, Text, View, ViewStyle } from "react-native";

type ActionKey = "course" | "schedule" | "details";

type Action = {
  icon: LucideIcon;
  label: string; // read by screen readers
  route: Href | null; // null = not wired up yet
};

// Update destinations here, e.g. route: "/courses"
const ACTIONS: Record<ActionKey, Action> = {
  course: { icon: BookOpen, label: "Open course", route: null },
  schedule: { icon: Calendar, label: "Open schedule", route: null },
  details: { icon: ChevronRight, label: "View course progress", route: null },
};

type Props = {
  title?: string;
  style?: StyleProp<ViewStyle>;
};

export default function CourseProgressBar({ title = "Course Progress", style }: Props) {
  const router = useRouter();

  const renderAction = (key: ActionKey) => {
    const { icon: Icon, label, route } = ACTIONS[key];

    return (
      <Pressable
        onPress={() => route && router.push(route)}
        accessibilityRole="button"
        accessibilityLabel={label}
        style={({ pressed }) => [styles.circle, pressed && styles.pressed]}
      >
        <Icon size={20} color="#FFFFFF" />
      </Pressable>
    );
  };

  return (
    <View style={[styles.wrapper, style]}>
      {renderAction("course")}
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>
      {renderAction("schedule")}
      {renderAction("details")}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    padding: 6,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: "#3D3D3D",
    backgroundColor: "#2A2A2A",
  },
  circle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#0D0D0D",
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: { opacity: 0.6 },
  title: {
    flex: 1,
    marginLeft: 8,
    color: "#BDBDBD",
    fontSize: 14,
    fontFamily: "InstrumentSans_400Regular",
  },
});
