"use client";

import { motion } from "framer-motion";

import {
  Mail,
  FaGithub,
  FaLinkedin,
} from "@/components/ui/Icons";

import { personal, social } from "@/data";

export default function HeroSocial() {
  const socials = [
    {
      href: social.github,
      icon: <FaGithub size={22} />,
      label: "GitHub",
    },
    {
      href: social.linkedin,
      icon: <FaLinkedin size={22} />,
      label: "LinkedIn",
    },
    {
      href: `mailto:${personal.email}`,
      icon: <Mail size={22} />,
      label: "Email",
    },
  ];

  return (
    <div className="flex items-center gap-4">
      {socials.map((item) => (
        <motion.a
          key={item.label}
          href={item.href}
          target={item.href.startsWith("http") ? "_blank" : undefined}
          rel={
            item.href.startsWith("http")
              ? "noopener noreferrer"
              : undefined
          }
          whileHover={{ y: -5, scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 bg-white text-slate-700 shadow-sm transition hover:border-green-600 hover:bg-green-600 hover:text-white"
        >
          {item.icon}
        </motion.a>
      ))}
    </div>
  );
}