import Link from "next/link";
import { ReactNode } from "react";
import { motion } from "framer-motion";

type HeroButtonProps = {
  href: string;
  children: ReactNode;
  icon?: ReactNode;
  variant?: "primary" | "secondary";
};

export default function HeroButton({
  href,
  children,
  icon,
  variant = "primary",
}: HeroButtonProps) {
  const primary =
    "bg-green-700 text-white hover:bg-green-800 shadow-lg shadow-green-700/20";

  const secondary =
    "border border-green-700 text-green-700 bg-white hover:bg-green-50";

  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
    >
      <Link
        href={href}
        className={`
          inline-flex
          items-center
          gap-2
          rounded-xl
          px-6
          py-3
          font-semibold
          transition-all
          duration-300
          ${
            variant === "primary"
              ? primary
              : secondary
          }
        `}
      >
        {icon}

        {children}
      </Link>
    </motion.div>
  );
}