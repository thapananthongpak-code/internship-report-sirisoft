export default function SectionHeading({
  eyebrow,
  title,
}: {
  eyebrow?: string;
  title: string;
}) {
  return (
    <div className="mb-8">
      {eyebrow && (
        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-accent">{eyebrow}</p>
      )}
      <h2 className="text-2xl font-semibold text-neutral-900 sm:text-3xl">{title}</h2>
      <div className="mt-4 h-1 w-10 rounded-full bg-linear-to-r from-accent to-accent-light" />
    </div>
  );
}
