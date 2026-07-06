import { useState } from "react";
import SectionHeading from "../layout/SectionHeading";
import ClickableImage from "./ClickableImage";
import Lightbox from "./Lightbox";

export default function Gallery({
  images,
  eyebrow,
  title,
}: {
  images: string[];
  eyebrow: string;
  title: string;
}) {
  const [selected, setSelected] = useState<string | null>(null);

  if (images.length === 0) return null;

  return (
    <section>
      <SectionHeading eyebrow={eyebrow} title={title} />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((src) => (
          <ClickableImage
            key={src}
            src={src}
            alt=""
            onClick={() => setSelected(src)}
            className="aspect-square rounded-lg border border-neutral-200 transition-shadow hover:shadow-md hover:border-accent/40"
          />
        ))}
      </div>
      <Lightbox src={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
