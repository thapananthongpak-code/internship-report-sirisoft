import { evaluationCategories, evaluationSummary } from "../../data/evaluation";
import SectionHeading from "../layout/SectionHeading";
import ScoreBar from "../ui/ScoreBar";

export default function EvaluationResults() {
  const percent = Math.round((evaluationSummary.totalScore / evaluationSummary.maxScore) * 100);

  return (
    <section>
      <SectionHeading eyebrow="ผลการประเมิน" title="ผลการประเมินจากสถานประกอบการ" />
      <div className="rounded-lg border border-neutral-200 bg-white p-6 transition-shadow hover:shadow-md">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-6">
          <div>
            <p className="text-sm text-neutral-500">
              คะแนนรวม (น้ำหนักร้อยละ {evaluationSummary.weightPercent} ของคะแนนรวมการฝึกงาน)
            </p>
            <p className="mt-1 text-3xl font-semibold text-accent">
              {evaluationSummary.totalScore}/{evaluationSummary.maxScore}
              <span className="ml-2 text-base font-normal text-neutral-400">({percent}%)</span>
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-neutral-500">ความสนใจรับเข้าทำงานต่อ</p>
            <p className="mt-1 font-medium text-neutral-900">{evaluationSummary.hiringIntent}</p>
          </div>
        </div>

        <div className="divide-y divide-neutral-100">
          {evaluationCategories.map((category) => (
            <div key={category.title} className="py-5">
              <h3 className="mb-1 font-semibold text-neutral-900">{category.title}</h3>
              {category.items.map((item) => (
                <ScoreBar key={item.label} label={item.label} score={item.score} />
              ))}
            </div>
          ))}
        </div>

        <a
          href={evaluationSummary.documentUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-2 hover:underline"
        >
          ดูเอกสารผลการประเมินฉบับเต็ม (PDF) ↗
        </a>
        <p className="mt-2 text-sm text-neutral-400">
          ความเห็นเพิ่มเติมจากพี่เลี้ยงและลายเซ็นผู้ประเมินอยู่ในเอกสารฉบับเต็ม
        </p>
      </div>
    </section>
  );
}
