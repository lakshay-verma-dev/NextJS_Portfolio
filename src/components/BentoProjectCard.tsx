"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Sparkles } from "lucide-react";
import { GridSpan, Project } from "@/assets/Projects";
import { ProjectPreviewMockup } from "@/components/ProjectPreviewMockup";
import { TiltCard } from "@/components/motion/TiltCard";

const desktopColSpanMap: Record<GridSpan["colSpan"], string> = {
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  7: "lg:col-span-7",
  8: "lg:col-span-8",
  12: "lg:col-span-12",
};

const desktopRowSpanMap: Record<GridSpan["rowSpan"], string> = {
  1: "lg:row-span-1",
  2: "lg:row-span-2",
};

const tabletColSpanMap: Record<GridSpan["tabletColSpan"], string> = {
  1: "md:col-span-1",
  2: "md:col-span-2",
};

interface BentoProjectCardProps {
  project: Project;
  index: number;
}

export function BentoProjectCard({ project, index }: BentoProjectCardProps) {
  const { variant, colSpan, rowSpan, tabletColSpan } = project.grid;
  const isFeatured = variant === "featured";
  const isWide = variant === "wide";
  const isTall = variant === "tall";

  const spanClasses = `${tabletColSpanMap[tabletColSpan]} ${desktopColSpanMap[colSpan]} ${desktopRowSpanMap[rowSpan]}`;
  const visibleTags = project.tech.slice(0, isFeatured ? 4 : 3);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.06, 0.3),
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`h-full rounded-2xl ${spanClasses}`}
    >
      <TiltCard
        maxTilt={isFeatured ? 3 : 3.5}
        enableSpotlight={true}
        spotlightColor="rgba(99, 117, 69, 0.18)"
        cursorText="Case Study"
        className="h-full rounded-2xl"
      >
        <div
          className={`forest-card group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-5 sm:p-6 transition-all duration-300 ease-out hover:border-sage-primary/50 hover:bg-[#182019] active:scale-[0.995] ${
            isFeatured ? "lg:p-7" : ""
          }`}
        >
          {/* Ambient Top Accent Line on Hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sage-primary/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />

          <div
            className={`flex h-full flex-col justify-between gap-4 ${
              isWide ? "lg:grid lg:grid-cols-12 lg:items-stretch lg:gap-6" : ""
            }`}
          >
            {/* Visual Thumbnail / Mockup */}
            <Link
              href={`/projects/${project.slug}`}
              aria-label={`View case study for ${project.title}`}
              className={`block overflow-hidden rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#151C16] ${
                isWide ? "lg:col-span-6 lg:order-2" : ""
              }`}
            >
              <div className="h-full w-full overflow-hidden rounded-xl transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                <ProjectPreviewMockup
                  slug={project.slug}
                  title={project.title}
                  size={variant}
                  thumbnail={project.thumbnail}
                />
              </div>
            </Link>

            {/* Minimal Editorial Card Details */}
            <div
              className={`flex flex-1 flex-col justify-between ${
                isWide ? "lg:col-span-6 lg:order-1" : ""
              }`}
            >
              <div>
                {/* Category & Featured Badge */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full border border-forest-border bg-forest-subtle px-2.5 py-0.5 font-mono text-[10px] font-medium text-sage-primary">
                    {project.category}
                  </span>

                  {project.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-sage-primary/30 bg-[#637545]/15 px-2.5 py-0.5 font-mono text-[10px] font-medium text-sage-primary">
                      <Sparkles className="h-2.5 w-2.5" />
                      <span>Featured</span>
                    </span>
                  )}
                </div>

                {/* Project Name */}
                <Link
                  href={`/projects/${project.slug}`}
                  className="mt-3 block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-primary rounded-md"
                >
                  <h3
                    className={`font-heading font-bold tracking-tight text-content-primary transition-colors duration-200 group-hover:text-sage-primary ${
                      isFeatured
                        ? "text-xl sm:text-2xl lg:text-[1.65rem]"
                        : isTall || isWide
                          ? "text-lg sm:text-xl"
                          : "text-base sm:text-lg"
                    }`}
                  >
                    {project.title}
                  </h3>
                </Link>

                {/* Short One-Line Description */}
                <p
                  className={`mt-1.5 text-content-secondary leading-relaxed ${
                    isFeatured
                      ? "text-sm sm:text-[15px] line-clamp-2"
                      : "text-xs sm:text-[13px] line-clamp-2"
                  }`}
                >
                  {project.shortDescription}
                </p>

                {/* Small Technology Tags (Max 3–4) */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {visibleTags.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-forest-border/60 bg-forest-subtle/80 px-2 py-0.5 font-mono text-[10px] text-content-muted transition-colors duration-200 group-hover:border-forest-borderHover group-hover:text-content-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Action Footer */}
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-forest-border/40 pt-3.5">
                <Link
                  href={`/projects/${project.slug}`}
                  className="group/cta inline-flex min-h-[36px] items-center gap-2 rounded-full border border-forest-border bg-forest-subtle/90 px-3.5 py-1.5 font-mono text-xs font-medium text-content-primary transition-all duration-200 hover:border-sage-primary hover:bg-[#637545]/20 hover:text-sage-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-primary"
                >
                  <span>View Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5 text-sage-primary transition-transform duration-200 group-hover/cta:translate-x-1 group-hover:translate-x-0.5" />
                </Link>

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-text="Live"
                    aria-label={`Visit live site for ${project.title}`}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-forest-border/70 bg-forest-subtle/60 px-3 py-1.5 font-mono text-[11px] text-sage-secondary transition-colors duration-200 hover:border-sage-primary/50 hover:text-content-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-primary"
                  >
                    <span className="hidden sm:inline">Live</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.article>
  );
}

export default BentoProjectCard;
