type SectionTitleProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export default function SectionTitle({
  eyebrow,
  title,
  description,
}: SectionTitleProps) {
  return (
    <div className="mb-16 text-center">
      <p className="font-semibold uppercase tracking-[0.3em] text-green-700">
        {eyebrow}
      </p>

      <h2 className="mt-3 text-4xl font-bold text-gray-900">
        {title}
      </h2>

      {description && (
        <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
          {description}
        </p>
      )}
    </div>
  );
}