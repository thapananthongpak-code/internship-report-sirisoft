import { company } from "../../data/profile";
import Card from "../ui/Card";
import SectionHeading from "../layout/SectionHeading";

export default function CompanyLocation() {
  return (
    <section>
      <SectionHeading eyebrow="สถานประกอบการ" title="ที่ตั้งสำนักงาน" />
      <Card className="flex items-start gap-3">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="mt-0.5 h-5 w-5 shrink-0 text-accent"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 21s-7-6.1-7-11a7 7 0 1 1 14 0c0 4.9-7 11-7 11Z"
          />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
        <p className="leading-relaxed text-neutral-600">{company.address}</p>
      </Card>
    </section>
  );
}
