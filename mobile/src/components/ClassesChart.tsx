import { Feather } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Circle, Line, Text as SvgText } from "react-native-svg";
import { ClassSession, countByDay, DAYS } from "./timetable";

type Props = {
  sessions: ClassSession[];
  onEdit?: () => void;
  onExpand?: () => void;
};

const HEIGHT = 160;
const TOP = 36; // highest point
const BASE = 122; // x-axis
const SIDE = 16;

export default function ClassesChart({ sessions, onEdit, onExpand }: Props) {
  const [width, setWidth] = useState(0);
  const counts = countByDay(sessions);
  const max = Math.max(...counts, 1);
  const today = (new Date().getDay() + 6) % 7; // Monday = 0

  const points = counts.map((count, i) => ({
    x: SIDE + (i * (width - SIDE * 2)) / 6,
    y: BASE - (count / max) * (BASE - TOP),
  }));

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Pressable onPress={onEdit} hitSlop={10} accessibilityLabel="Edit timetable">
          <Feather name="edit" size={18} color="#fff" />
        </Pressable>
        <Text style={styles.title}>Number of Classes</Text>
      </View>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>This week</Text>
      </View>
      <View style={styles.pill}>
        <Text style={styles.pillText}>Today</Text>
      </View>

      <View
        onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        accessible
        accessibilityLabel={DAYS.map((d, i) => `${d}: ${counts[i]} classes`).join(", ")}
      >
        {width > 0 && (
          <Svg width={width} height={HEIGHT}>
            <Line
              x1={SIDE}
              x2={width - SIDE}
              y1={14}
              y2={14}
              stroke="#555"
              strokeDasharray="4 4"
            />
            <Line x1={SIDE} x2={width - SIDE} y1={BASE} y2={BASE} stroke="#888" />
            {points.slice(1).map((p, i) => (
              <Line
                key={DAYS[i]}
                x1={points[i].x}
                y1={points[i].y}
                x2={p.x}
                y2={p.y}
                stroke="#888"
              />
            ))}
            {points.map((p, i) => (
              <Line
                key={DAYS[i]}
                x1={p.x}
                x2={p.x}
                y1={p.y}
                y2={BASE - 6}
                stroke="#555"
              />
            ))}
            {points.map((p, i) => (
              <Circle
                key={DAYS[i]}
                cx={p.x}
                cy={p.y}
                r={i === today ? 8 : 5}
                fill={i === today ? GREEN : "#fff"}
              />
            ))}
            {points.map((p, i) => (
              <SvgText
                key={DAYS[i]}
                x={p.x}
                y={HEIGHT - 10}
                fill="#bbb"
                fontSize={12}
                textAnchor="middle"
              >
                {DAYS[i]}
              </SvgText>
            ))}
          </Svg>
        )}
      </View>

      <Pressable onPress={onExpand} style={styles.expand} accessibilityLabel="Show more">
        <Feather name="chevrons-down" size={18} color="#fff" />
      </Pressable>
    </View>
  );
}

const GREEN = "#A6F516";
const CARD = "#262624";
const CUTOUT = "#0F0F0F"; // match your screen background

const styles = StyleSheet.create({
  card: { backgroundColor: CARD, borderRadius: 24, overflow: "hidden" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 16,
    paddingTop: 22,
  },
  title: { color: "#fff", fontSize: 15 },
  badge: {
    position: "absolute",
    top: 0,
    right: 0,
    backgroundColor: CUTOUT,
    paddingHorizontal: 14,
    paddingVertical: 20,
    borderBottomLeftRadius: 22,
  },
  badgeText: { color: "#fff", fontSize: 13 },
  pill: {
    alignSelf: "flex-start",
    marginLeft: 14,
    backgroundColor: GREEN,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  pillText: { color: "#111", fontSize: 11 },
  expand: {
    alignSelf: "center",
    backgroundColor: CUTOUT,
    paddingHorizontal: 26,
    paddingVertical: 8,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
  },
});
