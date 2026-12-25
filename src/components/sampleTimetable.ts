import type { Timetable } from "./timetable";

export const sampleTimetable: Timetable = {
  sessions: [
    { courseCode: "MTH101", day: "Mon", start: "11:00", end: "12:00", venue: "DLI" },
    { courseCode: "PHY101", day: "Mon", start: "12:00", end: "13:00", venue: "DLI" },
    { courseCode: "CSC103", day: "Mon", start: "15:00", end: "17:00", venue: "DLI" },
    { courseCode: "COS101", day: "Tue", start: "08:00", end: "10:00", venue: "DLI" },
    { courseCode: "PHY107", day: "Tue", start: "10:00", end: "14:00", venue: "LAB107/8" },
    { courseCode: "MTH101", day: "Tue", start: "14:00", end: "16:00", venue: "DLI" },
    { courseCode: "PHY107", day: "Tue", start: "16:00", end: "18:00", venue: "LAB107/8" },
    { courseCode: "STA111", day: "Wed", start: "08:00", end: "10:00", venue: "LT018" },
    { courseCode: "CYB105", day: "Wed", start: "11:00", end: "13:00", venue: "DLI" },
    { courseCode: "MTH101", day: "Wed", start: "13:00", end: "14:00", venue: "DLI" },
    { courseCode: "PHY107", day: "Thu", start: "08:00", end: "14:00", venue: "LAB107/8" },
    { courseCode: "PHY101", day: "Thu", start: "15:00", end: "16:00", venue: "DLI" },
    { courseCode: "GST", day: "Fri", start: "15:00", end: "17:00", venue: "ONLINE" },
  ],
  unclear: ["CYB105 (LT009) is below the grid, under 4PM - 5PM. Is it on Friday?"],
};
