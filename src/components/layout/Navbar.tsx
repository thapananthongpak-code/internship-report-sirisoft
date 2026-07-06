import { NavLink } from "react-router-dom";
import { weeks } from "../../data/weeks";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `whitespace-nowrap border-b-2 px-3 py-2 text-sm transition-colors ${
    isActive
      ? "border-accent font-semibold text-accent"
      : "border-transparent text-neutral-500 hover:text-neutral-900"
  }`;

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-6 py-3">
        <NavLink
          to="/"
          className="flex shrink-0 items-center gap-2 text-sm font-semibold tracking-wide text-neutral-900"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          รายงานฝึกงาน
        </NavLink>
        <nav className="flex max-w-full gap-1 overflow-x-auto">
          <NavLink to="/" end className={linkClass}>
            หน้าแรก
          </NavLink>
          {weeks.map((week) => (
            <NavLink key={week.weekNumber} to={`/week/${week.weekNumber}`} className={linkClass}>
              สัปดาห์ {week.weekNumber}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
