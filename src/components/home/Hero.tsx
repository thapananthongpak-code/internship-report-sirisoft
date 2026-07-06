import { useState } from "react";
import { student, company } from "../../data/profile";
import ClickableImage from "../ui/ClickableImage";
import Lightbox from "../ui/Lightbox";

export default function Hero() {
  const [zoomed, setZoomed] = useState(false);

  return (
    <section className="animate-fade-up flex flex-col items-center gap-6 py-16 text-center sm:py-24">
      <div className="relative">
        <span className="animate-glow-pulse absolute inset-0 -z-10 rounded-full bg-linear-to-br from-accent to-accent-light blur-xl" />
        <ClickableImage
          src={student.photo}
          alt={student.name}
          onClick={() => setZoomed(true)}
          className="h-32 w-32 rounded-full border-2 border-accent/30 shadow-sm sm:h-40 sm:w-40"
        />
      </div>
      <div>
        <p className="text-sm font-medium uppercase tracking-widest text-accent">
          รายงานผลการฝึกงาน
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-neutral-900 sm:text-4xl">
          {student.name}
        </h1>
        <p className="mt-2 text-neutral-500">
          รหัสนักศึกษา {student.studentId} · {student.universityShort}
        </p>
        <p className="mt-1 text-neutral-500">
          ฝึกงานตำแหน่ง {company.position} ที่ {company.name}
        </p>
      </div>
      <Lightbox src={zoomed ? student.photo : null} alt={student.name} onClose={() => setZoomed(false)} />
    </section>
  );
}
