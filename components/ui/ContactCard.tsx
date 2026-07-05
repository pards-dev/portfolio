type ContactCardProps = {
  icon: React.ReactNode;
  title: string;
  value: string;
};

export default function ContactCard({
  icon,
  title,
  value,
}: ContactCardProps) {
  return (
    <div
      className="
        rounded-2xl
        border
        border-green-100
        bg-white
        p-6
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-lg
      "
    >
      <div className="mb-4 text-green-700">
        {icon}
      </div>

      <h3 className="text-lg font-semibold text-slate-900">
        {title}
      </h3>

      <p className="mt-2 text-slate-600">
        {value}
      </p>
    </div>
  );
}