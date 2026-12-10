"use client";

import { Check, CheckCheck, Code2, Compass, Sparkles } from "lucide-react";
import { useApproachReveal } from "@/components/approach-reveal-provider";

const steps = [
  {
    icon: Compass,
    title: "Understand the problem",
    sentence: "I take time to understand how a process currently works before deciding what could be improved.",
  },
  {
    icon: Code2,
    title: "Build something useful",
    sentence: "I enjoy turning ideas into practical applications that are clear and easy for people to use.",
  },
  {
    icon: CheckCheck,
    title: "Check the details",
    sentence: "I test my work, validate information, and make sure the finished result does what it's supposed to.",
  },
];

export function ApproachCards() {
  const { revealedSteps, revealStep } = useApproachReveal();

  return (
    <ol className="mt-6 grid gap-4 md:grid-cols-3">
      {steps.map(({ icon: Icon, title, sentence }, index) => {
        const open = revealedSteps.has(index);
        const titleId = `approach-title-${index}`;
        const revealId = `approach-reveal-${index}`;

        return (
          <li key={title} className="card overflow-hidden">
            <button
              type="button"
              aria-expanded={open}
              aria-disabled={open}
              aria-labelledby={titleId}
              aria-controls={revealId}
              onClick={() => revealStep(index)}
              className="approach-card group flex h-full w-full flex-col rounded-2xl border border-transparent p-5 text-left outline-offset-[-4px] aria-expanded:border-accent/60 aria-expanded:bg-mist hover:border-accent/40 aria-disabled:cursor-default sm:p-6"
            >
              <span className="flex w-full items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl border border-line bg-mist text-teal group-aria-expanded:bg-teal group-aria-expanded:text-white">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <span className="eyebrow flex items-center gap-2 text-teal">
                  <Check size={14} className="invisible group-aria-expanded:visible" aria-hidden="true" />
                  Step <span className="approach-number">0{index + 1}</span>
                </span>
              </span>
              <span id={titleId} className="mt-4 font-display text-[23px] leading-tight font-bold">{title}</span>
              <span className="mt-4 grid w-full flex-1 items-center border-t border-line pt-3">
                <span id={revealId} aria-hidden={!open} className="approach-reveal col-start-1 row-start-1 text-sm leading-relaxed text-ink">
                  {sentence}
                </span>
                <span aria-hidden="true" className="approach-prompt col-start-1 row-start-1 flex items-center gap-2 text-sm font-semibold text-teal">
                  <Sparkles size={16} /> Peek under the hood!
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
