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
