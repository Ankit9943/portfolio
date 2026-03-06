import React from "react";
import Card from "./card";

const experienceData = [
  {
    company: "PsyPlay.io",
    role: "Frontend Developer",
    duration: "Oct 2025 - Jan 2026",
    location: "Remote",
    description:
      "Built and shipped product features, improved UI performance, and collaborated with designers to deliver responsive experiences.",
    techStack: [
      "TypeScript",
      "Next.js",
      "React",
      "Framer Motion",
      "Tailwind CSS",
    ],
  },
  {
    company: "GeeksforGeeks Student Chapter, GGV",
    role: "CP/DSA Lead",
    duration: "Jun 2022 - Dec 2023",
    location: "Bilaspur, India",
    description:
      "Developed backend APIs, integrated third-party services, and maintained scalable web applications across multiple client projects.",
    techStack: ["Node.js", "Express", "MongoDB", "Postman", "Figma", "Java"],
  },
];

const Experience = () => {
  return (
    <div className="mt-4 text-gray-900 dark:text-white">
      <div className="">
        <p className="text-md tracking-tight text-white/70 md:text-lg">
          Featured
        </p>
        <h2 className="lg:5xl text-3xl font-bold sm:text-4xl">Experience</h2>
        <p className="text-md mt-3 text-white/60 md:text-lg">
          this is timeline of my professional journey, showcasing my roles and
          contributions.
        </p>
      </div>
      <div className="mt-4 flex flex-col gap-4">
        {experienceData.map((experience) => (
          <Card key={experience.company} experience={experience} />
        ))}
      </div>
    </div>
  );
};

export default Experience;
