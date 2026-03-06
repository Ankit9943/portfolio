import React from "react";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  const projects = [
    {
      title: "Syntra-Conversational AI",
      description:
        "ChatGPT-style conversational AI with multi-user chat, vector search memory, and voice input for context-aware responses.",
      tags: ["MERN", "Pinecone", "Tailwind CSS", "Socket.io", "GEMINI API"],
      githubUrl:
        "https://github.com/Ankit9943/syntra-conversational_ai_chatbot",
      liveUrl: "https://syntra-conversational-ai-chatbot.onrender.com/",
    },
    {
      title: "Fashion Agency website",
      description:
        "Modern fashion brand website with GSAP animations, smooth interactions, and responsive design.",
      tags: ["HTML", "SCSS", "JavaScript", "GSAP"],
      githubUrl: "https://github.com/Ankit9943/Fashion_Agency-Website",
      liveUrl: "https://ankit9943.github.io/Fashion_Agency-Website/",
    },
    {
      title: "Award Website",
      description:
        "Interactive award website featuring smooth scrolling, GSAP animations, and fully responsive layouts.",
      tags: ["HTML", "CSS", "JavaScript"],
      githubUrl: "https://github.com/Ankit9943/Award-Website",
      liveUrl: "https://mydesign-agency.netlify.app/",
    },
  ];

  return (
    <section className="text-gray-900 dark:text-white">
      {/* heading */}
      <div>
        <p className="text-md tracking-tight text-neutral-500 md:text-lg dark:text-white/70">
          Featured
        </p>
        <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">Projects</h2>
        <p className="text-md mt-3 text-neutral-600 md:text-lg dark:text-white/60">
          This is a collection of my projects showcasing my skills and expertise
          in web development.
        </p>
      </div>

      {/* grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
