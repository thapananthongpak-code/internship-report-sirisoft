import { Link } from "react-router-dom";
import { weeks } from "../../data/weeks";

export default function WeekPager({ weekNumber }: { weekNumber: number }) {
  const prev = weeks.find((week) => week.weekNumber === weekNumber - 1);
  const next = weeks.find((week) => week.weekNumber === weekNumber + 1);

  return (
    <nav className="flex items-center justify-between border-t border-neutral-200 py-8">
      {prev ? (
        <Link
          to={`/week/${prev.weekNumber}`}
          className="group flex items-center gap-1.5 text-sm text-neutral-500 transition-colors hover:text-accent"
        >
          <span className="transition-transform duration-200 group-hover:-translate-x-1">←</span>
          {prev.title}
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link
          to={`/week/${next.weekNumber}`}
          className="group flex items-center gap-1.5 text-sm text-neutral-500 transition-colors hover:text-accent"
        >
          {next.title}
          <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
