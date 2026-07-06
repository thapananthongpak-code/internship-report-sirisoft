import type { WeekData } from "../types/timesheet";
import week1 from "./weeks/week1";
import week2 from "./weeks/week2";
import week3 from "./weeks/week3";
import week4 from "./weeks/week4";
import week5 from "./weeks/week5";
import week6 from "./weeks/week6";
import week7 from "./weeks/week7";
import week8 from "./weeks/week8";

export const weeks: WeekData[] = [week1, week2, week3, week4, week5, week6, week7, week8];

export function getWeek(weekNumber: number): WeekData | undefined {
  return weeks.find((week) => week.weekNumber === weekNumber);
}
