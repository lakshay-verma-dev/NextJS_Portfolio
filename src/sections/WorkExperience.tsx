"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  GraduationCap,
  Award,
} from "lucide-react";
import { experiences, educationAndCertifications } from "@/assets/WorkExperince";
import { TiltCard } from "@/components/motion/TiltCard";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

export function WorkExperience() {
  return (
    <section id="experience" className="relative scroll-mt-24 py-20 sm:py-28 lg:py-32">
      <div className="site-container">
        {/* Section Header with 3D Entrance */}
        <ScrollReveal yOffset={24} rotateX={4} className="mb-14 sm:mb-18">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-sage-primary">
            <span>02</span>
            <span className="h-px w-6 bg-sage-muted" />
            <span>Experience</span>
          </div>
          <h2 className="heading-section mt-3 font-heading font-bold text-content-primary">
            Professional track record & hands-on development.
          </h2>
          <p className="mt-3 max-w-2xl text-editorial text-content-secondary">
            Demonstrated engineering experience developing client-facing applications,
            production eCommerce solutions, and financial market software.
          </p>
        </ScrollReveal>

        {/* Experience Timeline */}
        <div className="relative mx-auto flex flex-col gap-10">
          {/* Vertical spine */}
          <div
            className="absolute left-4 top-4 bottom-4 w-px bg-gradient-to-b from-sage-primary/40 via-sage-secondary/20 to-transparent sm:left-6 md:left-8"
            aria-hidden="true"
          />

          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 32, rotateX: 6 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformPerspective: 1000 }}
              className="relative pl-12 sm:pl-16 md:pl-20"
            >
              {/* Timeline marker with animated glow */}
              <div className="absolute left-4 top-3 -translate-x-1/2 sm:left-6 md:left-8">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-sage-primary/50 bg-forest-card shadow-[0_0_14px_rgba(99,117,69,0.35)] transition-transform duration-300 hover:scale-110">
                  <Briefcase className="h-3.5 w-3.5 text-sage-primary" />
                </span>
              </div>

              {/* Card with 3D Tilt */}
              <TiltCard maxTilt={4.5} enableSpotlight={true}>
                <div className="forest-card rounded-2xl p-6 sm:p-8">
                  {/* Header row */}
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-forest-border bg-forest-subtle px-3 py-1 font-mono text-xs text-sage-primary">
                        {exp.status === "Present" ? (
                          <>
                            <span className="h-1.5 w-1.5 rounded-full bg-sage-primary status-pulse" />
                            <span>Current Role</span>
                          </>
                        ) : (
                          <span>Previous Engagement</span>
                        )}
                      </span>

                      <h3 className="heading-card mt-2.5 font-bold text-content-primary">
                        {exp.role}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-sage-secondary">
                        <span className="font-semibold text-content-primary">
                          {exp.company}
                        </span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1 text-content-muted">
                          <MapPin className="h-3.5 w-3.5 text-sage-muted" />
                          {exp.location} ({exp.workMode})
                        </span>
                      </div>
                    </div>

                    {/* Duration */}
                    <div className="inline-flex items-center gap-1.5 rounded-lg border border-forest-border bg-forest-subtle px-3.5 py-1.5 font-mono text-xs text-content-secondary self-start">
                      <Calendar className="h-3.5 w-3.5 text-sage-primary" />
                      <span>{exp.duration}</span>
                    </div>
                  </div>

                  {/* Short overview */}
                  <p className="mt-4 text-sm leading-relaxed text-content-secondary">
                    {exp.summary}
                  </p>

                  {/* Key Contributions */}
                  <div className="mt-6 border-t border-forest-border/40 pt-5">
                    <h4 className="mb-3 font-mono text-xs uppercase tracking-wider text-sage-primary">
                      Key Contributions & Responsibilities
                    </h4>
                    <ul className="space-y-2.5">
                      {exp.highlights.map((item, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2.5 text-sm text-content-secondary">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage-secondary" />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="mt-6 border-t border-forest-border/40 pt-5">
                    <h4 className="mb-2.5 font-mono text-xs uppercase tracking-wider text-content-muted">
                      Core Technologies
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-forest-border bg-forest-subtle/80 px-2.5 py-1 font-mono text-xs text-content-primary transition hover:border-sage-primary/40 hover:bg-forest-elevated"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Education & Certifications Sub-block */}
        <div className="mt-20 pt-12 border-t border-forest-border/50">
          <div className="mb-8">
            <h3 className="font-heading text-xl font-bold text-content-primary">
              Education & Certifications
            </h3>
            <p className="text-xs text-content-muted mt-1">
              Academic foundation and certified multimedia training.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {educationAndCertifications.map((item, idx) => (
              <ScrollReveal
                key={idx}
                delay={idx * 0.08}
                yOffset={20}
                rotateX={4}
                className="h-full"
              >
                <TiltCard maxTilt={5.5} enableSpotlight={true} className="h-full">
                  <div className="forest-card flex h-full flex-col justify-between rounded-xl p-5">
                    <div>
                      <div className="mb-3 flex items-center justify-between">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-forest-border bg-forest-subtle text-sage-primary">
                          {item.type === "degree" ? (
                            <GraduationCap className="h-4 w-4" />
                          ) : (
                            <Award className="h-4 w-4" />
                          )}
                        </span>
                        <span className="rounded-full border border-forest-border bg-forest-subtle px-2 py-0.5 font-mono text-[10px] text-sage-secondary">
                          {item.tag}
                        </span>
                      </div>

                      <h4 className="text-sm font-semibold text-content-primary">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs text-content-secondary">
                        {item.institution}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-forest-border/40 font-mono text-[11px] text-content-muted">
                      {item.duration}
                    </div>
                  </div>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WorkExperience;
