"use client";

import { useEffect, useState } from "react";

export default function Navbar() {

  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        threshold: 0.6,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const linkClass = (section) =>
    `cursor-pointer transition ${
      active === section ? "text-blue-400" : "text-gray-300"
    }`;

  return (
    <nav className="fixed top-0 w-full backdrop-blur-md bg-black/40 border-b border-gray-800 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-10 py-5">

        <h1 className="text-xl font-bold text-white">
          Niranjan Yasalapu
        </h1>

        <ul className="flex gap-10 font-medium">

          <li>
            <a href="#home" className={linkClass("home")}>
              Home
            </a>
          </li>

          <li>
            <a href="#about" className={linkClass("about")}>
              About
            </a>
          </li>

          <li>
            <a href="#projects" className={linkClass("projects")}>
              Projects
            </a>
          </li>

          <li>
            <a href="#contact" className={linkClass("contact")}>
              Contact
            </a>
          </li>

        </ul>

      </div>
    </nav>
  );
}