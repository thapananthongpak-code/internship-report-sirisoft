import { Link } from "react-router-dom";
import { weeks } from "../../data/weeks";
import SectionHeading from "../layout/SectionHeading";
import Card from "../ui/Card";

export default function WeekOverviewGrid() {
  return (
    <section>
      <SectionHeading eyebrow="สรุปผลงาน" title="ภาพรวมรายสัปดาห์" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {weeks.map((week) => (
          <Link key={week.weekNumber} to={`/week/${week.weekNumber}`} className="group">
            <Card className="h-full transition-all hover:-translate-y-0.5 hover:shadow-md hover:border-accent/40">
              <div className="flex items-baseline justify-between">
                <h3 className="text-lg font-semibold text-neutral-900 transition-colors group-hover:text-accent">
                  {week.title}
                </h3>
                <span className="text-sm text-neutral-400">{week.dateRange}</span>
              </div>
              <p className="mt-3 line-clamp-3 text-sm text-neutral-500">{week.summary}</p>
              <p className="mt-4 flex items-center gap-1 text-sm font-medium text-accent">
                ดูรายละเอียด
                <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </p>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
