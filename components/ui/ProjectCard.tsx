"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

import type { Project } from "@/types/project";

import {
  ArrowRight,
  ExternalLink,
  FaGithub,
} from "@/components/ui/Icons";

import Card from "@/components/ui/Card";

type ProjectCardProps = {
  project: Project;
  reverse?: boolean;
};

export default function ProjectCard({
  project,
  reverse = false,
}: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
    >
      <Card className="overflow-hidden p-0">
        <div
          className={`grid items-center gap-10 lg:grid-cols-2 ${
            reverse ? "lg:[&>*:first-child]:order-2" : ""
          }`}
        >
          {/* Image */}

          <div className="group relative h-[420px] overflow-hidden bg-green-50">
            <Image
              src={project.images[0]}
              alt={project.title}
              fill
              priority={false}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          {/* Content */}

          <div className="p-10">
            {/* Category & Year */}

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

            {/* Title */}

            <h2 className="mt-6 text-4xl font-bold text-slate-900">
              {project.title}
            </h2>

            {/* Subtitle */}

            <p className="mt-2 text-lg font-medium text-green-700">
              {project.subtitle}
            </p>

            {/* Description */}

            <p className="mt-6 leading-8 text-slate-600">
              {project.description}
            </p>

            {/* Highlights */}

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {project.highlights.map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-green-100 bg-green-50 p-4 text-sm font-medium text-green-700 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  ✓ {item}
                </div>
              ))}
            </div>

            {/* Technologies */}

            <div className="mt-8 flex flex-wrap gap-3">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-slate-700 transition-all duration-300 hover:border-green-500 hover:bg-green-50 hover:text-green-700"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Actions */}

            <div className="mt-10 flex flex-wrap items-center gap-4">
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

              <Link
                href={`/projects/${project.id}`}
                className="group inline-flex items-center gap-2 font-semibold text-green-700 transition-all duration-300"
              >
                View Details

                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}