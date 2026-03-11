"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ margin: "-100px" }}
      className="py-24 bg-black text-white"
    >

      <div className="max-w-5xl mx-auto px-6 text-center">

        <h2 className="text-4xl font-bold mb-10">
          About Me
        </h2>

        <div className="max-w-3xl mx-auto bg-gray-900 border border-gray-800 rounded-xl p-8 text-gray-400 shadow-lg">
          <p>
            I’m Niranjan, a Computer Science Engineering student passionate
            about building modern web applications and exploring new
            technologies.

            <br /><br />

            I enjoy solving complex problems through code and continuously
            improving my skills in software development, web technologies,
            and artificial intelligence.

            <br /><br />

            My goal is to become a skilled software engineer and contribute
            to impactful projects that solve real-world problems.

          </p>

        </div>

      </div>

    </motion.section>
  );
}