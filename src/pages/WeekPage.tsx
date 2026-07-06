import { useParams } from "react-router-dom";
import Container from "../components/layout/Container";
import WeekHeader from "../components/week/WeekHeader";
import WeekSummary from "../components/week/WeekSummary";
import DayTable from "../components/week/DayTable";
import WeekGallery from "../components/week/WeekGallery";
import WeekPager from "../components/week/WeekPager";
import Reveal from "../components/ui/Reveal";
import { getWeek } from "../data/weeks";

export default function WeekPage() {
  const { weekNumber } = useParams<{ weekNumber: string }>();
  const week = getWeek(Number(weekNumber));

  if (!week) {
    return (
      <Container className="py-24 text-center text-neutral-400">ไม่พบข้อมูลสัปดาห์นี้</Container>
    );
  }

  return (
    <Container className="flex flex-col gap-16 pb-24">
      <Reveal>
        <WeekHeader week={week} />
      </Reveal>
      <Reveal>
        <WeekSummary summary={week.summary} />
      </Reveal>
      <Reveal>
        <DayTable days={week.days} />
      </Reveal>
      <Reveal>
        <WeekGallery images={week.images} />
      </Reveal>
      <WeekPager weekNumber={week.weekNumber} />
    </Container>
  );
}
