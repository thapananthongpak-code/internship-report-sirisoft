import type { DayEntry } from "../../types/timesheet";
import SectionHeading from "../layout/SectionHeading";
import DayRow from "./DayRow";

export default function DayTable({ days }: { days: DayEntry[] }) {
  return (
    <section>
      <SectionHeading eyebrow="บันทึกการทำงาน" title="รายละเอียดประจำวัน" />
      {days.length > 0 ? (
        <div>
          {days.map((day) => (
            <DayRow key={day.date} day={day} />
          ))}
        </div>
      ) : (
        <p className="text-neutral-400">ข้อมูลกำลังอัปเดต</p>
      )}
    </section>
  );
}
