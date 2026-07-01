import Image from "next/image";

import { personal, about, skills } from "@/data";

import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Badge from "@/components/ui/Badge";

export default function About() {
  return (
    <section
      id="about"
      className="bg-white py-28"
    >
      <Container>
        <SectionTitle
          eyebrow="About Me"
          title={about.heading}
          description="A glimpse into who I am, what I studied, and what I enjoy building."
        />

        <div className="grid items-center gap-20 md:grid-cols-2">
          {/* LEFT */}

          <div className="flex justify-center">
            <Image
              src={personal.profileImage}
              alt={personal.nickname}
              width={420}
              height={420}
              className="rounded-3xl border-4 border-green-100 shadow-xl"
            />
          </div>

          {/* RIGHT */}

          <div>
            <h3 className="text-3xl font-bold text-slate-900">
              Hi, I'm {personal.firstName}.
            </h3>

            <p className="mt-6 leading-8 text-slate-600">
              {about.description}
            </p>

            {/* Education */}

            <div className="mt-10 rounded-2xl border border-gray-200 p-6">
              <h4 className="text-xl font-semibold text-green-700">
                🎓 Education
              </h4>

              <p className="mt-3 font-semibold text-slate-800">
                {about.education.degree}
              </p>

              <p className="text-slate-600">
                {about.education.school}
              </p>

              <p className="text-sm text-slate-500">
                {about.education.year}
              </p>
            </div>

            {/* Location */}

            <div className="mt-6 rounded-2xl border border-gray-200 p-6">
              <h4 className="text-xl font-semibold text-green-700">
                📍 Location
              </h4>

              <p className="mt-3 text-slate-600">
                {personal.location}
              </p>
            </div>

            {/* Interests */}

            <div className="mt-8">
              <h4 className="mb-4 text-xl font-semibold text-green-700">
                Interests
              </h4>

              <div className="flex flex-wrap gap-3">
                {about.interests.map((interest) => (
                  <Badge key={interest}>
                    {interest}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Favorite Technologies */}

            <div className="mt-10">
              <h4 className="mb-4 text-xl font-semibold text-green-700">
                Favorite Technologies
              </h4>

              <div className="flex flex-wrap gap-3">
                {skills.frameworks.map((skill) => (
                  <Badge key={skill}>
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}