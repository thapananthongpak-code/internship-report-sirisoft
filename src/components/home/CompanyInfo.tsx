import { company } from "../../data/profile";
import Card from "../ui/Card";
import SectionHeading from "../layout/SectionHeading";

export default function CompanyInfo() {
  return (
    <section>
      <SectionHeading eyebrow="สถานประกอบการ" title={company.name} />
      <Card>
        <p className="leading-relaxed text-neutral-600">{company.description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
          <a
            href={company.website}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-accent underline-offset-2 hover:underline"
          >
            {company.website}
          </a>
          <a
            href={company.youtube}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-2 hover:underline"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
              <rect x="2" y="5" width="20" height="14" rx="4" />
              <path d="M10 9.5v5l4.5-2.5-4.5-2.5Z" fill="currentColor" stroke="none" />
            </svg>
            ช่อง YouTube
          </a>
        </div>
      </Card>
    </section>
  );
}
