"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import {
  FaReact,
  FaFlutter,
  FaPython,
  SiNextdotjs,
  SiTensorflow,
} from "@/components/ui/Icons";

import { personal } from "@/data";

import FloatingBadge from "@/components/ui/FloatingBadge";

export default function HeroImage() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="relative flex items-center justify-center"
    >
      {/* Background Glow */}

      <div className="absolute h-[560px] w-[560px] rounded-full bg-green-300/10 blur-[120px]" />

      {/* Decorative Orbit */}

      <div className="absolute h-[520px] w-[520px] rounded-full border-2 border-dashed border-green-200/60" />

      {/* React */}

      <FloatingBadge
        icon={<FaReact className="text-sky-500" />}
        label="React"
        className="-top-3 left-24"
      />

      {/* Next.js */}

      <FloatingBadge
        icon={<SiNextdotjs />}
        label="Next.js"
        className="top-20 -right-16"
      />

      {/* TensorFlow */}

      <FloatingBadge
        icon={<SiTensorflow className="text-orange-500" />}
        label="TensorFlow"
        className="top-1/2 -left-32 -translate-y-1/2"
      />

      {/* Flutter */}

      <FloatingBadge
        icon={<FaFlutter className="text-sky-500" />}
        label="Flutter"
        className="bottom-16 -left-12"
      />

      {/* Python */}

      <FloatingBadge
        icon={<FaPython className="text-yellow-500" />}
        label="Python"
        className="bottom-0 -right-8"
      />

      {/* Outer Ring */}

      <motion.div
        animate={{
          rotate: [0, 1.5, 0, -1.5, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative rounded-full border-[10px] border-green-200 p-3 shadow-[0_25px_80px_rgba(34,197,94,0.20)]"
      >
        {/* Inner Ring */}

        <div className="rounded-full border-[6px] border-white">
          <Image
            src={personal.profileImage}
            alt={personal.nickname}
            width={440}
            height={440}
            priority
            className="rounded-full object-cover"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}