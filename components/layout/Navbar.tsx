export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <a
          href="#"
          className="text-2xl font-bold text-green-700"
        >
          Pards.dev
        </a>

        {/* Navigation */}
        <ul className="hidden items-center gap-8 text-gray-700 md:flex">
          <li>
            <a href="#" className="transition hover:text-green-700">
              Home
            </a>
          </li>

          <li>
            <a href="#about" className="transition hover:text-green-700">
              About
            </a>
          </li>

          <li>
            <a href="#skills" className="transition hover:text-green-700">
              Skills
            </a>
          </li>

          <li>
            <a href="#projects" className="transition hover:text-green-700">
              Projects
            </a>
          </li>

          <li>
            <a href="#contact" className="transition hover:text-green-700">
              Contact
            </a>
          </li>
        </ul>

        {/* Placeholder Theme Button */}
        <button className="rounded-lg border border-gray-300 px-4 py-2 transition hover:bg-gray-100">
          🌙
        </button>

      </div>
    </nav>
  );
}