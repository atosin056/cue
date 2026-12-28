import { Feather } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export type CourseDay = {
  type: "compulsory" | "elective";
  courses: string[];
};

type Props = {
  /** Keyed by date: "2026-11-02" */
  days: Record<string, CourseDay>;
  initialMonth?: Date;
};

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const COLORS = { compulsory: "#C3F51D", elective: "#F0D6F8" };

const pad = (n: number) => String(n).padStart(2, "0");

export default function ClassCalendar({ days, initialMonth = new Date() }: Props) {
  const [month, setMonth] = useState(
    new Date(initialMonth.getFullYear(), initialMonth.getMonth(), 1),
  );
  const [selected, setSelected] = useState<string | null>(null);

  const year = month.getFullYear();
  const m = month.getMonth();
  const offset = (month.getDay() + 6) % 7; // Monday = 0
  const total = new Date(year, m + 1, 0).getDate();
  const cellCount = Math.ceil((offset + total) / 7) * 7;
  const weeks = Array.from({ length: cellCount / 7 }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => w * 7 + d - offset + 1),
  );

  const changeMonth = (step: number) => {
    setSelected(null);
    setMonth(new Date(year, m + step, 1));
  };

  const renderDay = (day: number) => {
    // blank before the 1st
    if (day < 1) return <View key={day} style={[styles.cell, styles.outline]} />;

    const key = `${year}-${pad(m + 1)}-${pad(day)}`;
    const info = day <= total ? days[key] : undefined;

    // no class, or after the month ends
    if (!info) {
      return (
        <View key={day} style={[styles.cell, styles.outline]}>
          <Text style={styles.cross}>×</Text>
        </View>
      );
    }

    const open = selected === key;
    return (
      <Pressable
        key={day}
        onPress={() => setSelected(open ? null : key)}
        accessibilityRole="button"
        accessibilityLabel={`${day} ${MONTHS[m]}, ${info.type}: ${info.courses.join(", ")}`}
        style={[
          styles.cell,
          open ? styles.tooltip : { backgroundColor: COLORS[info.type] },
        ]}
      >
        {open ? (
          info.courses.map((c) => (
            <Text key={c} style={styles.course} numberOfLines={1} adjustsFontSizeToFit>
              {c}
            </Text>
          ))
        ) : (
          <Text style={styles.day}>{day}</Text>
        )}
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable
          style={styles.arrow}
          onPress={() => changeMonth(-1)}
          accessibilityLabel="Previous month"
        >
          <Feather name="chevron-left" size={22} color="#fff" />
        </Pressable>
        <Text style={styles.month}>{`${MONTHS[m]} ${year}`}</Text>
        <Pressable
          style={styles.arrow}
          onPress={() => changeMonth(1)}
          accessibilityLabel="Next month"
        >
          <Feather name="chevron-right" size={22} color="#fff" />
        </Pressable>
      </View>

      <View style={styles.row}>
        {WEEKDAYS.map((d) => (
          <Text key={d} style={styles.weekday}>
            {d}
          </Text>
        ))}
      </View>

      {weeks.map((week, i) => (
        <View key={i} style={styles.row}>
          {week.map(renderDay)}
        </View>
      ))}

      <View style={styles.legend}>
        {(["compulsory", "elective"] as const).map((type) => (
          <View key={type} style={styles.legendItem}>
            <View style={[styles.dot, { backgroundColor: COLORS[type] }]} />
            <Text style={styles.legendText}>
              {type === "compulsory" ? "Compulsory Courses" : "Electives"}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const regular = "InstrumentSans_400Regular";
const medium = "InstrumentSans_500Medium";

const styles = StyleSheet.create({
  container: { gap: 8 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  arrow: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#383838",
    alignItems: "center",
    justifyContent: "center",
  },
  month: { color: "#fff", fontFamily: "InstrumentSans_400Regular", fontSize: 16 },
  row: { flexDirection: "row", gap: 6 },
  weekday: {
    flex: 1,
    textAlign: "center",
    color: "#666",
    fontFamily: regular,
    fontSize: 12,
    marginBottom: 6,
  },
  cell: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
  outline: { borderWidth: 1, borderColor: "#2E2E2E" },
  cross: { color: "#555", fontSize: 12 },
  day: { color: "#111", fontFamily: "InstrumentSans_400Regular", fontSize: 12 },
  tooltip: { backgroundColor: "#2A2A2A", borderRadius: 10, paddingHorizontal: 2 },
  course: { color: "#fff", fontFamily: "InstrumentSans_400Regular", fontSize: 10 },
  legend: { gap: 8, marginTop: 8 },
  legendItem: { flexDirection: "row", alignItems: "center", gap: 8 },
  dot: { width: 24, height: 24, borderRadius: 12 },
  legendText: { color: "#fff", fontFamily: "InstrumentSans_400Regular", fontSize: 12 },
});
