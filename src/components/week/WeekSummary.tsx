import SectionHeading from "../layout/SectionHeading";

export default function WeekSummary({ summary }: { summary: string }) {
  return (
    <section>
      <SectionHeading eyebrow="สรุปสัปดาห์" title="สิ่งที่ได้เรียนรู้" />
      <p className="leading-relaxed text-neutral-600">{summary}</p>
    </section>
  );
}
