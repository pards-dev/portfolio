import Image from "next/image";

type ProjectHeroProps = {
  title: string;
  subtitle: string;
  category: string;
  year: string;
  image: string;
};

export default function ProjectHero({
  title,
  subtitle,
  category,
  year,
  image,
}: ProjectHeroProps) {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left */}

          <div>
            <div className="flex flex-wrap gap-3">
              <span className="rounded-full bg-green-100 px-4 py-1 text-sm font-semibold text-green-700">
                {category}
              </span>

              <span className="rounded-full border border-green-200 px-4 py-1 text-sm text-slate-600">
                {year}
              </span>
            </div>

            <h1 className="mt-8 text-5xl font-black text-slate-900 lg:text-6xl">
              {title}
            </h1>

            <p className="mt-4 text-2xl font-medium text-green-700">
              {subtitle}
            </p>
          </div>

          {/* Right */}

          <div className="relative h-[420px] overflow-hidden rounded-3xl bg-green-50 shadow-xl">
            <Image
              src={image}
              alt={title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}