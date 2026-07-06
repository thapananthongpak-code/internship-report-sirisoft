import { useState } from "react";
import { mentors } from "../../data/profile";
import SectionHeading from "../layout/SectionHeading";
import ClickableImage from "../ui/ClickableImage";
import Lightbox from "../ui/Lightbox";

export default function MentorCard() {
  const [zoomed, setZoomed] = useState(false);
  const photo = mentors[0].photo;
  const alt = "พี่เลี้ยงและทีมงาน Sirisoft";

  return (
    <section>
      <SectionHeading eyebrow="พี่เลี้ยง" title="พี่เลี้ยงที่ดูแลการฝึกงาน" />
      <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white transition-shadow hover:shadow-md">
        <ClickableImage
          src={photo}
          alt={alt}
          onClick={() => setZoomed(true)}
          className="h-56 w-full sm:h-72"
        />
        <div className="grid divide-y divide-neutral-100 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          {mentors.map((person) => (
            <div key={person.name} className="p-6">
              <p className="font-semibold text-neutral-900">
                {person.name} <span className="text-neutral-400">({person.nickname})</span>
              </p>
              <p className="mt-1 text-neutral-600">{person.position}</p>
            </div>
          ))}
        </div>
      </div>
      <Lightbox src={zoomed ? photo : null} alt={alt} onClose={() => setZoomed(false)} />
    </section>
  );
}
