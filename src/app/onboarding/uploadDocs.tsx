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

export default function UploadDocs() {
  const router = useRouter();
  const [toNext, setToNext] = useState(true);
  const [courseCodes, setCourseCodes] = useState<number[]>([1]);
  const [courses, setCourses] = useState<Course[]>(DEFAULT_COURSES);
  const [timetables, setTimetables] = useState<Timetables>({ classes: null, exam: null });

  const handleNext = (chosen: Course[]) => {
    router.push({
      pathname: "onboarding/whatsapp", // your target screen
      params: { courses: JSON.stringify(chosen) },
    });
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
            setTimetables={setTimetables}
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
