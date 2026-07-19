"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndexes, setOpenIndexes] = useState<Set<number>>(new Set());

  function toggle(index: number) {
    setOpenIndexes((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  }

  return (
    <div className="border-b border-zinc-300">
      {items.map((item, index) => {
        const isOpen = openIndexes.has(index);
        return (
          <div key={item.question} className="border-t border-zinc-300">
            <button
              type="button"
              onClick={() => toggle(index)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 py-6 text-left sm:py-8"
            >
              <span className="text-sm font-bold uppercase tracking-wide text-zinc-900 sm:text-base">
                {item.question}
              </span>
              {isOpen ? (
                <ArrowUp
                  className="shrink-0 text-amber-600"
                  size={20}
                  strokeWidth={1.5}
                />
              ) : (
                <ArrowDown
                  className="shrink-0 text-amber-600"
                  size={20}
                  strokeWidth={1.5}
                />
              )}
            </button>
            <div
              className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-in-out ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <p className="mt-4 pb-6 text-zinc-600 sm:pb-8">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
