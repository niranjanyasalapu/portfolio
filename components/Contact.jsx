"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-40 py-24 bg-black text-white">
      <div className="max-w-4xl mx-auto text-center px-6">

        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-4xl font-bold mb-8"
        >
          Contact Me
        </motion.h2>

        <p className="text-gray-400 mb-10">
          I'm always open to discussing new projects, opportunities,
          or collaborations.
        </p>

        <div className="flex justify-center gap-6">

          <a
            href="mailto:yasalapuniranjan@gmail.com"
            className="bg-blue-500 px-6 py-3 rounded-lg hover:bg-blue-600 transition"
          >
            Email
          </a>

          <a
            href="https://www.linkedin.com/in/niranjan-yasalapu-9bba083b5"
            className="border border-gray-600 px-6 py-3 rounded-lg hover:bg-white hover:text-black transition"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/niranjanyasalapu"
            className="border border-gray-600 px-6 py-3 rounded-lg hover:bg-white hover:text-black transition"
          >
            GitHub
          </a>

        </div>

      </div>

    </section>
  );
}