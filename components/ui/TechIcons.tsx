import type { IconType } from "react-icons";

import {
  FaGithub,
  FaPython,
  FaReact,
  FaFlutter,
} from "react-icons/fa6";

import {
  SiNextdotjs,
  SiTensorflow,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiFirebase,
  SiSupabase,
  SiGit,
  SiFigma,
  SiMysql,
  SiOpenjdk,
} from "react-icons/si";

import { Code2 } from "lucide-react";

export const techIcons: Record<string, IconType | typeof Code2> = {
  Java: SiOpenjdk,
  Python: FaPython,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  SQL: SiMysql,

  React: FaReact,
  "Next.js": SiNextdotjs,
  Flutter: FaFlutter,
  "React Native": FaReact,
  "Tailwind CSS": SiTailwindcss,

  Git: SiGit,
  GitHub: FaGithub,
  Firebase: SiFirebase,
  Supabase: SiSupabase,
  TensorFlow: SiTensorflow,
  Figma: SiFigma,

  "VS Code": Code2,
};