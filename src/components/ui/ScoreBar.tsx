const SCORE_LABELS: Record<number, string> = {
  5: "ดีมาก",
  4: "ดี",
  3: "ปานกลาง",
  2: "พอใช้",
  1: "ควรปรับปรุง",
};

export default function ScoreBar({
  label,
  score,
  max = 5,
}: {
  label: string;
  score: number;
  max?: number;
}) {
  return (
    <div className="flex flex-col gap-1.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <p className="text-sm text-neutral-600 sm:flex-1">{label}</p>
      <div className="flex items-center gap-2 sm:w-44 sm:shrink-0">
        <div className="flex flex-1 gap-1">
          {Array.from({ length: max }).map((_, i) => (
            <span
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                i < score ? "bg-accent" : "bg-neutral-200"
              }`}
            />
          ))}
        </div>
        <span className="w-16 shrink-0 text-right text-xs text-neutral-400">
          {SCORE_LABELS[score] ?? "N/A"}
        </span>
      </div>
    </div>
  );
}
