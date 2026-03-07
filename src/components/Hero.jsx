import React from "react";
import { motion } from "framer-motion";
import { FaFileAlt } from "react-icons/fa";
import avatar from "../assets/logo.png";
import ThemeToggleButton from "./ThemeToggleButton";
import TSIcon from "../assets/TypeScript.svg";
import JSIcon from "../assets/JavaScript.svg";
import ReactIcon from "../assets/React.svg";
import NextIcon from "../assets/Next.js.svg";
import NodeIcon from "../assets/Node.js.svg";
import ExpressIcon from "../assets/Express.svg";
import MongoIcon from "../assets/MongoDB.svg";
import TailwindIcon from "../assets/Tailwind CSS.svg";
import JavaIcon from "../assets/Java.svg";
import PostmanIcon from "../assets/Postman.svg";
import FigmaIcon from "../assets/Figma.svg";
import { Send } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  const resumeLink =
    "https://drive.google.com/file/d/1R670FfIkE1SkLPhy0GDITP_Ay6zlVvFv/view?usp=sharing";

  const techStack = [
    { name: "TypeScript", icon: TSIcon },
    { name: "Next.js", icon: NextIcon },
    { name: "React", icon: ReactIcon },
    { name: "JavaScript", icon: JSIcon },
    { name: "Node.js", icon: NodeIcon },
    { name: "Express", icon: ExpressIcon },
    { name: "MongoDB", icon: MongoIcon },
    { name: "Tailwind CSS", icon: TailwindIcon },
    { name: "Java", icon: JavaIcon },
    { name: "Postman", icon: PostmanIcon },
    { name: "Figma", icon: FigmaIcon },
  ];

  return (
    <section className="flex flex-col items-start justify-center gap-3 transition-colors duration-300">
      {/* Avatar with theme toggle overlay */}
      <div className="relative inline-block">
        <motion.img
          src={avatar}
          alt="Ankit Avatar"
          className="h-24 w-24 rounded-full border border-gray-200 shadow-md dark:border-neutral-700"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        />
        <div className="absolute -right-1 -bottom-1 z-10 rounded-full shadow-sm ring-2 ring-white dark:ring-neutral-900">
          <ThemeToggleButton />
        </div>
      </div>

      {/* Intro Text */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="mt-6 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl dark:text-white"
      >
        Hi, I'm <span>Ankit</span>{" "}
        <span className="text-gray-600 dark:text-gray-400">—</span>{" "}
        <span className="text-gray-600 dark:text-gray-300">
          A Full Stack web developer.
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="mt-4 max-w-2xl text-base text-neutral-600 md:text-lg dark:text-neutral-400/90"
      >
        I craft responsive, user-centered digital experiences that blend design
        and performance seamlessly. Passionate about learning, building, and
        solving real-world problems through code.
      </motion.p>

      {/* Tech Stack */}
      <h2 className="mt-8 text-lg font-bold text-neutral-800 dark:text-neutral-200">
        Technologies & Tools
      </h2>
      <motion.div
        className="mt-2 flex flex-wrap gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        {techStack.map((tech, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2 rounded-lg border border-dotted border-gray-200 bg-gray-100 px-3 py-1 text-sm shadow-sm backdrop-blur-sm transition hover:scale-105 hover:shadow-md dark:border-neutral-700 dark:bg-neutral-800/50"
          >
            <img src={tech.icon} alt={tech.name} className="h-4 w-4" />
            <span className="text-gray-700 dark:text-gray-300">
              {tech.name}
            </span>
          </div>
        ))}
      </motion.div>
      <div className="mt-6 flex gap-4">
        <a
          href={resumeLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex cursor-pointer items-center gap-2 rounded-lg border-2 border-dotted border-gray-300 bg-white px-2 py-1 text-gray-700 hover:bg-gray-50 hover:text-gray-800 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 focus:outline-none md:px-4 md:py-2 dark:border-neutral-700 dark:bg-neutral-800 dark:text-gray-300 dark:focus:ring-offset-neutral-900"
          aria-label="Open resume in a new tab"
        >
          <FaFileAlt className="h-4 w-4" />
          <span className="text-xs font-semibold md:text-sm">Resume</span>
        </a>
        <Link
          to="/#contact"
          className="dark:hover:bg-neutral-750 flex items-center gap-2 rounded-lg border-2 border-dotted border-gray-300 bg-white px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-gray-800 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 focus:outline-none dark:border-neutral-700 dark:bg-neutral-800 dark:text-gray-300 dark:focus:ring-offset-neutral-900"
          aria-label="Go to contact section"
        >
          <Send className="h-4 w-4" />
          <span id="get-in-touch" className="text-xs font-semibold md:text-sm">
            Get In Touch
          </span>
        </Link>
      </div>
    </section>
  );
};

export default Hero;
