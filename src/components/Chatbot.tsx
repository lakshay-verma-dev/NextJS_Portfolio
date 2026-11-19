"use client";

import { useState } from "react";
import { chatbot } from "@/assets/Chatbot";
import { MessageCircle, X, Sparkles, ChevronDown } from "lucide-react";
import * as Tooltip from "@radix-ui/react-tooltip";
import { MagneticButton } from "@/components/motion/MagneticButton";

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleQuestion = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {!isOpen ? (
        <Tooltip.Provider delayDuration={100}>
          <Tooltip.Root>
            <Tooltip.Trigger asChild>
              <div>
                <MagneticButton strength={0.3} activeScale={1.1}>
                  <button
                    type="button"
                    onClick={() => setIsOpen(true)}
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-sage-primary/40 bg-forest-card text-sage-primary shadow-xl shadow-black/80 transition duration-300 hover:border-sage-primary hover:bg-forest-elevated hover:shadow-[0_0_20px_rgba(99,117,69,0.3)]"
                    aria-label="Ask questions"
                  >
                    <MessageCircle className="h-5 w-5" />
                  </button>
                </MagneticButton>
              </div>
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content
                side="right"
                className="rounded-lg border border-forest-border bg-forest-card px-2.5 py-1 ml-2 text-xs font-mono text-content-primary shadow-md z-50"
              >
                Quick FAQ
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>
        </Tooltip.Provider>
      ) : (
        <div className="relative w-80 max-w-[calc(100vw-3rem)] rounded-2xl border border-forest-border bg-[#151C16] p-4 shadow-2xl shadow-black/90 backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-forest-border/60 pb-3 mb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-forest-elevated text-sage-primary">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-sage-primary">
                Quick Answers
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="flex h-6 w-6 items-center justify-center rounded-lg border border-forest-border text-content-muted transition hover:bg-forest-card hover:text-content-primary"
              aria-label="Close"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
            {chatbot.map(({ question, answer }, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-forest-border/50 bg-forest-card/50 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleQuestion(idx)}
                  className="flex w-full items-center justify-between p-2.5 text-left text-xs font-medium text-content-primary transition hover:bg-forest-elevated/60"
                >
                  <span>{question}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 shrink-0 text-sage-secondary transition-transform ${
                      openIndex === idx ? "rotate-180 text-sage-primary" : ""
                    }`}
                  />
                </button>
                {openIndex === idx && (
                  <div className="border-t border-forest-border/40 bg-forest-subtle/80 p-2.5 text-xs leading-relaxed text-content-secondary">
                    {answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Chatbot;
