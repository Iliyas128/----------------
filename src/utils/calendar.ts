import type { AttendanceMonth, DayStatus, Employee, MonthOption } from "../types";

const monthNameMap: Record<number, string> = {
  0: "Январь",
  1: "Февраль",
  2: "Март",
  3: "Апрель",
  4: "Май",
  5: "Июнь",
  6: "Июль",
  7: "Август",
  8: "Сентябрь",
  9: "Октябрь",
  10: "Ноябрь",
  11: "Декабрь"
};

export const getMonthLabel = (year: number, monthIndex: number): string => {
  return `${monthNameMap[monthIndex] ?? ""} ${year}`;
};

export const getDaysInMonth = (year: number, monthIndex: number): number => {
  return new Date(year, monthIndex + 1, 0).getDate();
};

export const parseMonthKey = (key: string): { year: number; monthIndex: number } => {
  const [yearStr, monthStr] = key.split("-");
  return { year: Number(yearStr), monthIndex: Number(monthStr) - 1 };
};

export const findAttendanceByKey = (
  records: AttendanceMonth[],
  key: string
): AttendanceMonth | undefined => {
  return records.find((record) => record.key === key);
};

const DEFAULT_MONTH_KEYS = ["2025-10", "2025-11", "2025-12", "2026-01"] as const;

const buildMonthOption = (key: string): MonthOption => {
  const { year, monthIndex } = parseMonthKey(key);
  return {
    key,
    label: getMonthLabel(year, monthIndex),
    daysInMonth: getDaysInMonth(year, monthIndex)
  };
};

export const getMonthOptions = (employees: Employee[]): MonthOption[] => {
  const map = new Map<string, MonthOption>();

  DEFAULT_MONTH_KEYS.forEach((key) => {
    if (!map.has(key)) {
      map.set(key, buildMonthOption(key));
    }
  });

  employees.forEach((employee) => {
    employee.attendance.forEach((record) => {
      if (!map.has(record.key)) {
        map.set(record.key, {
          key: record.key,
          label: record.label,
          daysInMonth: record.daysInMonth
        });
      }
    });
  });

  return Array.from(map.values()).sort((a, b) => a.key.localeCompare(b.key));
};

const parseSchedulePattern = (
  schedule?: string
): { workDays: number; restDays: number } | null => {
  if (!schedule) {
    return null;
  }
  const match = schedule.replace(/\s+/g, "").match(/^(\d+)\/(\d+)$/);
  if (!match) {
    return null;
  }
  const workDays = Number(match[1]);
  const restDays = Number(match[2]);
  if (!Number.isFinite(workDays) || !Number.isFinite(restDays)) {
    return null;
  }
  if (workDays <= 0 && restDays <= 0) {
    return null;
  }
  return { workDays, restDays };
};

const buildWeekendBaseline = (
  year: number,
  monthIndex: number,
  daysInMonth: number
): Record<number, DayStatus> => {
  const statuses: Record<number, DayStatus> = {};
  for (let day = 1; day <= daysInMonth; day += 1) {
    const weekday = new Date(year, monthIndex, day).getDay();
    const isWeekend = weekday === 0 || weekday === 6;
    statuses[day] = isWeekend ? "В" : "✓";
  }
  return statuses;
};

const buildPatternBaseline = (
  daysInMonth: number,
  workDays: number,
  restDays: number
): Record<number, DayStatus> => {
  const statuses: Record<number, DayStatus> = {};
  const cycle: DayStatus[] = [];

  for (let i = 0; i < workDays; i += 1) {
    cycle.push("✓");
  }
  for (let i = 0; i < restDays; i += 1) {
    cycle.push("В");
  }

  if (cycle.length === 0) {
    cycle.push("✓");
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const index = (day - 1) % cycle.length;
    statuses[day] = cycle[index];
  }

  return statuses;
};

export const buildAttendanceMonth = (
  year: number,
  monthIndex: number,
  overrides: Record<number, DayStatus> = {},
  schedulePattern?: string
): AttendanceMonth => {
  const daysInMonth = getDaysInMonth(year, monthIndex);
  const key = `${year}-${String(monthIndex + 1).padStart(2, "0")}`;
  const parsedPattern = parseSchedulePattern(schedulePattern);

  const baseline = parsedPattern
    ? buildPatternBaseline(daysInMonth, parsedPattern.workDays, parsedPattern.restDays)
    : buildWeekendBaseline(year, monthIndex, daysInMonth);

  Object.entries(overrides).forEach(([day, status]) => {
    const parsedDay = Number(day);
    if (parsedDay > 0 && parsedDay <= daysInMonth) {
      baseline[parsedDay] = status;
    }
  });

  return {
    key,
    label: getMonthLabel(year, monthIndex),
    daysInMonth,
    dayStatuses: baseline
  };
};

