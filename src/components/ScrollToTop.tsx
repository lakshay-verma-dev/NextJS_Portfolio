"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import * as Tooltip from "@radix-ui/react-tooltip";
import { MagneticButton } from "@/components/motion/MagneticButton";

export const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  if (!hasMounted) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isVisible && (
        <Tooltip.Provider delayDuration={100}>
          <Tooltip.Root>
            <Tooltip.Trigger asChild>
              <div>
                <MagneticButton strength={0.3} activeScale={1.1}>
                  <button
                    type="button"
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-sage-primary/40 bg-forest-card text-sage-primary shadow-xl shadow-black/80 transition duration-300 hover:border-sage-primary hover:bg-forest-elevated hover:shadow-[0_0_20px_rgba(99,117,69,0.3)]"
                    aria-label="Scroll to top"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                </MagneticButton>
              </div>
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content
                side="left"
                className="rounded-lg border border-forest-border bg-forest-card px-2.5 py-1 mr-2 text-xs font-mono text-content-primary shadow-md z-50"
              >
                Back to top
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>
        </Tooltip.Provider>
      )}
    </div>
  );
};

export default ScrollToTop;
