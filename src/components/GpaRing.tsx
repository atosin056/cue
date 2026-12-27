import { useEffect, useRef } from "react";
import {
  AccessibilityInfo,
  Animated,
  Easing,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Svg, { Circle, Path } from "react-native-svg";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

type Props = {
  gpa?: number | null; // null/undefined = fresh semester
  previousGpa?: number | null; // sets the arrow direction
  max?: number;
  level: number; // 100, 200...
  semester: 1 | 2;
  size?: number;
  strokeWidth?: number;
};

const LIME = "#BEF514";

export default function GpaRing({
  gpa,
  previousGpa,
  max = 5,
  level,
  semester,
  size = 128,
  strokeWidth = 6,
}: Props) {
  const hasGpa = gpa != null;
  const progress = hasGpa && max > 0 ? Math.min(Math.max(gpa / max, 0), 1) : 0;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const animated = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    let active = true;
    let animation: Animated.CompositeAnimation | undefined;

    AccessibilityInfo.isReduceMotionEnabled().then((reduceMotion) => {
      if (!active) return;
      animation = Animated.timing(animated, {
        toValue: progress,
        duration: reduceMotion ? 0 : 500,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false, // SVG props can't use the native driver
      });
      animation.start();
    });

    return () => {
      active = false;
      animation?.stop();
    };
  }, [progress, animated]);

  const strokeDashoffset = animated.interpolate({
    inputRange: [0, 1],
    outputRange: [circumference, 0],
  });

  const trend =
    level !== 100 ||
    semester !== 2 ||
    !hasGpa ||
    previousGpa == null ||
    gpa === previousGpa
      ? null
      : gpa > previousGpa
        ? "up"
        : "down";

  const semesterLabel = semester === 1 ? "1st Semester" : "2nd Semester";
  const label = [
    hasGpa ? `GPA ${gpa.toFixed(2)} of ${max}` : "No GPA yet",
    trend ? `${trend} from ${previousGpa!.toFixed(2)}` : "",
    `${level} level, ${semesterLabel}`,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <View style={styles.wrapper} accessible accessibilityLabel={label}>
      <View style={styles.row}>
        <View style={{ width: size, height: size }}>
          <Svg width={size} height={size}>
            <Circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke={LIME}
              strokeOpacity={0.18}
              strokeWidth={strokeWidth}
              fill="none"
            />
            {progress > 0 && (
              <AnimatedCircle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke={LIME}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeDasharray={`${circumference} ${circumference}`}
                strokeDashoffset={strokeDashoffset}
                fill="none"
              />
            )}
          </Svg>
          <View style={[StyleSheet.absoluteFill, styles.center]}>
            <Text style={styles.value}>{hasGpa ? gpa.toFixed(2) : "--"}</Text>
            <Text style={styles.muted}>{level} lvl</Text>
          </View>
        </View>

        <View style={styles.side}>
          {trend && (
            <Svg width={24} height={28} viewBox="0 0 24 28">
              <Path
                d={trend === "down" ? "M12 3v22M3 16l9 9 9-9" : "M12 25V3M3 12l9-9 9 9"}
                stroke="#FFFFFF"
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </Svg>
          )}
          <Text style={styles.gpaLabel}>GPA</Text>
        </View>
      </View>

      <Text style={[styles.muted, styles.semester, { width: size }]}>
        {semesterLabel}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { alignSelf: "flex-start" },
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  center: { alignItems: "center", justifyContent: "center" },
  value: {
    color: "#FFFFFF",
    fontSize: 18,
    letterSpacing: -0.25,
    fontFamily: "InstrumentSans_500Medium",
  },
  muted: { color: "#7C7C7C", fontSize: 16, fontFamily: "InstrumentSans_400Regular" },
  side: { alignItems: "center", gap: 6 },
  gpaLabel: {
    color: "#FFFFFF",
    fontSize: 16,
    fontFamily: "InstrumentSans_500Medium",
  },
  semester: { textAlign: "center", marginTop: 12 },
});
