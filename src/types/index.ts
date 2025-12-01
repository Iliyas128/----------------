export type DayStatus = "✓" | "О" | "Б" | "П" | "В" | string;

export interface MonthlySummary {
  workedDays: number;
  lateArrivals: number;
  absences: number;
}

export interface AttendanceMonth {
  key: string; // YYYY-MM
  label: string;
  daysInMonth: number;
  dayStatuses: Record<number, DayStatus>;
}

export interface Employee {
  id: string;
  name: string;
  company: string;
  schedule: string;
  monthlySummaries: Record<string, MonthlySummary>;
  attendance: AttendanceMonth[];
}

export interface MonthOption {
  key: string;
  label: string;
  daysInMonth: number;
}

export interface ModalPayload {
  employeeName: string;
  day: number;
  monthLabel: string;
  status: DayStatus;
}

export interface StatusLegendEntry {
  code: DayStatus;
  label: string;
}

export interface NewEmployeePayload {
  name: string;
  company: string;
  schedule: string;
}

