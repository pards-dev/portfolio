import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

import { projects } from "@/data";
import type { Project } from "@/types/project";

import {
  ArrowLeft,
  ExternalLink,
  FaGithub,
} from "@/components/ui/Icons";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const project: Project | undefined = projects.find(
    (project) => project.id === id
  );

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#F8FAF5]">
      <div className="mx-auto max-w-7xl px-6 py-20">
        {/* Back */}

        <Link
          href="/"
          className="group inline-flex items-center gap-2 text-green-700 transition-all hover:gap-3"
        >
          <ArrowLeft
            size={18}
            className="transition-transform group-hover:-translate-x-1"
          />

          Back to Portfolio
        </Link>

        {/* Hero */}

        <div className="mt-14 grid items-center gap-16 lg:grid-cols-2">
          {/* Left */}

          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`rounded-full px-4 py-1 text-sm font-semibold ${
                  project.category === "Thesis Project"
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-blue-100 text-blue-700"
                }`}
              >
                {project.category}
              </span>

              <span className="rounded-full border border-green-200 px-4 py-1 text-sm text-slate-600">
                {project.year}
              </span>
            </div>

            <h1 className="mt-8 text-5xl font-black leading-tight text-slate-900 lg:text-6xl">
              {project.title}
            </h1>

            <p className="mt-5 text-2xl font-medium text-green-700">
              {project.subtitle}
            </p>

            <p className="mt-8 max-w-xl leading-8 text-slate-600">
              {project.description}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-black"
                >
                  <FaGithub size={18} />
                  GitHub
                </a>
              )}

              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-green-700 px-5 py-3 font-medium text-green-700 transition-all duration-300 hover:-translate-y-1 hover:bg-green-50"
                >
                  <ExternalLink size={18} />
                  Live Demo
                </a>
              )}
            </div>
          </div>

          {/* Right */}

          <div className="relative h-[500px] overflow-hidden rounded-3xl border border-green-100 bg-white shadow-xl">
            <Image
              src={project.images[0]}
              alt={project.title}
              fill
              priority
              sizes="(max-width:1024px)100vw,50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Information */}

        <section className="mt-24 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-green-700">
              Platform
            </h3>

            <p className="mt-3 text-slate-700">
              {project.platform}
            </p>
          </div>

          <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-green-700">
              Status
            </h3>

            <p className="mt-3 text-slate-700">
              {project.status}
            </p>
          </div>

          <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-green-700">
              Duration
            </h3>

            <p className="mt-3 text-slate-700">
              {project.duration}
            </p>
          </div>
        </section>

        {/* Overview */}

        <section className="mt-24">
          <h2 className="text-3xl font-bold text-slate-900">
            Project Overview
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            {project.overview}
          </p>
        </section>

        {/* Problem */}

        <section className="mt-20">
          <h2 className="text-3xl font-bold text-slate-900">
            The Problem
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            {project.problem}
          </p>
        </section>

        {/* Solution */}

        <section className="mt-20">
          <h2 className="text-3xl font-bold text-slate-900">
            The Solution
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            {project.solution}
          </p>
        </section>

        {/* Highlights */}

        <section className="mt-24">
          <h2 className="text-3xl font-bold text-slate-900">
            Key Features
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {project.highlights.map((item) => (
              <div
                key={item}
                className="rounded-xl border border-green-100 bg-green-50 p-5 text-green-700 transition hover:-translate-y-1 hover:shadow-md"
              >
                ✓ {item}
              </div>
            ))}
          </div>
        </section>

        {/* Technologies */}

        <section className="mt-24">
          <h2 className="text-3xl font-bold text-slate-900">
            Technology Stack
          </h2>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-gray-200 bg-white px-5 py-3 text-sm font-medium text-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Development */}

        <section className="mt-24">
          <h2 className="text-3xl font-bold text-slate-900">
            Development Process
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            {project.development}
          </p>
        </section>

        {/* Lessons */}

        <section className="mt-24">
          <h2 className="text-3xl font-bold text-slate-900">
            Lessons Learned
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            {project.lessons}
          </p>
        </section>
      </div>
    </main>
  );
}