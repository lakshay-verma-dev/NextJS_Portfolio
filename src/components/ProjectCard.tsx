"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

export type Project = {
  id: string;
  title: string;
  description: string;
  detailedInfo: {
    overview: string;
    features: string[];
    challenges: string[];
    learnings: string[];
    role: string;
    duration: string;
    impact?: string;
  };
  tech: string[];
  github?: string;
  live?: string;
  tag?: string;
  type?: "personal" | "company";
};

interface ProjectCardProps {
  project: Project;
  idx: number;
  onViewDetails: () => void;
}

export function ProjectCard({ project, idx, onViewDetails }: ProjectCardProps) {
  const isPersonal = project.type === "personal";

  const tagStyles =
    project.tag === "In Progress"
      ? "bg-amber-500/15 text-amber-200 border-amber-400/40"
      : project.tag === "Complete"
        ? "bg-forest-subtle text-sage-primary border-forest-border"
        : "bg-forest-subtle text-content-primary border-forest-border";

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: Math.min(idx * 0.08, 0.4) }}
      viewport={{ once: true }}
      className="forest-card group flex h-full flex-col rounded-2xl p-5 sm:p-6"
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold leading-snug text-content-primary sm:text-xl">
          {project.title}
        </h3>
        {project.tag && (
          <span
            className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide sm:text-xs ${tagStyles}`}
          >
            {project.tag}
          </span>
        )}
      </div>

      <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-content-secondary">
        {project.description}
      </p>

      <div className="mb-4 flex flex-wrap gap-2">
        {project.tech.slice(0, 5).map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-forest-border bg-forest-subtle px-2.5 py-1 text-[11px] text-content-secondary sm:text-xs"
          >
            {tech}
          </span>
        ))}
        {project.tech.length > 5 && (
          <span className="rounded-full border border-forest-border/60 bg-forest-subtle/50 px-2.5 py-1 text-[11px] text-content-muted">
            +{project.tech.length - 5}
          </span>
        )}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-4 text-sm">
        {project.live ? (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sage-primary transition-colors hover:text-content-primary"
          >
            <ExternalLink className="h-4 w-4" /> Live
          </a>
        ) : isPersonal ? (
          <span className="text-content-muted italic">Live soon</span>
        ) : null}

        {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-content-secondary transition-colors hover:text-content-primary"
          >
            <Github className="h-4 w-4" /> GitHub
          </a>
        ) : isPersonal ? (
          <span className="text-content-muted italic">GitHub soon</span>
        ) : null}
      </div>

      <button
        onClick={onViewDetails}
        className="mt-5 w-full rounded-xl border border-sage-primary/40 bg-[#637545] py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#F1F2EC] transition-all duration-300 hover:bg-[#728750] hover:shadow-[0_0_24px_rgba(99,117,69,0.35)]"
      >
        View Details
      </button>
    </motion.div>
  );
}
