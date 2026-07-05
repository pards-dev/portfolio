"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ReactNode } from "react";

type ContactButtonProps = {
  href: string;
  icon?: ReactNode;
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export default function ContactButton({
  href,
  icon,
  children,
  variant = "primary",
}: ContactButtonProps) {
  const primary =
    "bg-gradient-to-r from-green-700 to-green-600 text-white shadow-lg shadow-green-700/20 hover:from-green-800 hover:to-green-700";

  const secondary =
    "border border-green-700 bg-white text-green-700 hover:bg-green-50";

  return (
    <motion.div
      whileHover={{
        y: -3,
        scale: 1.02,
      }}
      whileTap={{
        scale: 0.98,
      }}
    >
      <Link
        href={href}
        className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold transition-all duration-300 ${
          variant === "primary" ? primary : secondary
        }`}
      >
        {icon}

        {children}
      </Link>
    </motion.div>
  );
}