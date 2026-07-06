import type { DayEntry } from "../../types/timesheet";
import Badge from "../ui/Badge";

const THAI_MONTHS = [
  "ม.ค.",
  "ก.พ.",
  "มี.ค.",
  "เม.ย.",
  "พ.ค.",
  "มิ.ย.",
  "ก.ค.",
  "ส.ค.",
  "ก.ย.",
  "ต.ค.",
  "พ.ย.",
  "ธ.ค.",
];

function formatDate(isoDate: string) {
  const [, month, day] = isoDate.split("-").map(Number);
  return `${day} ${THAI_MONTHS[month - 1]}`;
}

export default function DayRow({ day }: { day: DayEntry }) {
  return (
    <div className="flex flex-col gap-3 border-b border-neutral-200 py-5 transition-colors hover:bg-accent/5 sm:flex-row sm:gap-6">
      <div className="shrink-0 sm:w-32">
        <p className="font-medium text-neutral-900">{formatDate(day.date)}</p>
        <p className="text-sm text-neutral-400">วัน{day.day}</p>
        {day.timeIn && day.timeOut && (
          <p className="text-sm text-neutral-400">
            {day.timeIn}–{day.timeOut} น.
          </p>
        )}
      </div>
      <div className="flex-1">
        {day.leaveType ? (
          <Badge leaveType={day.leaveType} />
        ) : (
          <ul className="list-inside list-disc space-y-1 text-neutral-600">
            {day.tasks.map((task, index) => (
              <li key={index}>{task}</li>
            ))}
          </ul>
        )}
        {day.remark && <p className="mt-2 text-sm text-neutral-400">หมายเหตุ: {day.remark}</p>}
      </div>
    </div>
  );
}
