"use client";

import { motion } from "framer-motion";

export default function Skills() {

  const skills = [
    "JavaScript",
    "React",
    "Next.js",
    "Python",
    "Java",
    "Tailwind CSS",
    "Git",
  ];

  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ margin: "-100px" }}
      className="py-24 bg-black text-white"
    >

      <div className="max-w-6xl mx-auto px-6 text-center">

        <h2 className="text-4xl font-bold mb-12">
          Skills
        </h2>

        <div className="flex flex-wrap justify-center gap-6">

          {skills.map((skill, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.1 }}
              className="bg-gray-900 border border-gray-800 px-6 py-3 rounded-xl text-sm hover:border-blue-500 transition"
            >
              {skill}
            </motion.div>
          ))}

        </div>

      </div>

    </motion.section>
  );
}