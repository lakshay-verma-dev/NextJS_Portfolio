"use client";

import React from "react";
import {
  AppWindow,
  LayoutTemplate,
  ShoppingBag,
  Cpu,
  Gauge,
} from "lucide-react";
import { TiltCard } from "@/components/motion/TiltCard";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

const capabilities = [
  {
    number: "01",
    title: "Full Stack Web Applications",
    description:
      "Building scalable applications using React, Next.js, Node.js, and TypeScript with end-to-end type safety, modern routing, and reliable server-side architecture.",
    icon: AppWindow,
    deliverables: ["Next.js App Router", "Node.js Backends", "Database Models", "REST Services"],
  },
  {
    number: "02",
    title: "Frontend Engineering",
    description:
      "Developing responsive interfaces, reusable components, and smooth user experiences with accessible markup, fluid motion, and pixel-precise design fidelity.",
    icon: LayoutTemplate,
    deliverables: ["Tailwind CSS", "Reusable Components", "Responsive Layouts", "Fluid Interactions"],
  },
  {
    number: "03",
    title: "Shopify Development",
    description:
      "Creating custom Shopify themes, Liquid sections, templates, and eCommerce functionality tailored to maximize store conversion and merchant flexibility.",
    icon: ShoppingBag,
    deliverables: ["Custom Liquid Themes", "Dynamic Sections", "Collection Templates", "Cart Enhancements"],
  },
  {
    number: "04",
    title: "API & Backend Integration",
    description:
      "Connecting applications with REST APIs, third-party services, and database systems, including Stripe checkouts, live market feeds, and cloud media pipelines.",
    icon: Cpu,
    deliverables: ["Payment Gateways", "Live Data Feeds", "Webhook Handlers", "Media Storage"],
  },
  {
    number: "05",
    title: "Performance Optimization",
    description:
      "Improving loading performance, code organization, responsiveness, and maintainability through smart code splitting, asset optimization, and SEO hygiene.",
    icon: Gauge,
    deliverables: ["Core Web Vitals", "Image Pipelines", "Code Splitting", "SEO Best Practices"],
  },
];

export function Capabilities() {
  return (
    <section className="relative scroll-mt-24 py-20 sm:py-28 lg:py-32">
      <div className="site-container">
        {/* Section Header with 3D Reveal */}
        <ScrollReveal yOffset={24} rotateX={4} className="mb-14 sm:mb-18">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-sage-primary">
            <span>04</span>
            <span className="h-px w-6 bg-sage-muted" />
            <span>Capabilities</span>
          </div>
          <h2 className="heading-section mt-3 font-heading font-bold text-content-primary">
            What I engineer & deliver for products and teams.
          </h2>
          <p className="mt-3 max-w-2xl text-editorial text-content-secondary">
            Disciplined software engineering focused on business utility, exceptional user
            feel, and sustainable codebase longevity.
          </p>
        </ScrollReveal>

        {/* Minimal Editorial Cards with 3D Tilt */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal
                key={item.number}
                delay={idx * 0.08}
                yOffset={24}
                rotateX={4}
                className={idx === 0 ? "lg:col-span-2 h-full" : "h-full"}
              >
                <TiltCard maxTilt={5.5} enableSpotlight={true} className="h-full">
                  <div className="forest-card group relative flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7">
                    <div>
                      <div className="mb-6 flex items-center justify-between">
                        <span className="font-mono text-xs text-sage-secondary">
                          {item.number}
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-forest-border bg-forest-subtle text-sage-primary transition group-hover:border-sage-primary/40 group-hover:bg-forest-elevated">
                          <Icon className="h-4 w-4" />
                        </span>
                      </div>

                      <h3 className="heading-card font-bold text-content-primary transition group-hover:text-sage-primary">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-content-secondary">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-forest-border/40 pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {item.deliverables.map((del) => (
                          <span
                            key={del}
                            className="rounded-md bg-forest-subtle px-2 py-0.5 font-mono text-[11px] text-content-muted"
                          >
                            {del}
                          </span>
                        ))}
                      </div>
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

export default Capabilities;
