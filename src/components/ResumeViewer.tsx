"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download, FileText, ExternalLink } from "lucide-react";

interface ResumeViewerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeViewer({ isOpen, onClose }: ResumeViewerProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 16 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-forest-border bg-[#090B09] shadow-2xl shadow-black/95"
          >
            {/* Modal Header Bar */}
            <div className="flex items-center justify-between border-b border-forest-border bg-forest-card px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-forest-elevated text-sage-primary">
                  <FileText className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-content-primary">
                    Lakshay Verma – Resume
                  </h3>
                  <span className="font-mono text-[11px] text-content-muted">
                    Full Stack Developer • React.js, Next.js & Shopify
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href="/resume-lakshayverma.pdf"
                  download="Lakshay_Verma_Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-sage-primary/40 bg-forest-elevated px-3 py-1.5 font-mono text-xs text-sage-primary transition hover:bg-forest-subtle"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Download PDF</span>
                </a>

                <a
                  href="/resume-lakshayverma.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-forest-border bg-forest-subtle px-3 py-1.5 font-mono text-xs text-content-secondary transition hover:text-content-primary"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Open Tab</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-forest-border bg-forest-subtle text-content-secondary transition hover:bg-forest-elevated hover:text-content-primary"
                  aria-label="Close resume viewer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Iframe display */}
            <div className="h-full w-full flex-1 bg-[#151C16]">
              <iframe
                src="/resume-lakshayverma.pdf"
                className="h-full w-full border-0"
                title="Lakshay Verma Resume PDF"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

export default ResumeViewer;
