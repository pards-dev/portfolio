type StatusBadgeProps = {
  children: React.ReactNode;
};

export default function StatusBadge({
  children,
}: StatusBadgeProps) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
      <span className="h-2 w-2 rounded-full bg-green-600"></span>

      {children}
    </div>
  );
}