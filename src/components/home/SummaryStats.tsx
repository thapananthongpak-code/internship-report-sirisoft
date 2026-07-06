import { internship } from "../../data/profile";

const stats = [
  { label: "สัปดาห์ฝึกงาน", value: `${internship.totalWeeks} สัปดาห์` },
  { label: "ชั่วโมงฝึกงาน", value: `${internship.totalHours} ชั่วโมง` },
  { label: "วันทำงานต่อสัปดาห์", value: `${internship.daysPerWeek} วัน` },
];

export default function SummaryStats() {
  return (
    <section className="grid grid-cols-1 gap-4 border-y border-neutral-200 py-10 sm:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.label} className="text-center">
          <p className="text-3xl font-semibold text-accent">{stat.value}</p>
          <p className="mt-1 text-sm text-neutral-500">{stat.label}</p>
        </div>
      ))}
    </section>
  );
}
