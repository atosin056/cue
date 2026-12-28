import type { ClassSession, Day, Timetable } from "./timetable";

const s = (
  courseCode: string,
  day: Day,
  start: string,
  end: string,
  venue = "DLI",
): ClassSession => ({ courseCode, day, start, end, venue });

export const sampleTimetable: Timetable = {
  sessions: [
    s("MTH101", "Mon", "11:00", "12:00"),
    s("PHY101", "Mon", "12:00", "13:00"),
    s("CSC103", "Mon", "15:00", "17:00"),
    s("COS101", "Tue", "08:00", "10:00"),
    s("PHY107", "Tue", "10:00", "14:00", "LAB107/8"),
    s("MTH101", "Tue", "14:00", "16:00"),
    s("PHY107", "Tue", "16:00", "18:00", "LAB107/8"),
    s("STA111", "Wed", "08:00", "10:00", "LT018"),
    s("CYB105", "Wed", "11:00", "13:00"),
    s("MTH101", "Wed", "13:00", "14:00"),
    s("PHY107", "Thu", "08:00", "14:00", "LAB107/8"),
    s("PHY101", "Thu", "15:00", "16:00"),
    s("GST", "Fri", "15:00", "17:00", "ONLINE"),
  ],
  unclear: ["CYB105 (LT009) is below the grid, under 4PM - 5PM. Is it on Friday?"],
};

export const sampleElectives = ["CYB105"];
