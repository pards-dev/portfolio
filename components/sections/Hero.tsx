import Image from "next/image";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

import { personal, social } from "@/data";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F8FAF5] py-24">
      {/* Background Glow */}
      <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-green-200/30 blur-3xl"></div>

      <Container>
        <div className="grid min-h-[85vh] items-center gap-16 md:grid-cols-2">
          {/* LEFT */}
          <div>
            <span className="inline-flex rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
              👋 Hello, I'm
            </span>

            <h1 className="mt-6 text-6xl font-extrabold leading-tight text-slate-900 lg:text-7xl">
              {personal.nickname}
            </h1>

            <h2 className="mt-5 text-3xl font-semibold text-green-700">
              {personal.title}
            </h2>

            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-600">
              {personal.subtitle}
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href={personal.resume}>
                Download Resume
              </Button>

              <Button href="#projects" variant="secondary">
                View Projects
              </Button>
            </div>

            {/* Social Icons */}
            <div className="mt-10 flex items-center gap-4">
              <a
                href={social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded-full border border-gray-300 p-3 text-slate-700 transition hover:border-green-700 hover:bg-green-100 hover:text-green-700"
              >
                <FaGithub size={22} />
              </a>

              <a
                href={social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-full border border-gray-300 p-3 text-slate-700 transition hover:border-green-700 hover:bg-green-100 hover:text-green-700"
              >
                <FaLinkedin size={22} />
              </a>

              <a
                href={`mailto:${personal.email}`}
                aria-label="Email"
                className="rounded-full border border-gray-300 p-3 text-slate-700 transition hover:border-green-700 hover:bg-green-100 hover:text-green-700"
              >
                <Mail size={22} />
              </a>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative flex justify-center">
            {/* Glow */}
            <div className="absolute h-[430px] w-[430px] rounded-full bg-green-300/20 blur-3xl"></div>

            <Image
              src={personal.profileImage}
              alt={personal.nickname}
              width={420}
              height={420}
              priority
              className="relative rounded-full border-8 border-green-200 object-cover shadow-[0_20px_80px_rgba(34,197,94,0.25)]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}