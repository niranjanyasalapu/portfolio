"use client";

import { motion } from "framer-motion";
import projects from "../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-black text-white">

      <motion.h2
  initial={{ opacity: 0, y: -30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  viewport={{ margin: "-100px" }}
  className="text-4xl font-bold text-center mb-16"
>
  Projects
</motion.h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">

        {projects.map((project, index) => (
  <motion.div
    key={index}
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: index * 0.2 }}
    viewport={{ once: true }}
    whileHover={{ scale: 1.05 }}
    className="bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-blue-500 transition"
  >
    <h3 className="text-2xl font-semibold mb-3">
      {project.title}
    </h3>

    <p className="text-gray-400 mb-4">
      {project.description}
    </p>

    <div className="flex flex-wrap gap-2 mb-4">
      {project.tech.map((tech, i) => (
        <span
          key={i}
          className="text-sm bg-gray-800 px-3 py-1 rounded"
        >
          {tech}
        </span>
      ))}
    </div>

    <a
      href={project.github}
      className="text-blue-400 hover:text-blue-500"
    >
      View Code →
    </a>

  </motion.div>
))}

      </div>
    </section>
  );
}