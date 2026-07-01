import { projects } from "@/data";

import Container from "@/components/ui/Container";
import ProjectCard from "@/components/ui/ProjectCard";
import SectionTitle from "@/components/ui/SectionTitle";

export default function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="bg-white py-28"
    >
      <Container>
        <SectionTitle
          eyebrow="Featured Projects"
          title="Projects I'm Proud Of"
          description="A selection of projects that demonstrate my experience in software development, artificial intelligence, and modern web technologies."
        />

        <div className="space-y-20">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              reverse={index % 2 === 1}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}