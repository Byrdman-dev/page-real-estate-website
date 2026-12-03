"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { withBasePath } from "../lib/basePath";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function normalizePath(path) {
  return path.replace(/\/$/, "") || "/";
}

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="border-accent-top relative z-10 bg-gradient-to-br from-slate-50 via-white to-gray-50 shadow-xl border-b border-silver-light">
      <div className="max-w-6xl mx-auto px-4 py-4 sm:px-6 sm:py-6">
        {/* Main header content - centered layout */}
        <div className="flex flex-col items-center text-center space-y-3 sm:space-y-4">
          {/* Logo */}
          <Link href="/" className="transform hover:scale-105 transition-all duration-300 hover:drop-shadow-lg">
            {/* Round badge: purple outer ring, silver inner ring, white center */}
            <div className="rounded-full border-[6px] sm:border-8 border-brand bg-silver p-1 sm:p-1.5 shadow-lg">
              <div className="w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full bg-white flex items-center justify-center">
                <Image
                  src={withBasePath("/logo.png")}
                  alt="Page Real Estate Logo"
                  width={240}
                  height={120}
                  className="w-[72%] h-auto"
                />
              </div>
            </div>
          </Link>
          <a
            href="tel:+13376603672"
            className="text-xl sm:text-2xl md:text-3xl font-semibold text-brand hover:text-brand-dark transition-colors duration-300 tracking-wide"
          >
            337-660-3672
          </a>
          <p className="font-bold text-lg sm:text-xl md:text-2xl text-gray-700 tracking-wide">
            "Let Me Do Your Homework"
          </p>

          {/* Navigation */}
          <nav className="flex flex-wrap justify-center gap-2 sm:gap-4 md:gap-6 pt-2">
            {navLinks.map(({ href, label }) => {
              const isActive = normalizePath(pathname) === normalizePath(href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={`px-4 py-2 sm:px-6 sm:py-2.5 md:px-8 md:py-3 rounded-full font-serif font-medium text-sm sm:text-base md:text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 border-2 ${
                    isActive
                      ? "bg-brand-dark text-white border-white"
                      : "bg-brand hover:bg-brand-dark text-white border-brand hover:border-brand-dark"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
