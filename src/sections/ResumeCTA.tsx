"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Download, Mail, Eye, FileText, CheckCircle2 } from "lucide-react";
import { ResumeViewer } from "@/components/ResumeViewer";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { TiltCard } from "@/components/motion/TiltCard";

export function ResumeCTA() {
  const [showViewer, setShowViewer] = useState(false);

  return (
    <section className="relative scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <ResumeViewer isOpen={showViewer} onClose={() => setShowViewer(false)} />

      <div className="site-container">
        <motion.div
          initial={{ opacity: 0, y: 32, rotateX: 6 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformPerspective: 1200 }}
        >
          <TiltCard maxTilt={3.5} enableSpotlight={true} spotlightColor="rgba(99, 117, 69, 0.22)">
            <div className="forest-card relative overflow-hidden rounded-3xl p-8 sm:p-12 lg:p-16 text-center shadow-2xl shadow-black/70">
              {/* Subtle decorative radial glow */}
              <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(99,117,69,0.08),transparent_70%)]" />

              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-forest-border bg-forest-subtle px-3.5 py-1.5 font-mono text-xs text-sage-primary">
                <FileText className="h-3.5 w-3.5" />
                <span>Curriculum Vitae</span>
              </div>

              {/* Heading */}
              <h2 className="heading-section mx-auto mt-4 max-w-xl font-heading font-bold text-content-primary">
                Interested in my experience?
              </h2>

              {/* Description */}
              <p className="text-editorial mx-auto mt-3 max-w-xl text-content-secondary">
                Explore my professional experience, technical expertise, and
                selected projects.
              </p>

              {/* Action Buttons with Magnetic Pull */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <MagneticButton strength={0.3} activeScale={1.04}>
                  <a
                    href="/resume-lakshayverma.pdf"
                    download="Lakshay_Verma_Resume.pdf"
                    data-cursor-text="PDF"
                    className="group inline-flex items-center gap-2 rounded-full border border-sage-primary/40 bg-[#637545] px-6 py-3.5 text-sm font-semibold text-[#F1F2EC] shadow-xl shadow-black/40 transition hover:bg-[#728750] hover:shadow-[0_0_24px_rgba(99,117,69,0.35)]"
                  >
                    <Download className="h-4 w-4 text-[#F1F2EC] transition group-hover:-translate-y-0.5" />
                    <span>Download Resume</span>
                  </a>
                </MagneticButton>

                <MagneticButton strength={0.25} activeScale={1.03}>
                  <button
                    type="button"
                    onClick={() => setShowViewer(true)}
                    className="inline-flex items-center gap-2 rounded-full border border-forest-border bg-forest-subtle px-5 py-3.5 text-sm font-medium text-content-secondary transition hover:border-forest-borderHover hover:bg-forest-card hover:text-content-primary"
                  >
                    <Eye className="h-4 w-4 text-sage-secondary" />
                    <span>Preview in Browser</span>
                  </button>
                </MagneticButton>

                <MagneticButton strength={0.25} activeScale={1.03}>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-full border border-forest-border bg-forest-subtle px-5 py-3.5 text-sm font-medium text-content-secondary transition hover:border-forest-borderHover hover:bg-forest-card hover:text-content-primary"
                  >
                    <Mail className="h-4 w-4 text-sage-secondary" />
                    <span>Contact Me</span>
                  </a>
                </MagneticButton>
              </div>

              {/* Verification note */}
              <div className="mt-8 flex items-center justify-center gap-2 text-xs font-mono text-content-muted">
                <CheckCircle2 className="h-3.5 w-3.5 text-sage-primary" />
                <span>
                  Updated with latest experience from Seraphic Infolutions & DST
                  Tech
                </span>
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}

export default ResumeCTA;
