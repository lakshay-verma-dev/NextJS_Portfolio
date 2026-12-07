"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  Download,
  Eye,
  Linkedin,
  Github,
  Mail,
  MapPin,
  Clock,
  Terminal,
  Sparkles,
  CheckCircle,
  Phone,
} from "lucide-react";
import { ResumeViewer } from "@/components/ResumeViewer";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { TextReveal } from "@/components/motion/TextReveal";
import { TiltCard } from "@/components/motion/TiltCard";

export function Hero() {
  const [showResume, setShowResume] = useState(false);

  return (
    <section
      id="home"
      className="relative flex min-h-[92svh] w-full items-center justify-center pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      <ResumeViewer isOpen={showResume} onClose={() => setShowResume(false)} />

      <div className="site-container relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial introduction and CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start text-left lg:col-span-7"
          >
            {/* Availability & Location badges */}
            <div className="mb-6 flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-forest-border bg-forest-card/90 px-3.5 py-1.5 font-mono text-xs text-content-primary backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-sage-primary status-pulse" />
                <span>Available for new opportunities</span>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full border border-forest-border bg-forest-card/70 px-3 py-1.5 font-mono text-xs text-content-secondary">
                <MapPin className="h-3.5 w-3.5 text-sage-primary" />
                <span>India</span>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full border border-forest-border bg-forest-card/70 px-3 py-1.5 font-mono text-xs text-content-secondary">
                <Clock className="h-3.5 w-3.5 text-sage-primary" />
                <span>2+ Years Experience</span>
              </div>
            </div>

            {/* Intro label */}
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-sage-primary">
              Hello, I&apos;m Lakshay Verma
            </p>

            {/* Main Heading with Staggered Reveal */}
            <h1 className="heading-hero mb-4 font-heading font-bold text-content-primary">
              <TextReveal
                text="Building digital experiences through thoughtful engineering."
                highlightText="thoughtful engineering"
                highlightClassName="text-[#9BA685]"
                delay={0.15}
              />
            </h1>

            {/* Professional Title */}
            <div className="mb-6 inline-flex items-center gap-2 border-l-2 border-sage-primary pl-3.5 text-base font-medium text-sage-primary sm:text-lg">
              <span>Full Stack Developer</span>
              <span className="text-sage-muted">•</span>
              <span className="text-content-secondary">
                MERN, TypeScript, Next.js & Shopify
              </span>
            </div>

            {/* Supporting Description */}
            <p className="text-editorial mb-8 max-w-2xl text-content-secondary">
              I&apos;m a software developer with hands-on experience building
              scalable web applications, modern frontend experiences, REST API
              integrations, and custom Shopify eCommerce solutions. I focus on
              creating performant, responsive, and maintainable digital
              products.
            </p>

            {/* CTAs with Magnetic Depth */}
            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
              {/* Primary CTA */}
              <MagneticButton strength={0.32} activeScale={1.04}>
                <a
                  href="#projects"
                  data-cursor-text="Explore"
                  className="group inline-flex items-center gap-2 rounded-full border border-sage-primary/40 bg-[#637545] px-6 py-3 text-sm font-semibold text-[#F1F2EC] shadow-lg shadow-black/40 transition hover:bg-[#728750] hover:shadow-[0_0_24px_rgba(99,117,69,0.35)]"
                >
                  <span>View My Work</span>
                  <ArrowDown className="h-4 w-4 text-[#F1F2EC] transition group-hover:translate-y-0.5" />
                </a>
              </MagneticButton>

              {/* Secondary CTA: Download Resume */}
              <MagneticButton strength={0.25} activeScale={1.02}>
                <a
                  href="/resume-lakshayverma.pdf"
                  download="Lakshay_Verma_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-forest-border bg-forest-subtle/80 px-5 py-3 text-sm font-medium text-content-secondary transition hover:border-forest-borderHover hover:bg-forest-card hover:text-content-primary"
                >
                  <Download className="h-4 w-4 text-sage-primary" />
                  <span>Download Resume</span>
                </a>
              </MagneticButton>

              {/* Quick View Resume in Modal */}
              <MagneticButton strength={0.2} activeScale={1.02}>
                <button
                  type="button"
                  onClick={() => setShowResume(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-forest-border bg-forest-subtle/60 px-4 py-3 text-sm font-medium text-content-muted transition hover:border-forest-borderHover hover:text-content-primary"
                  title="Preview resume in modal"
                >
                  <Eye className="h-4 w-4 text-sage-secondary" />
                  <span className="hidden sm:inline">Preview PDF</span>
                </button>
              </MagneticButton>
            </div>

            {/* Quick social links */}
            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-forest-border/50 pt-5 text-xs text-content-muted">
              <span>Connect directly:</span>
              <a
                href="https://github.com/lakshay-verma-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 transition hover:text-sage-primary"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <span className="text-forest-border">•</span>
              <a
                href="https://linkedin.com/in/lakshay-verma-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 transition hover:text-sage-primary"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
              <span className="text-forest-border">•</span>
              <a
                href="mailto:lakshayverma544@gmail.com"
                className="flex items-center gap-1.5 transition hover:text-sage-primary"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Email</span>
              </a>
              <span className="text-forest-border">•</span>
              <a
                href="tel:+917015698733"
                className="flex items-center gap-1.5 transition hover:text-sage-primary"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>+91 7015698733</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Developer Architecture Terminal Showcase */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center lg:col-span-5"
          >
            <TiltCard
              maxTilt={7}
              spotlightColor="rgba(99, 117, 69, 0.22)"
              className="w-full max-w-lg rounded-2xl border border-forest-border bg-[#151C16]/85 p-6 shadow-2xl shadow-black/80 backdrop-blur-xl"
            >
              {/* Terminal Header */}
              <div className="mb-4 flex items-center justify-between border-b border-forest-border/60 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#455230]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#637545]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#9BA685]" />
                  <span className="ml-2 font-mono text-[11px] text-content-muted">
                    lakshay@developer:~/profile
                  </span>
                </div>

                <div className="flex items-center gap-1.5 font-mono text-[10px] text-sage-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-sage-primary status-pulse" />
                  <span>AVAILABLE</span>
                </div>
              </div>

              {/* Developer Profile */}
              <div className="space-y-3 font-mono text-xs leading-relaxed text-content-secondary">
                <div className="flex items-center gap-2 text-sage-primary">
                  <Terminal className="h-3.5 w-3.5" />
                  <span className="font-semibold text-content-primary">
                    cat developer.profile.ts
                  </span>
                </div>

                <div className="rounded-xl border border-forest-border/70 bg-[#090B09]/70 p-4 text-[12px] text-content-secondary">
                  <p>
                    <span className="text-sage-muted">const</span>{" "}
                    <span className="font-semibold text-[#9BA685]">
                      developer
                    </span>{" "}
                    = &#123;
                  </p>

                  <p className="pl-4">
                    <span className="text-content-muted">name:</span>{" "}
                    <span className="text-[#F1F2EC]">&quot;Lakshay Verma&quot;</span>,
                  </p>

                  <p className="pl-4">
                    <span className="text-content-muted">role:</span>{" "}
                    <span className="text-[#9BA685]">
                      &quot;Full Stack Developer&quot;
                    </span>
                    ,
                  </p>

                  <p className="pl-4">
                    <span className="text-content-muted">experience:</span>{" "}
                    <span className="text-[#F1F2EC]">&quot;2+ Years&quot;</span>,
                  </p>

                  <p className="pl-4">
                    <span className="text-content-muted">frontend:</span> [
                    <span className="text-[#F1F2EC]">&quot;React.js&quot;</span>,{" "}
                    <span className="text-[#F1F2EC]">&quot;Next.js&quot;</span>,{" "}
                    <span className="text-[#F1F2EC]">&quot;TypeScript&quot;</span>,{" "}
                    <span className="text-[#F1F2EC]">&quot;Tailwind CSS&quot;</span>],
                  </p>

                  <p className="pl-4">
                    <span className="text-content-muted">backend:</span> [
                    <span className="text-[#F1F2EC]">&quot;Node.js&quot;</span>,{" "}
                    <span className="text-[#F1F2EC]">&quot;Express.js&quot;</span>,{" "}
                    <span className="text-[#F1F2EC]">&quot;Python&quot;</span>,{" "}
                    <span className="text-[#F1F2EC]">&quot;FastAPI&quot;</span>],
                  </p>

                  <p className="pl-4">
                    <span className="text-content-muted">databases:</span> [
                    <span className="text-[#F1F2EC]">&quot;PostgreSQL&quot;</span>,{" "}
                    <span className="text-[#F1F2EC]">&quot;DuckDB&quot;</span>,{" "}
                    <span className="text-[#F1F2EC]">&quot;SQL &amp; NoSQL&quot;</span>],
                  </p>

                  <p className="pl-4">
                    <span className="text-content-muted">ecommerce:</span>{" "}
                    <span className="text-[#9BA685]">&quot;Shopify &amp; Liquid&quot;</span>,
                  </p>

                  <p className="pl-4">
                    <span className="text-content-muted">payments:</span> [
                    <span className="text-[#F1F2EC]">&quot;Cashfree&quot;</span>,{" "}
                    <span className="text-[#F1F2EC]">&quot;Stripe&quot;</span>],
                  </p>

                  <p className="pl-4">
                    <span className="text-content-muted">integrations:</span> [
                    <span className="text-[#F1F2EC]">&quot;REST APIs&quot;</span>,{" "}
                    <span className="text-[#F1F2EC]">&quot;Dhan API&quot;</span>,{" "}
                    <span className="text-[#F1F2EC]">&quot;Telegram Bot API&quot;</span>],
                  </p>

                  <p className="pl-4">
                    <span className="text-content-muted">deployment:</span> [
                    <span className="text-[#F1F2EC]">&quot;AWS EC2&quot;</span>,{" "}
                    <span className="text-[#F1F2EC]">&quot;Vercel&quot;</span>,{" "}
                    <span className="text-[#F1F2EC]">&quot;Cloudflare&quot;</span>],
                  </p>

                  <p>&#125;;</p>
                </div>
              </div>

              {/* Expertise Highlights */}
              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-forest-border/60 pt-4">
                {[
                  { value: "2+", label: "Years Exp." },
                  { value: "Full Stack", label: "Development" },
                  { value: "API +", label: "Integrations" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg border border-forest-border/50 bg-forest-subtle/60 p-2.5 text-center"
                  >
                    <div className="font-heading text-sm font-bold text-content-primary">
                      {item.value}
                    </div>
                    <div className="mt-1 font-mono text-[10px] text-sage-primary">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Core Expertise Badges */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {[
                  "Full Stack Development",
                  "Shopify Liquid",
                  "REST API Integration",
                  "Payment Gateways",
                  "Database Management",
                  "Responsive UI/UX",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 rounded-md border border-forest-border/80 bg-forest-subtle/80 px-2 py-1 font-mono text-[10px] text-content-secondary"
                  >
                    <CheckCircle className="h-3 w-3 text-sage-primary" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>

              {/* Terminal Footer */}
              <div className="mt-4 flex items-center justify-between border-t border-forest-border/50 pt-3 font-mono text-[11px] text-content-muted">
                <span className="flex items-center gap-1.5 text-sage-secondary">
                  <Sparkles className="h-3.5 w-3.5 text-sage-primary" />
                  <span>Building scalable digital solutions</span>
                </span>
                <span className="animate-pulse text-sage-primary">_</span>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
