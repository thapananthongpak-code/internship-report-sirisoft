import type { LeaveType } from "../../types/timesheet";

const LABELS: Record<LeaveType, string> = {
  Weekend: "วันหยุดสุดสัปดาห์",
  "Public Holiday": "วันหยุดนักขัตฤกษ์",
  "Unpaid Leave": "ลาไม่รับค่าจ้าง",
};

export default function Badge({ leaveType }: { leaveType: LeaveType }) {
  return (
    <span className="inline-block rounded-full border border-neutral-300 px-3 py-1 text-xs text-neutral-500">
      {LABELS[leaveType]}
    </span>
  );
}
