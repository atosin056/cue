import { Checkbox } from "expo-checkbox";
import * as DocumentPicker from "expo-document-picker";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

/* ---------- types ---------- */

export type Course = {
  id: string;
  code: string;
  units: number;
  selected: boolean;
  custom?: boolean; // rows the user adds get an editable code
};

export type Timetables = {
  classes: DocumentPicker.DocumentPickerAsset | null;
  exam: DocumentPicker.DocumentPickerAsset | null;
};

// replace with the real list for the student's level (or load from your backend)
export const DEFAULT_COURSES: Course[] = [
  { id: "mth101", code: "MTH 101", units: 3, selected: true },
  { id: "cos101", code: "COS 101", units: 2, selected: true },
];

const MIN_UNITS = 1;
const MAX_UNITS = 6;

/* ---------- step 1: timetables ---------- */

type CourseInputProps = {
  timetables: Timetables;
  setTimetables: React.Dispatch<React.SetStateAction<Timetables>>;
  setToNext: React.Dispatch<React.SetStateAction<boolean>>;
};

export function CourseInputs({ timetables, setTimetables, setToNext }: CourseInputProps) {
  const [startedExams, setStartedExams] = useState(false);

  return (
    <View>
      <TimetablePicker
        label="Class timetable"
        file={timetables.classes}
        onPick={(file) => setTimetables((t) => ({ ...t, classes: file }))}
      />

      <View style={styles.examRow}>
        <Checkbox
          value={startedExams}
          onValueChange={setStartedExams}
          color={startedExams ? "#A8F312" : undefined}
        />
        <Text style={styles.examText}>Have you started exams?</Text>
      </View>

      {startedExams && (
        <TimetablePicker
          label="Exam timetable"
          file={timetables.exam}
          onPick={(file) => setTimetables((t) => ({ ...t, exam: file }))}
        />
      )}

      <Pressable style={styles.nextButton} onPress={() => setToNext(false)}>
        <Text style={styles.nextText}>Next</Text>
      </Pressable>
    </View>
  );
}

function TimetablePicker({
  label,
  file,
  onPick,
}: {
  label: string;
  file: DocumentPicker.DocumentPickerAsset | null;
  onPick: (file: DocumentPicker.DocumentPickerAsset) => void;
}) {
  const pick = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: "application/pdf",
      copyToCacheDirectory: true,
    });
    if (result.canceled) return;
    onPick(result.assets[0]);
  };

  return (
    <View style={styles.timetableBlock}>
      <Text style={styles.label}>{label}</Text>
      <Pressable style={styles.fileButton} onPress={pick}>
        <Text style={styles.fileButtonText} numberOfLines={1}>
          {file ? file.name : "Choose PDF"}
        </Text>
      </Pressable>
    </View>
  );
}

/* ---------- step 2: courses ---------- */

type CourseInputTwoProps = {
  courses: Course[];
  setCourses: React.Dispatch<React.SetStateAction<Course[]>>;
  onNext?: (chosen: Course[]) => void;
};

