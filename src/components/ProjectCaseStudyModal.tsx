"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { Project } from "@/assets/Projects";
import { ProjectPreviewMockup } from "@/components/ProjectPreviewMockup";

interface ProjectCaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectCaseStudyModal({
  project,
  onClose,
}: ProjectCaseStudyModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#090B09]/85 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: "spring", damping: 25, stiffness: 260 }}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-forest-border bg-[#151C16] shadow-2xl shadow-black/90"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-forest-border bg-[#111510] px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-forest-border bg-forest-card text-sage-primary">
                  <Layers className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-bold text-content-primary">
                    {project.title}
                  </h3>
                  <p className="font-mono text-xs text-sage-primary">
                    {project.category}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-forest-border bg-forest-card text-content-secondary transition hover:border-sage-primary/40 hover:text-content-primary"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Preview Banner */}
              <div className="h-64 sm:h-80 w-full overflow-hidden rounded-xl border border-forest-border bg-[#090B09]">
                <ProjectPreviewMockup
                  title={project.title}
                  slug={project.slug}
                />
              </div>

              {/* Description */}
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-sage-primary mb-2">
                  Project Overview
                </h4>
                <p className="text-sm leading-relaxed text-content-secondary">
                  {project.description}
                </p>
              </div>

              {/* Highlights */}
              {project.highlights && project.highlights.length > 0 && (
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-sage-primary mb-3">
                    Key Features & Architecture
                  </h4>
                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {project.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 rounded-lg border border-forest-border bg-forest-subtle/50 p-3 text-xs text-content-secondary"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-sage-primary mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technologies */}
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-sage-primary mb-3">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-forest-border bg-forest-subtle px-2.5 py-1 font-mono text-xs text-content-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex items-center justify-between border-t border-forest-border bg-[#111510] px-6 py-4">
              <Link
                href={`/projects/${project.slug}`}
                onClick={onClose}
                className="group inline-flex items-center gap-2 rounded-full border border-sage-primary/40 bg-[#637545] px-5 py-2 text-xs font-semibold text-[#F1F2EC] shadow-md transition hover:bg-[#728750]"
              >
                <span>Read Full Case Study</span>
                <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </Link>

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-forest-border bg-forest-card px-4 py-2 font-mono text-xs text-sage-secondary transition hover:border-sage-primary/40 hover:text-content-primary"
                >
                  <span>Visit Live Site</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export default ProjectCaseStudyModal;
