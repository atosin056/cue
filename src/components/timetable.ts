import type { CourseDay } from "./ClassCalendar";

export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
export type Day = (typeof DAYS)[number];

export type ClassSession = {
  courseCode: string; // "MTH101"
  day: Day;
  start: string; // 24h "HH:mm"
  end: string;
  venue: string | null;
};

// What the parsing engine must always return
export type Timetable = {
  sessions: ClassSession[];
  unclear: string[]; // anything it could not place, for the user to confirm
};

export const countByDay = (sessions: ClassSession[]) =>
  DAYS.map((day) => sessions.filter((s) => s.day === day).length);

/** Repeats the weekly sessions across every date in the semester. */
export function toCalendarDays(
  sessions: ClassSession[],
  startsOn: string, // "YYYY-MM-DD"
  endsOn: string,
  electives: string[] = [],
) {
  const days: Record<string, CourseDay> = {};
  const date = new Date(`${startsOn}T00:00:00`);
  const end = new Date(`${endsOn}T00:00:00`);
  const pad = (n: number) => String(n).padStart(2, "0");

  for (; date <= end; date.setDate(date.getDate() + 1)) {
    const day = DAYS[(date.getDay() + 6) % 7];
    const courses = [
      ...new Set(sessions.filter((s) => s.day === day).map((s) => s.courseCode)),
    ];
    if (!courses.length) continue;

    days[`${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`] = {
      type: courses.some((c) => electives.includes(c)) ? "elective" : "compulsory",
      courses,
    };
  }
  return days;
}
