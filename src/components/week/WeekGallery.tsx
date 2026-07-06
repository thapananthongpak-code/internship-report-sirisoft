import Gallery from "../ui/Gallery";

export default function WeekGallery({ images }: { images: string[] }) {
  return <Gallery images={images} eyebrow="บรรยากาศการทำงาน" title="ภาพประกอบ" />;
}
