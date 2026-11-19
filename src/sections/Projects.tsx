"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  ArrowRight,
  Eye,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { featuredProjects, Project } from "@/assets/Projects";
import { ProjectPreviewMockup } from "@/components/ProjectPreviewMockup";
import { TiltCard } from "@/components/motion/TiltCard";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ProjectCaseStudyModal } from "@/components/ProjectCaseStudyModal";

const INITIAL_PROJECT_COUNT = 4;

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showAll, setShowAll] = useState(false);

  const displayedProjects = showAll
    ? featuredProjects
    : featuredProjects.slice(0, INITIAL_PROJECT_COUNT);

  const toggleShowMore = () => {
    setShowAll((prev) => !prev);
  };

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 py-20 sm:py-28 lg:py-32"
    >
      <div className="site-container">
        {/* Section Header with 3D Entrance */}
        <ScrollReveal yOffset={24} rotateX={4} className="mb-14 sm:mb-18">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-sage-primary">
            <span>05</span>
            <span className="h-px w-6 bg-sage-muted" />
            <span>Selected Projects</span>
          </div>
          <h2 className="heading-section mt-3 font-heading font-bold text-content-primary">
            Featured product engineering & case studies.
          </h2>
          <p className="mt-3 max-w-2xl text-editorial text-content-secondary">
            Production systems spanning sports tournament management, real-time
            trading analytics, luxury eCommerce, bilingual rental platforms, and
            custom Shopify architectures.
          </p>
        </ScrollReveal>

        {/* Project Cards Stack with Interactive 3D Tilt */}
        <div className="space-y-10 sm:space-y-14">
          <AnimatePresence initial={false}>
            {displayedProjects.map((project, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 36, rotateX: 6 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.6,
                    delay:
                      idx >= INITIAL_PROJECT_COUNT
                        ? (idx - INITIAL_PROJECT_COUNT) * 0.08
                        : 0,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{ transformPerspective: 1200 }}
                  className="rounded-2xl"
                >
                  <TiltCard
                    maxTilt={4.5}
                    enableSpotlight={true}
                    spotlightColor="rgba(99, 117, 69, 0.2)"
                    cursorText="Case Study"
                    className="h-full"
                  >
                    <div className="forest-card group relative overflow-hidden rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl shadow-black/60 transition-colors duration-300">
                      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                        {/* Visual Preview Side with 3D Depth Layer */}
                        <Link
                          href={`/projects/${project.slug}`}
                          className={`block lg:col-span-6 cursor-pointer ${
                            isEven ? "lg:order-1" : "lg:order-2"
                          }`}
                          aria-label={`Open case study for ${project.title}`}
                          style={{ transform: "translateZ(20px)" }}
                        >
                          <div className="overflow-hidden rounded-xl transition-transform duration-500 group-hover:scale-[1.018]">
                            <ProjectPreviewMockup
                              slug={project.slug}
                              title={project.title}
                            />
                          </div>
                        </Link>

                        {/* Editorial Details Side */}
                        <div
                          className={`flex flex-col justify-between lg:col-span-6 ${
                            isEven ? "lg:order-2" : "lg:order-1"
                          }`}
                          style={{ transform: "translateZ(12px)" }}
                        >
                          <div>
                            {/* Category and Index */}
                            <div className="flex items-center justify-between">
                              <span className="rounded-full border border-forest-border bg-forest-subtle px-3 py-1 font-mono text-[11px] font-medium text-sage-primary">
                                {project.category}
                              </span>
                              <span className="font-mono text-xs text-content-muted">
                                0{idx + 1} / 0{featuredProjects.length}
                              </span>
                            </div>

                            {/* Title */}
                            <Link href={`/projects/${project.slug}`}>
                              <h3 className="heading-card mt-3 font-bold text-content-primary transition group-hover:text-sage-primary">
                                {project.title}
                              </h3>
                            </Link>

                            {/* Description */}
                            <p className="mt-3 text-sm leading-relaxed text-content-secondary">
                              {project.description}
                            </p>

                            {/* Highlights */}
                            <div className="mt-5 space-y-2 border-t border-forest-border/40 pt-4">
                              <h4 className="font-mono text-[11px] uppercase tracking-wider text-sage-muted">
                                Key Deliverables
                              </h4>
                              <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 text-xs text-content-secondary">
                                {project.highlights.map((highlight, hIdx) => (
                                  <li
                                    key={hIdx}
                                    className="flex items-center gap-2"
                                  >
                                    <span className="h-1.5 w-1.5 rounded-full bg-sage-secondary shrink-0" />
                                    <span className="truncate">
                                      {highlight}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Tech Stack Badges */}
                            <div className="mt-5 flex flex-wrap gap-1.5">
                              {project.tech.slice(0, 6).map((t) => (
                                <span
                                  key={t}
                                  className="rounded-md border border-forest-border/60 bg-forest-subtle/80 px-2 py-0.5 font-mono text-[11px] text-content-secondary transition hover:border-sage-primary/40 hover:text-content-primary hover:scale-105"
                                >
                                  {t}
                                </span>
                              ))}
                              {project.tech.length > 6 && (
                                <span className="rounded-md border border-forest-border/40 bg-forest-subtle/40 px-2 py-0.5 font-mono text-[11px] text-content-muted">
                                  +{project.tech.length - 6} more
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Action Buttons with Magnetic Pull */}
                          <div className="mt-8 flex flex-wrap items-center gap-3 pt-4 border-t border-forest-border/40">
                            <MagneticButton strength={0.25} activeScale={1.03}>
                              <Link
                                href={`/projects/${project.slug}`}
                                className="group/btn inline-flex items-center gap-2 rounded-full border border-forest-border bg-forest-card px-4 py-2 text-xs font-semibold text-content-primary transition hover:border-sage-primary hover:bg-forest-elevated"
                              >
                                <Eye className="h-3.5 w-3.5 text-sage-primary" />
                                <span>Read Case Study</span>
                                <ArrowRight className="h-3.5 w-3.5 text-sage-secondary transition group-hover/btn:translate-x-0.5" />
                              </Link>
                            </MagneticButton>

                            {project.live && (
                              <MagneticButton strength={0.2} activeScale={1.03}>
                                <a
                                  href={project.live}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  data-cursor-text="Live"
                                  className="inline-flex items-center gap-1.5 rounded-full border border-forest-border/80 bg-forest-subtle px-3.5 py-2 font-mono text-xs text-sage-secondary transition hover:border-sage-primary/40 hover:text-content-primary"
                                >
                                  <span>Live Demo</span>
                                  <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                              </MagneticButton>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Show More / Show Less Toggle Button with Magnetic Feel */}
        {featuredProjects.length > INITIAL_PROJECT_COUNT && (
          <div className="mt-12 sm:mt-16 flex justify-center">
            <MagneticButton strength={0.3} activeScale={1.03}>
              <button
                type="button"
                onClick={toggleShowMore}
                aria-expanded={showAll}
                className="group inline-flex items-center gap-2 rounded-full border border-sage-primary/40 bg-forest-card px-6 py-3 text-xs sm:text-sm font-semibold text-content-primary shadow-xl shadow-black/40 transition hover:border-sage-primary hover:bg-forest-elevated hover:shadow-[0_0_24px_rgba(99,117,69,0.35)]"
              >
                <span>{showAll ? "Show Less" : "Show More Projects"}</span>
                {showAll ? (
                  <ChevronUp className="h-4 w-4 text-sage-primary transition group-hover:-translate-y-0.5" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-sage-primary transition group-hover:translate-y-0.5" />
                )}
              </button>
            </MagneticButton>
          </div>
        )}
      </div>

      {/* Case Study Modal */}
      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

export default Projects;
