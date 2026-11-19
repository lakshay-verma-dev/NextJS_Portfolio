"use client";

import React from "react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiRedux,
  SiTailwindcss,
  SiNodedotjs,
  SiPostman,
  SiShopify,
  SiCplusplus,
  SiMongodb,
  SiPostgresql,
  SiGit,
  SiGithub,
  SiBitbucket,
  SiCloudflare,
} from "react-icons/si";
import { FaAws, FaCode } from "react-icons/fa";
import {
  Layout,
  Server,
  Database,
  Globe,
  Layers,
  ShoppingBag,
  Terminal,
  Cpu,
} from "lucide-react";
import { TiltCard } from "@/components/motion/TiltCard";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

interface SkillItem {
  name: string;
  icon?: React.ElementType;
}

interface SkillCategory {
  title: string;
  tagline: string;
  categoryIcon: React.ElementType;
  skills: SkillItem[];
}

const categories: SkillCategory[] = [
  {
    title: "Frontend Development",
    tagline: "High-fidelity, responsive user interfaces",
    categoryIcon: Layout,
    skills: [
      { name: "React.js", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Redux Toolkit", icon: SiRedux },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Responsive Design", icon: Layout },
    ],
  },
  {
    title: "Backend Development",
    tagline: "Scalable server architecture & API services",
    categoryIcon: Server,
    skills: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "RESTful APIs", icon: SiPostman },
      { name: "API Integration", icon: Server },
      { name: "Backend Development", icon: Terminal },
    ],
  },
  {
    title: "Shopify & eCommerce",
    tagline: "Bespoke storefronts & theme customization",
    categoryIcon: ShoppingBag,
    skills: [
      { name: "Shopify Development", icon: SiShopify },
      { name: "Shopify Liquid", icon: FaCode },
      { name: "Custom Liquid Sections", icon: FaCode },
      { name: "Shopify Theme Customization", icon: SiShopify },
      { name: "Shopify Templates", icon: Layers },
      { name: "Storefront Development", icon: ShoppingBag },
      { name: "eCommerce Functionality", icon: Cpu },
    ],
  },
  {
    title: "Programming & Databases",
    tagline: "Computational fundamentals & persistence",
    categoryIcon: Database,
    skills: [
      { name: "C++", icon: SiCplusplus },
      { name: "Object-Oriented Programming", icon: Layers },
      { name: "DBMS", icon: Database },
      { name: "SQL", icon: SiPostgresql },
      { name: "NoSQL", icon: SiMongodb },
    ],
  },
  {
    title: "Tools & Infrastructure",
    tagline: "Version control, edge routing & deployments",
    categoryIcon: Globe,
    skills: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Bitbucket", icon: SiBitbucket },
      { name: "Postman", icon: SiPostman },
      { name: "Cloudflare", icon: SiCloudflare },
      { name: "Domain & DNS Management", icon: Globe },
      { name: "AWS EC2", icon: FaAws },
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 bg-[#111510]/50 backdrop-blur-[2px] border-y border-forest-border/40 py-20 sm:py-28 lg:py-32">
      <div className="site-container">
        {/* Section Header with 3D Entrance */}
        <ScrollReveal yOffset={24} rotateX={4} className="mb-14 sm:mb-18">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-sage-primary">
            <span>03</span>
            <span className="h-px w-6 bg-sage-muted" />
            <span>Technical Expertise</span>
          </div>
          <h2 className="heading-section mt-3 font-heading font-bold text-content-primary">
            Core stack, frameworks & developer tooling.
          </h2>
          <p className="mt-3 max-w-2xl text-editorial text-content-secondary">
            Structured into clear operational disciplines without arbitrary proficiency
            bars — built for real-world production engineering.
          </p>
        </ScrollReveal>

        {/* Skill Category Cards with 3D Tilt */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, idx) => {
            const CategoryIcon = category.categoryIcon;
            return (
              <ScrollReveal
                key={category.title}
                delay={idx * 0.08}
                yOffset={28}
                rotateX={5}
                className="h-full"
              >
                <TiltCard
                  maxTilt={6.5}
                  enableSpotlight={true}
                  className="h-full"
                >
                  <div className="forest-card group flex h-full flex-col justify-between rounded-2xl p-6">
                    <div>
                      {/* Category Header */}
                      <div className="mb-4 flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-forest-border bg-forest-subtle text-sage-primary transition group-hover:border-sage-primary/40 group-hover:bg-forest-elevated">
                          <CategoryIcon className="h-5 w-5" />
                        </span>
                        <div>
                          <h3 className="font-heading text-base font-bold text-content-primary transition group-hover:text-sage-primary">
                            {category.title}
                          </h3>
                          <p className="text-[11px] text-content-muted">
                            {category.tagline}
                          </p>
                        </div>
                      </div>

                      {/* Skills Grid */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {category.skills.map((skill) => {
                          const Icon = skill.icon;
                          return (
                            <div
                              key={skill.name}
                              className="group/item flex items-center gap-2 rounded-lg border border-forest-border bg-forest-subtle/70 px-3 py-1.5 transition-all duration-200 hover:border-sage-primary/40 hover:bg-forest-elevated hover:scale-[1.03]"
                            >
                              {Icon && (
                                <Icon className="h-3.5 w-3.5 text-sage-secondary transition group-hover/item:text-sage-primary" />
                              )}
                              <span className="font-mono text-xs text-content-secondary transition group-hover/item:text-content-primary">
                                {skill.name}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-6 border-t border-forest-border/40 pt-3 flex items-center justify-between text-[11px] font-mono text-content-muted">
                      <span>{category.skills.length} competencies</span>
                      <span className="text-sage-muted">verified in production</span>
                    </div>
                  </div>
                </TiltCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
