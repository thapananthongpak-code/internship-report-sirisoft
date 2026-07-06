import { student, company } from "../../data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-3 px-6 py-8 text-sm text-neutral-400 sm:flex-row sm:justify-between">
        <p>
          {student.name} · {student.universityShort} · ฝึกงานที่{" "}
          <a
            href={company.website}
            target="_blank"
            rel="noreferrer"
            className="text-accent underline-offset-2 hover:underline"
          >
            {company.name}
          </a>
        </p>
        <a
          href={company.youtube}
          target="_blank"
          rel="noreferrer"
          aria-label="ช่อง YouTube ของ Sirisoft"
          className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
            <rect x="2" y="5" width="20" height="14" rx="4" />
            <path d="M10 9.5v5l4.5-2.5-4.5-2.5Z" fill="currentColor" stroke="none" />
          </svg>
          YouTube
        </a>
      </div>
    </footer>
  );
}
