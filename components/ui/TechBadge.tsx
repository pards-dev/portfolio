import { ReactNode } from "react";

type TechBadgeProps = {
  icon?: ReactNode;
  children: ReactNode;
};

export default function TechBadge({
  icon,
  children,
}: TechBadgeProps) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-medium text-green-700 transition hover:border-green-400 hover:bg-green-100">
      {icon}

      {children}
    </div>
  );
}