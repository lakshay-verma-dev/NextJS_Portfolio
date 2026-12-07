"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUp, Mail, Linkedin, Github, Phone } from "lucide-react";
import { MagneticButton } from "@/components/motion/MagneticButton";

const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.footer
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative border-t border-forest-border bg-[#090B09]/80 backdrop-blur-md py-14 sm:py-18"
    >
      <div className="site-container">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Identity */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-sage-primary/30 bg-forest-card font-mono text-xs font-bold text-sage-primary">
                LV
              </span>
              <span className="font-heading text-lg font-bold text-content-primary">
                Lakshay Verma
              </span>
            </div>
            <p className="mt-1.5 text-xs text-content-secondary">
              Full Stack Developer | React.js, Next.js & Shopify
            </p>
          </div>

          {/* Navigation Links */}
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-content-secondary">
            {footerLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="transition duration-200 hover:text-sage-primary hover:underline hover:underline-offset-4"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Socials & Back to Top with Magnetic Feel */}
          <div className="flex items-center gap-3">
            <MagneticButton strength={0.3} activeScale={1.1}>
              <a
                href="tel:+917015698733"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-forest-border bg-forest-card text-content-secondary transition hover:border-sage-primary/40 hover:text-sage-primary"
                title="Call / WhatsApp (+91 7015698733)"
              >
                <Phone className="h-4 w-4" />
              </a>
            </MagneticButton>

            <MagneticButton strength={0.3} activeScale={1.1}>
              <a
                href="mailto:lakshayverma544@gmail.com"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-forest-border bg-forest-card text-content-secondary transition hover:border-sage-primary/40 hover:text-sage-primary"
                title="Email Lakshay"
              >
                <Mail className="h-4 w-4" />
              </a>
            </MagneticButton>

            <MagneticButton strength={0.3} activeScale={1.1}>
              <a
                href="https://linkedin.com/in/lakshay-verma-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-forest-border bg-forest-card text-content-secondary transition hover:border-sage-primary/40 hover:text-sage-primary"
                title="LinkedIn Profile"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </MagneticButton>

            <MagneticButton strength={0.3} activeScale={1.1}>
              <a
                href="https://github.com/lakshay-verma-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-forest-border bg-forest-card text-content-secondary transition hover:border-sage-primary/40 hover:text-sage-primary"
                title="GitHub Profile"
                aria-label="GitHub Profile"
              >
                <Github className="h-4 w-4" />
              </a>
            </MagneticButton>

            <MagneticButton strength={0.3} activeScale={1.1}>
              <button
                type="button"
                onClick={scrollToTop}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-forest-border bg-forest-card text-content-secondary transition hover:border-sage-primary/40 hover:text-sage-primary"
                title="Scroll to Top"
                aria-label="Scroll to top"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
            </MagneticButton>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-forest-border/40 pt-6 text-xs text-content-muted sm:flex-row">
          <p>© {currentYear} Lakshay Verma. All rights reserved.</p>
          <p className="font-mono text-[11px]">
            Designed with thoughtful engineering & dark green aesthetics.
          </p>
        </div>
      </div>
    </motion.footer>
  );
}

export default Footer;
