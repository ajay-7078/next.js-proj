"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const courseDropdown = [
  { label: "Web Development", href: "/courses/web-development" },
  { label: "UI/UX Design", href: "/courses/ui-ux-design" },
  { label: "Data Science", href: "/courses/data-science" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-sm h-16 flex items-center justify-center">

        {/* Desktop Links */}
        <ul className="hidden sm:flex items-center gap-1">

          {/* Home */}
          <li>
            <Link
              href="/"
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-colors duration-200
                ${pathname === "/" ? "text-indigo-600 bg-indigo-50" : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"}`}
            >
              Home
            </Link>
          </li>

          {/* Our Courses — Hover Dropdown */}
          <li className="relative group">
            <button
              className={`flex items-center gap-1 px-5 py-2 rounded-lg text-sm font-medium transition-colors duration-200
                ${pathname.startsWith("/courses") ? "text-indigo-600 bg-indigo-50" : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"}`}
            >
              Our Courses
              <svg
                className="w-3.5 h-3.5 mt-0.5 transition-transform duration-200 group-hover:rotate-180"
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-1.5
              opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0
              transition-all duration-200 ease-out">

              {/* Arrow tip */}
              <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-l border-t border-gray-100 rotate-45" />

              {courseDropdown.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors duration-150
                    ${pathname === item.href
                      ? "text-indigo-600 bg-indigo-50"
                      : "text-gray-600 hover:text-indigo-600 hover:bg-indigo-50"
                    }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-300 " />
                  {item.label}
                </Link>
              ))}
            </div>
          </li>

          {/* Contact Us */}
          <li>
            <Link
              href="/contact"
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-colors duration-200
                ${pathname === "/contact" ? "text-indigo-600 bg-indigo-50" : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"}`}
            >
              Contact Us
            </Link>
          </li>

        </ul>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="sm:hidden absolute right-4 flex flex-col gap-1.5 p-2 rounded-lg hover:bg-gray-100 transition"
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-0.5 bg-gray-700 rounded transition-transform duration-300 ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block w-5 h-0.5 bg-gray-700 rounded transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-0.5 bg-gray-700 rounded transition-transform duration-300 ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div className={`sm:hidden fixed top-16 left-0 right-0 z-40 bg-white border-b border-gray-100 flex flex-col gap-1 px-4 pb-4 pt-2 transition-all duration-300
        ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"}`}
      >
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors
            ${pathname === "/" ? "text-indigo-600 bg-indigo-50" : "text-gray-600 hover:text-indigo-600 hover:bg-indigo-50"}`}
        >
          Home
        </Link>

        {/* Mobile Courses Accordion */}
        <div>
          <button
            onClick={() => setMobileCoursesOpen(!mobileCoursesOpen)}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors
              ${pathname.startsWith("/courses") ? "text-indigo-600 bg-indigo-50" : "text-gray-600 hover:text-indigo-600 hover:bg-indigo-50"}`}
          >
            Our Courses
            <svg
              className={`w-4 h-4 transition-transform duration-200 ${mobileCoursesOpen ? "rotate-180" : ""}`}
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {mobileCoursesOpen && (
            <div className="mt-1 ml-4 flex flex-col gap-0.5 border-l-2 border-indigo-100 pl-3">
              {courseDropdown.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => { setMenuOpen(false); setMobileCoursesOpen(false); }}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                    ${pathname === item.href ? "text-indigo-600 bg-indigo-50" : "text-gray-500 hover:text-indigo-600 hover:bg-indigo-50"}`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        <Link
          href="/contact"
          onClick={() => setMenuOpen(false)}
          className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors
            ${pathname === "/contact" ? "text-indigo-600 bg-indigo-50" : "text-gray-600 hover:text-indigo-600 hover:bg-indigo-50"}`}
        >
          Contact Us
        </Link>
      </div>
    </>
  );
}