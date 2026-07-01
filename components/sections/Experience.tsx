import { experience } from "@/data";

import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import TimelineCard from "@/components/ui/TimelineCard";

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#F8FAF5] py-28"
    >
      <Container>
        <SectionTitle
          eyebrow="Experience"
          title="My Journey"
          description="My academic and professional experiences that shaped my software development skills."
        />

        <div className="space-y-20">
          {experience.map((item) => (
            <TimelineCard
              key={item.id}
              year={item.year}
              title={item.title}
              role={item.role}
              description={item.description}
              achievements={item.achievements}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}