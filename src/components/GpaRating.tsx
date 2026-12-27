import { StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";

type Props = {
  gpa?: number | null; // null/undefined = fresh semester
  max?: number;
  level: number; // 100, 200...
  semester: 1 | 2;
  size?: number;
  strokeWidth?: number;
};

const LIME = "#BEF514";

export default function GpaRing({
  gpa,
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

  const showArrow = level === 100 && semester === 2;

  const semesterLabel = semester === 1 ? "1st Semester" : "2nd Semester";
  const label = [
    hasGpa ? `GPA ${gpa.toFixed(2)} of ${max}` : "No GPA yet",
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
              <Circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke={LIME}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeDasharray={`${circumference} ${circumference}`}
                strokeDashoffset={circumference * (1 - progress)}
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
          {showArrow && (
            <Svg width={24} height={28} viewBox="0 0 24 28">
              <Path
                d="M12 3v22M3 16l9 9 9-9"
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
  row: { flexDirection: "row", alignItems: "center", gap: 8 },
  center: { alignItems: "center", justifyContent: "center" },
  value: { color: "#FFFFFF", fontSize: 20, fontWeight: "700" },
  muted: { color: "#7C7C7C", fontSize: 16 },
  side: { alignItems: "center", gap: 6 },
  gpaLabel: { color: "#FFFFFF", fontSize: 16, fontWeight: "500" },
  semester: { textAlign: "center", marginTop: 12 },
});
