"use client";

import { motion } from "framer-motion";

import {
  Download,
  Rocket,
} from "@/components/ui/Icons";

import { personal, contact } from "@/data";
import HeroButton from "@/components/ui/HeroButton";
import HeroSocial from "@/components/ui/HeroSocial";

export default function HeroContent() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7 }}
      className="flex flex-col"
    >
      <span className="inline-flex w-fit items-center rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
        👋 Hello, I'm
      </span>

      <h1 className="mt-8 text-5xl font-black leading-[0.9] text-slate-900 md:text-7xl">
        {personal.firstName}
        <br />
        <span className="text-green-700">
          {personal.lastName}
        </span>
      </h1>

      <h2 className="mt-6 text-2xl font-bold text-slate-700 md:text-3xl">
        {personal.title}
      </h2>

      <div className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-semibold text-green-700">
        <span className="h-2.5 w-2.5 rounded-full bg-green-500"></span>

        {contact.availability}
      </div>

      <p className="mt-8 max-w-lg text-lg leading-8 text-slate-600">
        {personal.subtitle}
      </p>

      <div className="mt-10 flex flex-wrap gap-4">
        <HeroButton
          href={personal.resume}
          icon={<Download size={20} />}
        >
          Download Resume
        </HeroButton>

        <HeroButton
          href="#projects"
          variant="secondary"
          icon={<Rocket size={20} />}
        >
          View Projects
        </HeroButton>
      </div>

      <div className="mt-10">
        <HeroSocial />
      </div>
    </motion.div>
  );
}