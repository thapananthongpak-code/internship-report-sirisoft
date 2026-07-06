import Container from "../components/layout/Container";
import Hero from "../components/home/Hero";
import SummaryStats from "../components/home/SummaryStats";
import CompanyInfo from "../components/home/CompanyInfo";
import CompanyLocation from "../components/home/CompanyLocation";
import CompanyGallery from "../components/home/CompanyGallery";
import MentorCard from "../components/home/MentorCard";
import WeekOverviewGrid from "../components/home/WeekOverviewGrid";
import EvaluationResults from "../components/home/EvaluationResults";
import Reveal from "../components/ui/Reveal";

export default function HomePage() {
  return (
    <Container className="flex flex-col gap-16 pb-24">
      <Hero />
      <Reveal>
        <SummaryStats />
      </Reveal>
      <Reveal>
        <CompanyInfo />
      </Reveal>
      <Reveal>
        <CompanyLocation />
      </Reveal>
      <Reveal>
        <CompanyGallery />
      </Reveal>
      <Reveal>
        <MentorCard />
      </Reveal>
      <Reveal>
        <WeekOverviewGrid />
      </Reveal>
      <Reveal>
        <EvaluationResults />
      </Reveal>
    </Container>
  );
}