export function CourseInputsTwo({ courses, setCourses, onNext }: CourseInputTwoProps) {
  const updateCourse = (id: string, patch: Partial<Course>) => {
    setCourses((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  };

  const addCourse = () => {
    setCourses((prev) => [
      ...prev,
      { id: String(Date.now()), code: "", units: 3, selected: true, custom: true },
    ]);
  };

  const chosen = courses.filter((c) => c.selected && c.code.trim());
  const totalUnits = chosen.reduce((sum, c) => sum + c.units, 0);

  return (
    <>
      <View style={styles.headerRow}>
        <Text style={styles.headerText}>Course Code</Text>
        <Text style={styles.headerText}>Units</Text>
      </View>

      {courses.map((course) => (
        <CourseRow
          key={course.id}
          course={course}
          onChange={(patch) => updateCourse(course.id, patch)}
        />
      ))}

      <View style={styles.addWrap}>
        <Pressable style={styles.coursesButton} onPress={addCourse}>
          <Text style={styles.coursesButtonText}>+ Add more courses</Text>
        </Pressable>
      </View>

      <Text style={styles.total}>Total units: {totalUnits}</Text>

      <Pressable
        style={[styles.nextButton, chosen.length === 0 && { opacity: 0.4 }]}
        disabled={chosen.length === 0}
        onPress={() => onNext?.(chosen)}
      >
        <Text style={styles.nextText}>Next</Text>
      </Pressable>
    </>
  );
}

function CourseRow({
  course,
  onChange,
}: {
  course: Course;
  onChange: (patch: Partial<Course>) => void;
}) {
  return (
    <View style={styles.row}>
      <View style={styles.codeWrap}>
        <Checkbox
          value={course.selected}
          onValueChange={(selected) => onChange({ selected })}
          color={course.selected ? "#A8F312" : undefined}
        />
        {course.custom ? (
          <TextInput
            value={course.code}
            onChangeText={(code) => onChange({ code: code.toUpperCase() })}
            placeholder="e.g. PHY 101"
            placeholderTextColor="grey"
            autoCapitalize="characters"
            autoCorrect={false}
            style={styles.codeInput}
          />
        ) : (
          <Text style={styles.code}>{course.code}</Text>
        )}
      </View>

      <View style={styles.unitsWrap}>
        <Pressable
          style={styles.minusButton}
          onPress={() => onChange({ units: Math.max(MIN_UNITS, course.units - 1) })}
        >
          <Text style={styles.minusText}>-</Text>
        </Pressable>
        <Text style={styles.qty}>{course.units}</Text>
        <Pressable
          style={styles.plusButton}
          onPress={() => onChange({ units: Math.min(MAX_UNITS, course.units + 1) })}
        >
          <Text style={styles.plusText}>+</Text>
        </Pressable>
      </View>
    </View>
  );
}

/* ---------- styles (merged into one object) ---------- */

const styles = StyleSheet.create({
  // step 1
  label: { fontSize: 15, color: "#fff", fontFamily: "Poppins_400Regular" },
  timetableBlock: { marginVertical: 5 },
  fileButton: {
    backgroundColor: "#242424",
    padding: 12,
    borderRadius: 10,
    marginVertical: 10,
  },
  fileButtonText: { color: "#fff", fontFamily: "Poppins_400Regular", fontSize: 13 },
  examRow: { flexDirection: "row", alignItems: "center", marginBottom: 20, marginTop: 5 },
  examText: {
    color: "#fff",
    fontSize: 15,
    fontFamily: "Poppins_400Regular",
    marginLeft: 10,
    flex: 1,
  },

  // step 2
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  headerText: { color: "grey", fontSize: 13, fontFamily: "Poppins_400Regular" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    marginBottom: 15,
  },
  codeWrap: { flexDirection: "row", alignItems: "center", gap: 10, flex: 1 },
  code: { fontFamily: "Poppins_400Regular", fontSize: 15, color: "#fff" },
  codeInput: {
    flex: 1,
    fontFamily: "Poppins_400Regular",
    fontSize: 15,
    color: "#fff",
    paddingVertical: 0,
    borderBottomWidth: 1,
    borderBottomColor: "#333",
  },
  unitsWrap: { flexDirection: "row", alignItems: "center" },
  qty: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: "#fff",
    marginHorizontal: 10,
    minWidth: 12,
    textAlign: "center",
  },
  minusButton: {
    backgroundColor: "#242424",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  plusButton: {
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  minusText: { fontFamily: "Poppins_400Regular", fontSize: 13, color: "#fff" },
  plusText: { fontFamily: "Poppins_400Regular", fontSize: 13, color: "#000" },
  addWrap: { alignItems: "center", justifyContent: "center", marginVertical: 15 },
  coursesButton: {
    backgroundColor: "#fff",
    height: 43,
    paddingHorizontal: 22,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 100,
  },
  coursesButtonText: { fontFamily: "Poppins_500Medium", fontSize: 13, color: "#000" },
  total: {
    color: "grey",
    fontSize: 13,
    fontFamily: "Poppins_400Regular",
    textAlign: "center",
    marginBottom: 15,
  },

  // shared
  nextButton: {
    backgroundColor: "#A8F312",
    height: 45,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 100,
  },
  nextText: {
    color: "#000",
    fontSize: 13,
    fontFamily: "Poppins_400Regular",
    textAlign: "center",
  },
});
