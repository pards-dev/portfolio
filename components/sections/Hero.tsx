import { portfolio } from "@/data/portfolio";

export default function Hero() {
  return (
    <section className="flex min-h-[90vh] items-center bg-[#F8FAF5]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 py-20 md:grid-cols-2">

        {/* Left Side */}
        <div>

          <p className="text-lg font-semibold text-green-700">
            Hello, I'm
          </p>

          <h1 className="mt-2 text-6xl font-extrabold text-gray-900">
            {portfolio.name}
          </h1>

          <h2 className="mt-4 text-3xl font-semibold text-gray-700">
            {portfolio.title}
          </h2>

          <p className="mt-8 max-w-xl text-lg leading-8 text-gray-600">
            {portfolio.subtitle}
          </p>

          <div className="mt-10 flex gap-4">

            <button className="rounded-xl bg-green-700 px-6 py-3 font-medium text-white transition hover:bg-green-800">
              Download Resume
            </button>

            <button className="rounded-xl border border-green-700 px-6 py-3 font-medium text-green-700 transition hover:bg-green-50">
              View Projects
            </button>

          </div>

        </div>

        {/* Right Side */}
        <div className="flex justify-center">

          <img
            src="/images/profile.jpg"
            alt="Profile"
            className="h-96 w-96 rounded-full border-8 border-green-200 object-cover shadow-2xl"
          />

        </div>

      </div>
    </section>
  );
}