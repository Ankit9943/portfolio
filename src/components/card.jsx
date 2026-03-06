import React from "react";
import { Building2 } from "lucide-react";

const Card = ({ experience }) => {
  return (
    <div className="bg-neutral-850 relative mt-4 flex flex-col gap-3 overflow-hidden rounded-xl border border-neutral-700 p-5 md:p-7">
      <div className="absolute top-0 left-0 h-[5px] w-full bg-gradient-to-br from-green-400 to-blue-500"></div>
      <Building2 className="h-8 w-8 text-green-400" />
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg md:text-xl">{experience.company}</h3>
          <p className="text-md text-white/70">{experience.role}</p>
        </div>
        <div className="text-right text-sm text-gray-900 dark:text-white/70">
          <p>{experience.duration}</p>
          <p>{experience.location}</p>
        </div>
      </div>
      <p>{experience.description}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {experience.techStack.map((tech) => (
          <div
            key={tech}
            className="flex items-center gap-1 rounded-lg border border-dotted border-gray-200 bg-gray-100 px-3 py-1 text-sm shadow-sm backdrop-blur-sm transition hover:scale-105 hover:shadow-md dark:border-neutral-700 dark:bg-neutral-800/50"
          >
            <span className="text-gray-700 dark:text-gray-300">{tech}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;
