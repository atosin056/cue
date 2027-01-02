import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import {
  Course,
  CourseInputs,
  CourseInputsTwo,
  DEFAULT_COURSES,
  Timetables,
} from "../../components/courseInputs";
import { useOnboarding } from "../../context/OnboardingContext";

export default function UploadDocs() {
  const router = useRouter();
  const { data, updateData } = useOnboarding();
  const [toNext, setToNext] = useState(true);
  const [courses, setCourses] = useState<Course[]>(
    data.courses.length ? data.courses : DEFAULT_COURSES,
  );
  const [timetables, setTimetables] = useState<Timetables>(data.timetables);

  const handleNext = (chosen: Course[]) => {
    updateData({ timetables, courses: chosen });
    router.push("/onboarding/whatsapp");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Upload Documents</Text>
      <Text style={styles.description}>
        Limitless learning, powered by innovation and designed for your country.
      </Text>
      <View style={{ marginTop: 15 }}>
        {toNext ? (
          <CourseInputs
            timetables={timetables}
            setTimetables={(next) => {
              setTimetables(next);
              updateData({
                timetables: typeof next === "function" ? next(timetables) : next,
              });
            }}
            setToNext={setToNext}
          />
        ) : (
          <CourseInputsTwo
            courses={courses}
            setCourses={setCourses}
            onNext={handleNext} // [{ code: "MTH 101", units: 3, ... }]
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    paddingVertical: 100,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 25,
    fontWeight: 600,
    fontFamily: "Poppins_600SemiBold",
    color: "#fff",
  },
  description: {
    fontSize: 14,
    color: "grey",
    marginVertical: 10,
    lineHeight: 25,
    fontFamily: "Poppins_400Regular",
  },
});
