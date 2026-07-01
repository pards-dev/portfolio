"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#");

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 30);

      let current = "#";

      navLinks.forEach((link) => {
        if (link.href === "#") return;

        const section = document.querySelector(link.href);

        if (!section) return;

        const top = (section as HTMLElement).offsetTop - 120;

        if (window.scrollY >= top) {
          current = link.href;
        }
      });

      if (window.scrollY < 100) {
        current = "#";
      }

      setActiveSection(current);
    };

    onScroll();

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "border-b border-gray-200/70 bg-white/80 backdrop-blur-xl shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-3 text-3xl font-extrabold text-green-700"
          onClick={closeMenu}
        >
          🌿
          <span>Pards.dev</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`group relative pb-1 font-medium transition-colors duration-300 ${
                activeSection === link.href
                  ? "text-green-700"
                  : "text-slate-700 hover:text-green-700"
              }`}
            >
              {link.name}

              <span
                className={`absolute bottom-0 left-0 h-[2px] bg-green-700 transition-all duration-300 ${
                  activeSection === link.href
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />
            </a>
          ))}
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-3">

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-xl bg-green-700 px-5 py-2 font-medium text-white transition hover:bg-green-800 md:block"
          >
            Resume
          </a>

          {/* Theme Button (placeholder) */}
          <button
            aria-label="Toggle Theme"
            className="rounded-xl border border-gray-300 bg-white p-2 transition hover:bg-gray-100"
          >
            🌙
          </button>

          {/* Mobile Menu Button */}
          <button
            aria-label="Open Menu"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-xl border border-gray-300 bg-white p-2 transition hover:bg-gray-100 md:hidden"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          mobileOpen
            ? "max-h-96 border-t border-gray-200 bg-white"
            : "max-h-0"
        }`}
      >
        <nav className="flex flex-col p-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={closeMenu}
              className={`rounded-lg px-4 py-3 transition ${
                activeSection === link.href
                  ? "bg-green-100 font-semibold text-green-700"
                  : "text-slate-700 hover:bg-green-50 hover:text-green-700"
              }`}
            >
              {link.name}
            </a>
          ))}

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="mt-4 rounded-lg bg-green-700 px-4 py-3 text-center font-medium text-white hover:bg-green-800"
          >
            Download Resume
          </a>
        </nav>
      </div>
    </header>
  );
}