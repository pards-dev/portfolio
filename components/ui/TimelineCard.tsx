type TimelineProps = {
  year: string;
  title: string;
  role: string;
  description: string;
  achievements: string[];
};

export default function TimelineCard({
  year,
  title,
  role,
  description,
  achievements,
}: TimelineProps) {
  return (
    <div className="relative border-l-4 border-green-600 pl-8">

      <div className="absolute -left-[11px] top-2 h-5 w-5 rounded-full bg-green-600"></div>

      <p className="text-sm font-semibold uppercase tracking-wider text-green-700">
        {year}
      </p>

      <h3 className="mt-2 text-3xl font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-2 text-lg font-semibold text-green-700">
        {role}
      </p>

      <p className="mt-5 leading-8 text-slate-600">
        {description}
      </p>

      <ul className="mt-6 space-y-3">

        {achievements.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3"
          >
            <span className="mt-1 h-2 w-2 rounded-full bg-green-600"></span>

            <span className="text-slate-700">
              {item}
            </span>

          </li>
        ))}

      </ul>

    </div>
  );
}