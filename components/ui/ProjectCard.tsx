import Image from "next/image";
import Badge from "./Badge";

type Project = {
  title: string;
  description: string;
  technologies: string[];
  image: string;
  github: string;
  demo: string;
};

type Props = {
  project: Project;
  reverse?: boolean;
};

export default function ProjectCard({
  project,
  reverse = false,
}: Props) {
  return (
    <div
      className={`grid items-center gap-12 rounded-3xl border border-green-100 bg-white p-8 shadow-sm transition hover:shadow-xl md:grid-cols-2 ${
        reverse ? "md:[&>*:first-child]:order-2" : ""
      }`}
    >
      <div>
        <Image
          src={project.image}
          alt={project.title}
          width={700}
          height={450}
          className="rounded-2xl object-cover"
        />
      </div>

      <div>
        <h3 className="text-3xl font-bold text-slate-900">
          {project.title}
        </h3>

        <p className="mt-5 leading-8 text-slate-600">
          {project.description}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {project.technologies.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>

        <div className="mt-10 flex gap-4">
          <button className="rounded-xl bg-green-700 px-6 py-3 font-medium text-white transition hover:bg-green-800">
            GitHub
          </button>

          <button className="rounded-xl border border-green-700 px-6 py-3 font-medium text-green-700 transition hover:bg-green-50">
            Case Study
          </button>
        </div>
      </div>
    </div>
  );
}