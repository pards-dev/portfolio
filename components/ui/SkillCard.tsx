"use client";

import { motion } from "framer-motion";

import { techIcons } from "@/components/ui/TechIcons";

type SkillCardProps = {
  name: string;
};

const getCategory = (name: string) => {
  switch (name) {
    case "Java":
    case "Python":
    case "JavaScript":
    case "TypeScript":
    case "SQL":
      return "Programming Language";

    case "React":
      return "JavaScript Library";

    case "Next.js":
    case "Flutter":
    case "React Native":
      return "Framework";

    case "Tailwind CSS":
      return "CSS Framework";

    case "Git":
    case "GitHub":
    case "Firebase":
    case "Supabase":
    case "VS Code":
    case "Figma":
      return "Development Tool";

    case "TensorFlow":
      return "Machine Learning";

    default:
      return "Technology";
  }
};

export default function SkillCard({
  name,
}: SkillCardProps) {
  const Icon = techIcons[name];

  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{
        duration: 0.25,
      }}
      className="
        group
        rounded-3xl
        border
        border-gray-200
        bg-white
        p-8
        shadow-sm
        transition-all
        duration-300
        hover:border-green-500
        hover:shadow-xl
      "
    >
      <div
        className="
          flex
          h-16
          w-16
          items-center
          justify-center
          rounded-2xl
          bg-green-50
          text-green-600
          transition-all
          duration-300
          group-hover:bg-green-600
          group-hover:text-white
        "
      >
        {Icon && <Icon size={34} />}
      </div>

      <h3 className="mt-8 text-xl font-bold text-slate-900">
        {name}
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        {getCategory(name)}
      </p>
    </motion.div>
  );
}