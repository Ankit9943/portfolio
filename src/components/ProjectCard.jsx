import React from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const ProjectCard = ({ title, description, tags, githubUrl, liveUrl }) => {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-gradient-to-b from-white to-neutral-50/60 p-6 text-neutral-900 shadow-sm transition hover:border-neutral-300 dark:border-white/10 dark:from-white/5 dark:to-white/[0.02] dark:text-white dark:hover:border-white/20">
      {/* top subtle gradient line */}
      <div className="absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-green-400 to-blue-500 opacity-70" />

      {/* header */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-xl font-semibold">{title}</h3>

        <div className="flex items-center justify-center gap-3 text-neutral-500 dark:text-white/70">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} GitHub repository`}
            >
              <FaGithub
                size={20}
                className="cursor-pointer transition-colors hover:text-neutral-900 dark:hover:text-white"
              />
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} live project`}
            >
              <ExternalLink
                size={20}
                className="cursor-pointer transition-colors hover:text-neutral-900 dark:hover:text-white"
              />
            </a>
          )}
        </div>
      </div>

      {/* description */}
      <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-white/60">
        {description}
      </p>

      {/* tags */}
      <div className="mt-6 flex flex-wrap gap-2">
        {tags.map((tag, i) => (
          <span
            key={i}
            className="rounded-full border border-neutral-300 bg-white/70 px-3 py-1 text-xs text-neutral-600 dark:border-white/15 dark:bg-white/5 dark:text-white/70"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ProjectCard;
