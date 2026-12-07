"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Linkedin,
  Github,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Globe,
  Clock,
  Phone,
  Loader2,
} from "lucide-react";
import { TiltCard } from "@/components/motion/TiltCard";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

export function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    honeypot: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(false);
    setErrorMessage("");
    setSubmitted(false);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(true);
        setErrorMessage(
          data.message || "Unable to send your message right now. Please try again later."
        );
      } else {
        setSubmitted(true);
        setForm({
          name: "",
          email: "",
          subject: "",
          message: "",
          honeypot: "",
        });
      }
    } catch (err) {
      console.error("[Contact Form Network Error]:", err);
      setError(true);
      setErrorMessage("Unable to send your message right now. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-forest-border bg-forest-subtle/70 px-4 py-3 text-sm text-content-primary placeholder:text-content-muted outline-none transition focus:border-[#637545] focus:bg-forest-card focus:ring-1 focus:ring-[#637545]/40";

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 bg-[#111510]/50 backdrop-blur-[2px] border-t border-forest-border/40 py-20 sm:py-28 lg:py-32"
    >
      <div className="site-container">
        {/* Section Header with 3D Entrance */}
        <ScrollReveal yOffset={24} rotateX={4} className="mb-14 sm:mb-18">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-sage-primary">
            <span>06</span>
            <span className="h-px w-6 bg-sage-muted" />
            <span>Get in Touch</span>
          </div>
          <h2 className="heading-section mt-3 font-heading font-bold text-content-primary">
            Have a project in mind? Let&apos;s build something meaningful.
          </h2>
          <p className="mt-3 max-w-2xl text-editorial text-content-secondary">
            Available for full-time engineering roles, high-impact contract work, and
            custom Shopify storefront builds. Let&apos;s connect.
          </p>
        </ScrollReveal>

        {/* Contact Layout */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct channels and location */}
          <motion.div
            initial={{ opacity: 0, y: 24, rotateX: 4 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            style={{ transformPerspective: 1000 }}
            className="flex flex-col justify-between space-y-6 lg:col-span-5"
          >
            <div className="space-y-4">
              {/* Phone / WhatsApp Card with 3D Tilt */}
              <TiltCard maxTilt={5} enableSpotlight={true}>
                <a
                  href="tel:+917015698733"
                  data-cursor-text="Call"
                  className="forest-card group flex items-start gap-4 rounded-2xl p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-forest-border bg-forest-subtle text-sage-primary transition group-hover:border-sage-primary/40 group-hover:bg-forest-elevated">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-content-muted">
                      Phone / WhatsApp
                    </div>
                    <div className="mt-1 truncate text-sm font-semibold text-content-primary transition group-hover:text-sage-primary">
                      +91 7015698733
                    </div>
                    <div className="mt-1 text-xs text-content-secondary">
                      Direct call &amp; WhatsApp • Available Mon–Sat
                    </div>
                  </div>
                </a>
              </TiltCard>

              {/* Email Card with 3D Tilt */}
              <TiltCard maxTilt={5} enableSpotlight={true}>
                <a
                  href="mailto:lakshayverma544@gmail.com"
                  data-cursor-text="Email"
                  className="forest-card group flex items-start gap-4 rounded-2xl p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-forest-border bg-forest-subtle text-sage-primary transition group-hover:border-sage-primary/40 group-hover:bg-forest-elevated">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-content-muted">
                      Direct Email
                    </div>
                    <div className="mt-1 truncate text-sm font-semibold text-content-primary transition group-hover:text-sage-primary">
                      lakshayverma544@gmail.com
                    </div>
                    <div className="mt-1 text-xs text-content-secondary">
                      Typically replies within 24 hours
                    </div>
                  </div>
                </a>
              </TiltCard>

              {/* LinkedIn Card with 3D Tilt */}
              <TiltCard maxTilt={5} enableSpotlight={true}>
                <a
                  href="https://linkedin.com/in/lakshay-verma-dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-text="Connect"
                  className="forest-card group flex items-start gap-4 rounded-2xl p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-forest-border bg-forest-subtle text-sage-primary transition group-hover:border-sage-primary/40 group-hover:bg-forest-elevated">
                    <Linkedin className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-content-muted">
                      LinkedIn Profile
                    </div>
                    <div className="mt-1 truncate text-sm font-semibold text-content-primary transition group-hover:text-sage-primary">
                      linkedin.com/in/lakshay-verma-dev
                    </div>
                    <div className="mt-1 text-xs text-content-secondary">
                      Professional network &amp; recommendations
                    </div>
                  </div>
                </a>
              </TiltCard>

              {/* GitHub Card with 3D Tilt */}
              <TiltCard maxTilt={5} enableSpotlight={true}>
                <a
                  href="https://github.com/lakshay-verma-dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-text="Code"
                  className="forest-card group flex items-start gap-4 rounded-2xl p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-forest-border bg-forest-subtle text-sage-primary transition group-hover:border-sage-primary/40 group-hover:bg-forest-elevated">
                    <Github className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-content-muted">
                      GitHub Profile
                    </div>
                    <div className="mt-1 truncate text-sm font-semibold text-content-primary transition group-hover:text-sage-primary">
                      github.com/lakshay-verma-dev
                    </div>
                    <div className="mt-1 text-xs text-content-secondary">
                      Open-source code &amp; engineering repositories
                    </div>
                  </div>
                </a>
              </TiltCard>
            </div>

            {/* Operational Info Card with 3D Tilt */}
            <TiltCard maxTilt={4} enableSpotlight={true}>
              <div className="rounded-2xl border border-forest-border bg-forest-card/50 p-6">
                <h3 className="font-mono text-xs uppercase tracking-wider text-sage-primary">
                  Work Logistics &amp; Availability
                </h3>
                <div className="mt-4 space-y-3 text-xs text-content-secondary">
                  <div className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 text-sage-secondary shrink-0" />
                    <span>Base: Yamunanagar, Haryana &amp; Mohali, India</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Globe className="h-4 w-4 text-sage-secondary shrink-0" />
                    <span>Open to Remote opportunities worldwide</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-sage-secondary shrink-0" />
                    <span>Flexible overlap with US, UK &amp; Australian timezones</span>
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="forest-card rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <h3 className="font-heading text-lg font-bold text-content-primary">
                Send a Message
              </h3>

              {/* Honeypot field for bot spam prevention (invisible to humans) */}
              <div className="hidden pointer-events-none" aria-hidden="true">
                <label htmlFor="contact_hp">Do not fill this field</label>
                <input
                  type="text"
                  id="contact_hp"
                  name="honeypot"
                  value={form.honeypot}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              {submitted && (
                <div className="flex items-center gap-2.5 rounded-xl border border-sage-primary/40 bg-sage-primary/10 p-4 text-xs font-medium text-sage-primary">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    Thank you! Your message has been sent successfully. I&apos;ll get back to you soon.
                  </span>
                </div>
              )}

              {error && (
                <div className="flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-xs font-medium text-red-300">
                  <AlertCircle className="h-4 w-4 shrink-0 text-red-400 mt-0.5" />
                  <div>
                    <div>{errorMessage || "Unable to send your message right now. Please try again later."}</div>
                    <div className="mt-1.5 text-[11px] text-red-200/80">
                      You can also write directly to{" "}
                      <a
                        href="mailto:lakshayverma544@gmail.com"
                        className="underline text-white font-semibold hover:text-sage-primary"
                      >
                        lakshayverma544@gmail.com
                      </a>{" "}
                      or call{" "}
                      <a
                        href="tel:+917015698733"
                        className="underline text-white font-mono hover:text-sage-primary"
                      >
                        +91 7015698733
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-xs font-mono text-content-secondary">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    required
                    maxLength={100}
                    value={form.name}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="e.g. Sarah Jenkins"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs font-mono text-content-secondary">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    maxLength={254}
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="sarah@company.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="mb-1.5 block text-xs font-mono text-content-secondary">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  id="subject"
                  required
                  maxLength={200}
                  value={form.subject}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="e.g. Next.js Developer Role / Shopify Project"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-xs font-mono text-content-secondary">
                  Project Details / Message *
                </label>
                <textarea
                  name="message"
                  id="message"
                  required
                  rows={5}
                  maxLength={5000}
                  value={form.message}
                  onChange={handleChange}
                  className={`${inputClass} resize-y min-h-[130px]`}
                  placeholder="Tell me about your product, project scope, timeline, and goals..."
                />
              </div>

              <MagneticButton strength={0.2} activeScale={1.02} className="w-full">
                <button
                  type="submit"
                  disabled={loading}
                  data-cursor-text="Send"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-sage-primary/40 bg-[#637545] py-3.5 text-sm font-semibold text-[#F1F2EC] shadow-lg shadow-black/40 transition hover:bg-[#728750] hover:shadow-[0_0_24px_rgba(99,117,69,0.35)] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-[#F1F2EC]" />
                      <span>Sending message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="h-4 w-4 text-[#F1F2EC] transition group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
              </MagneticButton>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
