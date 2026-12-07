"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Layers,
  Calendar,
  User,
  Activity,
  Code2,
  Sparkles,
  Target,
  Wrench,
  Briefcase,
} from "lucide-react";
import { Project } from "@/assets/Projects";
import { ProjectPreviewMockup } from "./ProjectPreviewMockup";
import { ForestAtmosphere } from "./ForestAtmosphere";
import { CustomCursor } from "./CustomCursor";
import { Footer } from "./Footer";
import { ScrollToTop } from "./ScrollToTop";

interface ProjectCaseStudyViewProps {
  project: Project;
  prevProject: Project;
  nextProject: Project;
  projectIndex: number;
  totalProjects: number;
}

export function ProjectCaseStudyView({
  project,
  prevProject,
  nextProject,
  projectIndex,
  totalProjects,
}: ProjectCaseStudyViewProps) {
  const { detailedInfo } = project;
  const formattedIndex = String(projectIndex + 1).padStart(2, "0");
  const formattedTotal = String(totalProjects).padStart(2, "0");

  let liveHostname: string | null = null;
  if (project.live) {
    try {
      liveHostname = new URL(project.live).hostname;
    } catch {
      liveHostname = null;
    }
  }

  return (
    <>
      <ForestAtmosphere />
      <CustomCursor />

      <article className="relative z-10 min-h-screen pt-24 pb-16 sm:pt-28 sm:pb-24">
        <div className="site-container max-w-5xl">
          {/* Top Breadcrumb & Back Navigation */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-wrap items-center justify-between gap-4 border-b border-forest-border/60 pb-6"
          >
            <Link
              href="/#projects"
              className="group inline-flex items-center gap-2 rounded-full border border-forest-border bg-forest-card px-4 py-2 text-xs font-semibold text-content-primary transition hover:border-sage-primary hover:bg-forest-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-sage-primary transition group-hover:-translate-x-1" />
              <span>Back to all projects</span>
            </Link>

            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-content-muted">
                Project {formattedIndex} of {formattedTotal}
              </span>
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-sage-primary/40 bg-[#637545] px-4 py-2 font-mono text-xs font-medium text-[#F1F2EC] transition hover:bg-[#728750] hover:shadow-[0_0_20px_rgba(99,117,69,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-primary"
                >
                  <span>Visit Live Platform</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </motion.div>

          {/* Project Hero Header */}
          <motion.header
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-8 sm:mt-12"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-forest-border bg-forest-subtle px-3 py-1 font-mono text-xs font-medium text-sage-primary">
                {project.category}
              </span>
              <span className="rounded-full border border-forest-border/60 bg-forest-card px-3 py-1 font-mono text-xs text-content-muted">
                {project.status}
              </span>
              {project.featured && (
                <span className="inline-flex items-center gap-1 rounded-full border border-sage-primary/30 bg-[#637545]/15 px-3 py-1 font-mono text-xs text-sage-primary">
                  <Sparkles className="h-3 w-3" />
                  <span>Featured Case Study</span>
                </span>
              )}
            </div>

            <h1 className="heading-hero mt-4 font-heading font-bold text-content-primary">
              {project.title}
            </h1>

            <p className="mt-4 max-w-3xl text-editorial text-content-secondary">
              {project.description}
            </p>

            {/* Quick Metadata Grid */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              <div className="rounded-xl border border-forest-border/60 bg-forest-card/70 p-4">
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-content-muted">
                  <User className="h-3.5 w-3.5 text-sage-primary" />
                  <span>My Role</span>
                </div>
                <div className="mt-1.5 font-heading text-sm font-semibold text-content-primary">
                  {detailedInfo.role}
                </div>
              </div>

              <div className="rounded-xl border border-forest-border/60 bg-forest-card/70 p-4">
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-content-muted">
                  <Calendar className="h-3.5 w-3.5 text-sage-primary" />
                  <span>Scope</span>
                </div>
                <div className="mt-1.5 font-heading text-sm font-semibold text-content-primary">
                  {detailedInfo.duration}
                </div>
              </div>

              <div className="rounded-xl border border-forest-border/60 bg-forest-card/70 p-4">
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-content-muted">
                  <Layers className="h-3.5 w-3.5 text-sage-primary" />
                  <span>Category</span>
                </div>
                <div className="mt-1.5 font-heading text-sm font-semibold text-content-primary truncate">
                  {detailedInfo.category}
                </div>
              </div>

              <div className="rounded-xl border border-forest-border/60 bg-forest-card/70 p-4">
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-content-muted">
                  <Activity className="h-3.5 w-3.5 text-sage-primary" />
                  <span>Status</span>
                </div>
                <div className="mt-1.5 font-heading text-sm font-semibold text-content-primary">
                  {project.live ? "Live in Production" : project.status}
                </div>
              </div>
            </div>
          </motion.header>

          {/* Visual Preview Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-10 sm:mt-14"
          >
            <div className="overflow-hidden rounded-2xl border border-forest-border bg-forest-card shadow-2xl shadow-black/80">
              <div className="flex items-center justify-between border-b border-forest-border/60 bg-forest-subtle px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-500/70" />
                  <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
                  <span className="h-3 w-3 rounded-full bg-green-500/70" />
                  <span className="ml-2 font-mono text-xs text-content-muted">
                    {project.title} &mdash; Project Preview
                  </span>
                </div>
                {liveHostname && (
                  <span className="font-mono text-xs text-sage-primary">
                    {liveHostname}
                  </span>
                )}
              </div>
              <div className="p-4 sm:p-6 lg:p-8">
                <ProjectPreviewMockup
                  slug={project.slug}
                  title={project.title}
                  size="full"
                  thumbnail={project.thumbnail}
                />
              </div>
            </div>
          </motion.div>

          {/* Core Highlights */}
          <div className="mt-10 sm:mt-14">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-sage-primary">
              Core Highlights
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {project.highlights.map((h, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2.5 rounded-xl border border-forest-border/60 bg-forest-card/50 p-3.5"
                >
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-sage-primary" />
                  <span className="text-xs font-medium text-content-secondary">
                    {h}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Detailed Editorial Case Study Sections */}
          <div className="mt-14 space-y-10 sm:mt-16 sm:space-y-12">
            {/* 1. Project Overview & Problem / Objective */}
            <section className="rounded-2xl border border-forest-border bg-forest-card p-6 sm:p-8">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-sage-primary">
                <Layers className="h-4 w-4 text-sage-primary" />
                <span>Project Overview</span>
              </div>
              <h2 className="heading-card mt-2 font-bold text-content-primary">
                Architecture &amp; Scope
              </h2>
              <p className="mt-4 text-editorial leading-relaxed text-content-secondary">
                {detailedInfo.overview}
              </p>

              {/* Problem / Project Objective */}
              <div className="mt-6 rounded-xl border border-forest-border/80 bg-forest-subtle/60 p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-sage-primary">
                  <Target className="h-3.5 w-3.5" />
                  <span>Problem &amp; Project Objective</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-content-secondary">
                  {detailedInfo.problemObjective}
                </p>
              </div>

              {detailedInfo.impact && (
                <div className="mt-4 rounded-xl border border-sage-primary/30 bg-forest-subtle/80 p-4 sm:p-5">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-sage-primary">
                    Production Impact
                  </div>
                  <p className="mt-1 text-sm font-medium text-content-primary">
                    {detailedInfo.impact}
                  </p>
                </div>
              )}
            </section>

            {/* 2. My Role & Specific Contributions */}
            <section className="rounded-2xl border border-forest-border bg-forest-card p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-sage-primary">
                    <Briefcase className="h-4 w-4 text-sage-primary" />
                    <span>Role &amp; Responsibilities</span>
                  </div>
                  <h2 className="heading-card mt-2 font-bold text-content-primary">
                    My Specific Contributions
                  </h2>
                </div>
                <span className="rounded-full border border-sage-primary/30 bg-forest-subtle px-3.5 py-1 font-mono text-xs font-medium text-sage-primary">
                  Role: {detailedInfo.role}
                </span>
              </div>

              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {detailedInfo.contributions.map((contribution, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-xl border border-forest-border/60 bg-forest-subtle/40 p-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage-primary" />
                    <span className="text-xs sm:text-sm leading-relaxed text-content-secondary">
                      {contribution}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 3. Key Features & Functionality */}
            <section className="rounded-2xl border border-forest-border bg-forest-card p-6 sm:p-8">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-sage-primary">
                <CheckCircle2 className="h-4 w-4 text-sage-primary" />
                <span>Product Capabilities</span>
              </div>
              <h2 className="heading-card mt-2 font-bold text-content-primary">
                Key Features &amp; Functionality
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {detailedInfo.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 rounded-xl border border-forest-border/60 bg-forest-subtle/50 p-4 transition hover:border-sage-primary/40"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest-elevated font-mono text-xs text-sage-primary">
                      {idx + 1}
                    </span>
                    <p className="text-xs sm:text-sm leading-relaxed text-content-secondary">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. Technical Implementation & Technologies Used */}
            <section className="rounded-2xl border border-forest-border bg-forest-card p-6 sm:p-8">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-sage-primary">
                <Wrench className="h-4 w-4 text-sage-primary" />
                <span>Engineering Execution</span>
              </div>
              <h2 className="heading-card mt-2 font-bold text-content-primary">
                Technical Implementation &amp; Stack
              </h2>

              <div className="mt-6 space-y-3">
                {detailedInfo.technicalImplementation.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 rounded-xl border border-forest-border/60 bg-forest-subtle/40 p-4"
                  >
                    <Code2 className="mt-0.5 h-4 w-4 shrink-0 text-sage-primary" />
                    <p className="text-xs sm:text-sm leading-relaxed text-content-secondary">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-forest-border/50 pt-6">
                <div className="font-mono text-[11px] uppercase tracking-wider text-content-muted">
                  Technologies Used
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-forest-border/80 bg-forest-subtle px-3 py-1.5 font-mono text-xs text-content-primary transition hover:border-sage-primary hover:bg-forest-elevated"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* 5. Engineering Challenges & Solutions (Only when actual info is available) */}
            {detailedInfo.challenges && detailedInfo.challenges.length > 0 && (
              <section className="rounded-2xl border border-forest-border bg-forest-card p-6 sm:p-8">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-sage-primary">
                  <AlertTriangle className="h-4 w-4 text-sage-primary" />
                  <span>Problem Solving</span>
                </div>
                <h2 className="heading-card mt-2 font-bold text-content-primary">
                  Challenges &amp; Technical Solutions
                </h2>
                <div className="mt-6 space-y-4">
                  {detailedInfo.challenges.map((challenge, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 rounded-xl border border-forest-border/60 bg-forest-subtle/40 p-4 sm:p-5"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest-elevated font-mono text-xs text-sage-primary">
                        C{idx + 1}
                      </span>
                      <div>
                        <h3 className="font-heading text-sm font-semibold text-content-primary">
                          Challenge #{idx + 1}
                        </h3>
                        <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-content-secondary">
                          {challenge}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 6. Engineering Learnings (Only when available) */}
            {detailedInfo.learnings && detailedInfo.learnings.length > 0 && (
              <section className="rounded-2xl border border-forest-border bg-forest-card p-6 sm:p-8">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-sage-primary">
                  <Lightbulb className="h-4 w-4 text-sage-primary" />
                  <span>Insights &amp; Takeaways</span>
                </div>
                <h2 className="heading-card mt-2 font-bold text-content-primary">
                  Architecture Patterns &amp; Learnings
                </h2>
                <div className="mt-6 space-y-3">
                  {detailedInfo.learnings.map((learning, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 rounded-xl border border-forest-border/60 bg-forest-subtle/40 p-4"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage-primary" />
                      <p className="text-xs sm:text-sm leading-relaxed text-content-secondary">
                        {learning}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Next / Previous Project Navigation */}
          <div className="mt-14 border-t border-forest-border/60 pt-8 sm:mt-18 sm:pt-10">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Link
                href={`/projects/${prevProject.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-forest-border bg-forest-card p-5 transition hover:border-sage-primary hover:bg-forest-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-primary"
              >
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-content-muted">
                  <ArrowLeft className="h-3.5 w-3.5 text-sage-primary transition group-hover:-translate-x-1" />
                  <span>Previous Case Study</span>
                </div>
                <div className="mt-2 font-heading text-base font-bold text-content-primary transition group-hover:text-sage-primary">
                  {prevProject.title}
                </div>
                <div className="mt-1 font-mono text-xs text-sage-secondary">
                  {prevProject.category}
                </div>
              </Link>

              <Link
                href={`/projects/${nextProject.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-forest-border bg-forest-card p-5 text-right transition hover:border-sage-primary hover:bg-forest-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-primary"
              >
                <div className="flex items-center justify-end gap-1.5 font-mono text-[11px] text-content-muted">
                  <span>Next Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5 text-sage-primary transition group-hover:translate-x-1" />
                </div>
                <div className="mt-2 font-heading text-base font-bold text-content-primary transition group-hover:text-sage-primary">
                  {nextProject.title}
                </div>
                <div className="mt-1 font-mono text-xs text-sage-secondary">
                  {nextProject.category}
                </div>
              </Link>
            </div>
          </div>

          {/* Bottom Call to Action */}
          <div className="mt-12 rounded-2xl border border-forest-border bg-forest-card p-8 sm:p-10 text-center shadow-xl">
            <h3 className="heading-card font-heading font-bold text-content-primary">
              Interested in building a similar product or discussing this
              architecture?
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-content-secondary">
              I am open to discussing frontend and full-stack engineering roles,
              freelance builds, and technical consultations.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-full border border-sage-primary/40 bg-[#637545] px-6 py-3 font-mono text-xs sm:text-sm font-semibold text-[#F1F2EC] transition hover:bg-[#728750] hover:shadow-[0_0_24px_rgba(99,117,69,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-primary"
              >
                <span>Get in Touch</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 rounded-full border border-forest-border bg-forest-subtle px-6 py-3 font-mono text-xs sm:text-sm font-medium text-content-primary transition hover:border-sage-primary hover:bg-forest-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-primary"
              >
                <span>Browse All Projects</span>
              </Link>
            </div>
          </div>
        </div>
      </article>

      <Footer />
      <ScrollToTop />
    </>
  );
}
export default ProjectCaseStudyView;
