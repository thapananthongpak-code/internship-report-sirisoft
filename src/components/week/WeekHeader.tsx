import type { WeekData } from "../../types/timesheet";

export default function WeekHeader({ week }: { week: WeekData }) {
  return (
    <header className="py-12 text-center sm:py-16">
      <p className="text-sm uppercase tracking-widest text-neutral-400">{week.dateRange}</p>
      <h1 className="mt-3 text-3xl font-semibold text-neutral-900 sm:text-4xl">{week.title}</h1>
      {week.totalHours > 0 && (
        <p className="mt-2 text-neutral-500">รวม {week.totalHours} ชั่วโมง</p>
      )}
    </header>
  );
}
