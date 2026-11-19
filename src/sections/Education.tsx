"use client";

import { SectionWrapper } from "@/components/SectionWrapper";
import { SectionHeader } from "@/components/SectionHeader";
import { education } from "@/assets/Education";
import { motion } from "framer-motion";
import { GraduationCap, MapPin, CalendarDays } from "lucide-react";

export function Education() {
  return (
    <SectionWrapper id="education">
      <SectionHeader>Education</SectionHeader>

      <div className="relative w-full">
        {/* Timeline line */}
        <div
          className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-sage-primary/40 via-sage-secondary/20 to-transparent sm:left-1/2 sm:-translate-x-px"
          aria-hidden
        />

        <div className="space-y-8 sm:space-y-10">
          {education.map((item, index) => {
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                viewport={{ once: true, amount: 0.3 }}
                className={`relative flex flex-col sm:flex-row ${
                  isLeft ? "sm:justify-start" : "sm:justify-end"
                }`}
              >
                {/* Marker */}
                <div className="absolute left-4 top-6 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border border-sage-primary/40 bg-forest-card shadow-[0_0_12px_rgba(99,117,69,0.25)] sm:left-1/2">
                  <GraduationCap className="h-4 w-4 text-sage-primary" />
                </div>

                {/* Card */}
                <div
                  className={`ml-12 w-auto sm:ml-0 sm:w-[calc(50%-1.75rem)] ${
                    isLeft ? "sm:mr-auto sm:pr-2" : "sm:ml-auto sm:pl-2"
                  }`}
                >
                  <div className="forest-card group relative overflow-hidden rounded-2xl p-5 sm:p-6">
                    <div className="relative z-10">
                      <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-forest-border bg-forest-subtle px-3 py-1 font-mono text-xs font-medium text-sage-primary">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {item.duration}
                      </span>

                      <h3 className="text-lg font-semibold leading-snug text-content-primary sm:text-xl">
                        {item.degree}
                      </h3>

                      <p className="mt-2 flex items-start gap-2 text-sm text-content-secondary sm:text-base">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sage-secondary" />
                        <span>{item.institution}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
