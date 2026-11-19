"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Layers,
  ShoppingBag,
  Cpu,
  Zap,
  CheckCircle2,
} from "lucide-react";
import { TiltCard } from "@/components/motion/TiltCard";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

const pillars = [
  {
    icon: Code2,
    title: "Frontend Engineering",
    description: "Component architecture, responsive layouts, and fluid state management.",
    tag: "React & Next.js",
  },
  {
    icon: Layers,
    title: "Full Stack Development",
    description: "Robust backends, database modeling, and structured server logic.",
    tag: "Node & TypeScript",
  },
  {
    icon: ShoppingBag,
    title: "Shopify Customization",
    description: "Bespoke Liquid themes, custom sections, templates, and cart optimization.",
    tag: "Liquid & Themes",
  },
  {
    icon: Cpu,
    title: "API Integrations",
    description: "Secure payment gateways, market data feeds, and webhook services.",
    tag: "REST & Webhooks",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description: "Code splitting, lazy loading, SEO enhancements, and web vitals tuning.",
    tag: "Lighthouse 90+",
  },
  {
    icon: CheckCircle2,
    title: "Problem Solving",
    description: "Translating business requirements into maintainable, documented code.",
    tag: "Clean Architecture",
  },
];

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 bg-[#111510]/50 backdrop-blur-[2px] border-y border-forest-border/40 py-20 sm:py-28 lg:py-32">
      <div className="site-container">
        {/* Section Header with 3D Depth Entrance */}
        <ScrollReveal yOffset={24} rotateX={4} className="mb-14 sm:mb-18">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-sage-primary">
            <span>01</span>
            <span className="h-px w-6 bg-sage-muted" />
            <span>About Me</span>
          </div>
          <h2 className="heading-section mt-3 font-heading font-bold text-content-primary">
            Engineering with intent, clean patterns & precision.
          </h2>
        </ScrollReveal>

        {/* Two-column layout */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Professional Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between space-y-6 lg:col-span-6"
          >
            <div className="space-y-5">
              <p className="text-editorial text-content-primary font-medium leading-relaxed">
                I&apos;m a Full Stack Developer with professional experience building
                modern web applications, eCommerce platforms, and responsive digital
                experiences. My primary expertise lies in React.js, Next.js,
                TypeScript, Node.js, and Shopify development.
              </p>

              <p className="text-editorial text-content-secondary leading-relaxed">
                I enjoy solving real-world problems through clean architecture,
                reusable components, efficient API integrations, and
                performance-focused development. I also continuously explore new
                technologies and improve my engineering skills.
              </p>
            </div>

            {/* Core credentials card with 3D Tilt */}
            <TiltCard maxTilt={5} enableSpotlight={true}>
              <div className="rounded-2xl border border-forest-border bg-forest-card/70 p-6 backdrop-blur-sm">
                <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-sage-primary">
                  Engineering Highlights
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="border-l border-forest-border pl-3">
                    <div className="font-heading text-2xl font-bold text-content-primary">
                      2+ Years
                    </div>
                    <div className="text-xs text-content-muted">Professional Dev</div>
                  </div>
                  <div className="border-l border-forest-border pl-3">
                    <div className="font-heading text-2xl font-bold text-content-primary">
                      5+ Platforms
                    </div>
                    <div className="text-xs text-content-muted">Delivered & Shipped</div>
                  </div>
                  <div className="border-l border-forest-border pl-3">
                    <div className="font-heading text-2xl font-bold text-content-primary">
                      Shopify & Web
                    </div>
                    <div className="text-xs text-content-muted">Custom Architecture</div>
                  </div>
                  <div className="border-l border-forest-border pl-3">
                    <div className="font-heading text-2xl font-bold text-content-primary">
                      100% Focused
                    </div>
                    <div className="text-xs text-content-muted">Speed & Usability</div>
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Right Column: Architectural Pillars with Staggered 3D Tilt */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-6">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <ScrollReveal
                  key={pillar.title}
                  delay={idx * 0.07}
                  yOffset={24}
                  rotateX={4}
                >
                  <TiltCard
                    maxTilt={7}
                    enableSpotlight={true}
                    className="h-full"
                  >
                    <div className="forest-card group relative flex h-full flex-col justify-between rounded-xl p-5">
                      <div>
                        <div className="mb-3 flex items-center justify-between">
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-forest-border bg-forest-subtle text-sage-primary transition group-hover:border-sage-primary/40 group-hover:bg-forest-elevated">
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="font-mono text-[10px] text-content-muted">
                            0{idx + 1}
                          </span>
                        </div>

                        <h4 className="text-sm font-semibold text-content-primary transition group-hover:text-sage-primary">
                          {pillar.title}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-content-secondary">
                          {pillar.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-forest-border/40">
                        <span className="inline-block rounded-md bg-forest-subtle/80 px-2 py-0.5 font-mono text-[10px] font-medium text-sage-secondary">
                          {pillar.tag}
                        </span>
                      </div>
                    </div>
                  </TiltCard>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
