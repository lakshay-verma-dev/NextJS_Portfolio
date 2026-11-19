"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/motion/MagneticButton";

const navItems = [
  { name: "Home", href: "/#home" },
  { name: "About", href: "/#about" },
  { name: "Experience", href: "/#experience" },
  { name: "Skills", href: "/#skills" },
  { name: "Projects", href: "/#projects" },
  { name: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Track scroll position for background blur
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple active section detection
      const sections = ["home", "about", "experience", "skills", "projects", "contact"];
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={clsx(
          "mx-auto flex w-full max-w-6xl items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-300 sm:px-6 sm:py-3",
          scrolled || isMenuOpen
            ? "border-forest-border bg-[#090B09]/90 shadow-2xl shadow-black/80 backdrop-blur-xl"
            : "border-forest-border/60 bg-[#090B09]/75 backdrop-blur-md"
        )}
      >
        {/* Brand / Logo */}
        <Link
          href="/#home"
          onClick={() => setIsMenuOpen(false)}
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-content-primary"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-sage-primary/30 bg-forest-card font-mono text-xs text-sage-primary transition group-hover:border-sage-primary group-hover:bg-forest-elevated">
            LV
          </span>
          <span className="font-heading font-medium tracking-tight text-content-primary transition group-hover:text-sage-primary">
            Lakshay Verma
          </span>
          <span className="hidden items-center gap-1.5 rounded-full border border-sage-muted/40 bg-forest-subtle/80 px-2 py-0.5 text-[10px] font-medium text-sage-primary xl:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-sage-primary status-pulse" />
            Available
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.replace("#", "");
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={clsx(
                    "relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 sm:text-[13px]",
                    isActive
                      ? "text-sage-primary font-semibold"
                      : "text-content-secondary hover:text-content-primary hover:bg-forest-card/50"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      className="absolute inset-0 -z-10 rounded-full border border-sage-primary/20 bg-forest-card/80"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA with Magnetic Feel */}
        <div className="hidden items-center gap-3 md:flex">
          <MagneticButton strength={0.25} activeScale={1.03}>
            <Link
              href="/#contact"
              data-cursor-text="Talk"
              className="group inline-flex items-center gap-1 rounded-full border border-forest-border bg-forest-card px-3.5 py-1.5 text-xs font-medium text-content-primary transition hover:border-sage-primary/40 hover:bg-forest-elevated"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-sage-primary transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </MagneticButton>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-forest-border bg-forest-card text-content-primary transition hover:bg-forest-elevated md:hidden"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </motion.nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 w-full max-w-6xl overflow-hidden rounded-2xl border border-forest-border bg-[#111510]/95 p-4 shadow-2xl shadow-black/80 backdrop-blur-2xl md:hidden"
          >
            <ul className="flex flex-col gap-1.5">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.replace("/#", "").replace("#", "");
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={clsx(
                        "flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition",
                        isActive
                          ? "border border-sage-primary/20 bg-forest-card text-sage-primary"
                          : "text-content-secondary hover:bg-forest-card hover:text-content-primary"
                      )}
                    >
                      <span>{item.name}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-sage-primary" />
                      )}
                    </Link>
                  </li>
                );
              })}
              <li className="mt-2 border-t border-forest-border/60 pt-3">
                <Link
                  href="/#contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-sage-primary/40 bg-forest-card py-2.5 text-sm font-medium text-sage-primary transition hover:bg-forest-elevated"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
