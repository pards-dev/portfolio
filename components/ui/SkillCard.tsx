type SkillCardProps = {
  name: string;
};

export default function SkillCard({ name }: SkillCardProps) {
  return (
    <div className="group rounded-2xl border border-green-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-300 hover:shadow-xl">
      <h3 className="text-center text-lg font-semibold text-slate-800 transition-colors group-hover:text-green-700">
        {name}
      </h3>
    </div>
  );
}