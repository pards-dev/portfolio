import { ReactNode } from "react";

type FloatingBadgeProps = {
  icon: ReactNode;
  label: string;
  className?: string;
};

export default function FloatingBadge({
  icon,
  label,
  className = "",
}: FloatingBadgeProps) {
  return (
    <div
      className={`
        absolute
        flex
        items-center
        gap-2
        rounded-full
        border
        border-green-100
        bg-white/90
        px-4
        py-2
        shadow-lg
        backdrop-blur-md
        transition-all
        duration-300
        hover:-translate-y-1
        hover:scale-105
        hover:shadow-xl
        ${className}
      `}
    >
      <span className="text-lg">{icon}</span>

      <span className="text-sm font-semibold text-slate-700">
        {label}
      </span>
    </div>
  );
}