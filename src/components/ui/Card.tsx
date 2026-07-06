import type { ReactNode } from "react";

export default function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-lg border border-neutral-200 bg-white p-6 transition-shadow hover:shadow-md ${className}`}
    >
      {children}
    </div>
  );
}
