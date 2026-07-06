export type LeaveType = "Weekend" | "Public Holiday" | "Unpaid Leave";

export interface DayEntry {
  date: string;
  day: string;
  timeIn?: string;
  timeOut?: string;
  breakHours?: number;
  totalHours: number;
  leaveType?: LeaveType;
  tasks: string[];
  remark?: string;
}

export interface WeekData {
  weekNumber: number;
  title: string;
  dateRange: string;
  totalHours: number;
  summary: string;
  days: DayEntry[];
  images: string[];
}
