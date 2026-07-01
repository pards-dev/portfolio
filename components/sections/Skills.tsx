import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import SkillCard from "@/components/ui/SkillCard";

import { skills } from "@/data";

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#F8FAF5] py-28"
    >
      <Container>
        <SectionTitle
          eyebrow="Technical Skills"
          title="Technologies I Use"
          description="A collection of programming languages, frameworks, and tools I use to build modern applications."
        />

        {/* Programming Languages */}

        <div className="mb-16">
          <h3 className="mb-8 text-2xl font-bold text-green-700">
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

        <div className="mb-16">
          <h3 className="mb-8 text-2xl font-bold text-green-700">
            Frameworks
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

        <div>
          <h3 className="mb-8 text-2xl font-bold text-green-700">
            Tools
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