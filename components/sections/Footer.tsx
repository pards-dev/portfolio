"use client";

import Link from "next/link";

import {
  FaGithub,
  FaLinkedin,
  Mail,
} from "@/components/ui/Icons";

import {
  personal,
  social,
} from "@/data";

import Container from "@/components/ui/Container";

const navigation = [
  {
    name: "Home",
    href: "#home",
  },
  {
    name: "About",
    href: "#about",
  },
  {
    name: "Skills",
    href: "#skills",
  },
  {
    name: "Projects",
    href: "#projects",
  },
  {
    name: "Experience",
    href: "#experience",
  },
  {
    name: "Contact",
    href: "#contact",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-green-100 bg-white">
      <Container>
        <div className="grid gap-12 py-16 md:grid-cols-3">
          {/* Brand */}

          <div>
            <h2 className="text-3xl font-black text-slate-900">
              {personal.firstName}
              <span className="text-green-700">.</span>
            </h2>

            <p className="mt-4 max-w-sm leading-7 text-slate-600">
              Software developer passionate about building modern web
              applications, mobile applications, and AI-powered solutions with
              clean design and meaningful user experiences.
            </p>
          </div>

          {/* Navigation */}

          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              Navigation
            </h3>

            <ul className="mt-5 space-y-3">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-slate-600 transition hover:text-green-700"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}

          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              Connect
            </h3>

            <div className="mt-5 flex gap-4">
              <a
                href={social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-gray-200 p-3 transition hover:border-green-600 hover:bg-green-600 hover:text-white"
              >
                <FaGithub size={20} />
              </a>

              <a
                href={social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-gray-200 p-3 transition hover:border-green-600 hover:bg-green-600 hover:text-white"
              >
                <FaLinkedin size={20} />
              </a>

              <a
                href={`mailto:${personal.email}`}
                className="rounded-xl border border-gray-200 p-3 transition hover:border-green-600 hover:bg-green-600 hover:text-white"
              >
                <Mail size={20} />
              </a>
            </div>

            <p className="mt-6 text-sm text-slate-500">
              {personal.email}
            </p>

            <p className="mt-2 text-sm text-slate-500">
              {personal.location}
            </p>
          </div>
        </div>

        {/* Bottom */}

        <div className="flex flex-col items-center justify-between gap-4 border-t border-green-100 py-8 text-sm text-slate-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} {personal.firstName}{" "}
            {personal.lastName}. All rights reserved.
          </p>

          <p>
            Built with Next.js, TypeScript, Tailwind CSS & Framer Motion.
          </p>
        </div>
      </Container>
    </footer>
  );
}