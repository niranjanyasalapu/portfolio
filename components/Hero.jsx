"use client";

import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { HiCode } from "react-icons/hi";

export default function Hero() {

  const scrollToSection = (id) => {
    const el = document.querySelector(id);
    if (el) {
      const yOffset = -120;
      const y =
        el.getBoundingClientRect().top + window.pageYOffset + yOffset;

      window.scrollTo({
        top: y,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="select-none relative min-h-screen pt-32 flex flex-col justify-center items-center text-center bg-gradient-to-b from-black via-gray-900 to-black text-white"
    >

      {/* Title */}
      <h1 className="text-4xl md:text-6xl font-bold mb-6">
        Hi, I'm{" "}
        <span className="text-blue-500">
          <TypeAnimation
            sequence={[
              "Niranjan",
              2000,
              "A Developer",
              2000,
              "A CSE Student",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </span>
      </h1>

      {/* Subtitle */}
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-xl md:text-2xl text-gray-300 mb-6"
      >
        CSE Student | Developer | Tech Enthusiast
      </motion.h2>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="max-w-xl text-gray-400 mb-10 px-6"
      >
        I build modern web applications and explore AI, software
        engineering, and scalable systems.
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="flex gap-6"
      >

        <button
          onClick={() => scrollToSection("#projects")}
          className="cursor-pointer bg-blue-500 px-8 py-3 rounded-lg font-medium hover:bg-blue-600 transition duration-300"
        >
          View Projects
        </button>

        <button
          onClick={() => scrollToSection("#contact")}
          className="cursor-pointer border border-gray-400 px-8 py-3 rounded-lg hover:bg-white hover:text-black transition duration-300"
        >
          Contact
        </button>

      </motion.div>

      {/* Social Icons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="flex gap-8 mt-10 text-3xl text-gray-400"
      >

        <a
          href="https://github.com/niranjanyasalapu"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white hover:scale-110 transition"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/niranjan-yasalapu-9bba083b5"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white hover:scale-110 transition"
        >
          <FaLinkedin />
        </a>

        <a
          href="https:www.instagram.com/yasalapuniranjan"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white hover:scale-110 transition"
        >
          <FaInstagram />
        </a>

        <a
          href="mailto:yasalapuniranjan@gmail.com"
          className="hover:text-white hover:scale-110 transition"
        >
          <MdEmail />
        </a>

        <a
          href="#projects"
          className="hover:text-white hover:scale-110 transition"
        >
          <HiCode />
        </a>

      </motion.div>

    </section>
  );
}