"use client";

import React from "react";
import { featuredProjects } from "@/assets/Projects";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { BentoProjectCard } from "@/components/BentoProjectCard";

export function Projects() {
  return (
    <section
      id="projects"
      className="relative scroll-mt-24 py-20 sm:py-28 lg:py-32"
    >
      <div className="site-container">
        {/* Section Header */}
        <ScrollReveal yOffset={24} rotateX={4} className="mb-12 sm:mb-16">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-sage-primary">
            <span>05</span>
            <span className="h-px w-6 bg-sage-muted" />
            <span>Selected Projects</span>
          </div>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="heading-section font-heading font-bold text-content-primary">
                Featured product engineering &amp; case studies.
              </h2>
              <p className="mt-3 max-w-2xl text-editorial text-content-secondary">
                Production platforms spanning digital gold &amp; jewellery
                e-commerce, sports league operations, real-time options
                analytics, bilingual rental portals, and custom Shopify themes.
              </p>
            </div>
            <div className="shrink-0 font-mono text-xs text-content-muted">
              0{featuredProjects.length} Case Studies
            </div>
          </div>
        </ScrollReveal>

        {/* Responsive Editorial Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[minmax(285px,auto)] lg:gap-6">
          {featuredProjects.map((project, idx) => (
            <BentoProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
