import { skills } from "@/data";

import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import SkillCard from "@/components/ui/SkillCard";

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#F8FAF5] py-28"
    >
      <Container>
        <SectionTitle
          eyebrow="Technical Skills"
          title="Technologies I Work With"
          description="The programming languages, frameworks, and tools I use to design, build, and deploy modern software solutions."
        />

        {/* Programming Languages */}

        <div className="mt-20">
          <h3 className="mb-8 text-3xl font-bold text-green-700">
            Programming Languages
          </h3>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skills.languages.map((skill) => (
              <SkillCard
                key={skill}
                name={skill}
              />
            ))}
          </div>
        </div>

        {/* Frameworks */}

        <div className="mt-20">
          <h3 className="mb-8 text-3xl font-bold text-green-700">
            Frameworks & Libraries
          </h3>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skills.frameworks.map((skill) => (
              <SkillCard
                key={skill}
                name={skill}
              />
            ))}
          </div>
        </div>

        {/* Tools */}

        <div className="mt-20">
          <h3 className="mb-8 text-3xl font-bold text-green-700">
            Tools & Platforms
          </h3>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skills.tools.map((skill) => (
              <SkillCard
                key={skill}
                name={skill}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}