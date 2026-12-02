"use client";

import { useState } from "react";
import type { EducationStage } from "@/lib/types";

function GlyphSegment({ active }: { active: boolean }) {
  return (
    <span className="grid h-28 w-[4.5rem] grid-cols-2 grid-rows-4 gap-2 rounded-xl border border-foreground/15 bg-foreground/[0.04] p-2.5">
      {Array.from({ length: 8 }, (_, index) => (
        <span
          key={index}
          className={`rounded-[2px] transition-colors duration-300 ${
            active
              ? index % 3 === 0
                ? "bg-accent"
                : "bg-accent/45"
              : "bg-foreground/15"
          }`}
        />
      ))}
    </span>
  );
}

export function GlyphMeter({ stages }: { stages: EducationStage[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = stages[activeIndex] ?? stages[0];

  if (!activeStage) return null;

  return (
    <div className="grid w-full min-w-0 gap-8 md:grid-cols-[minmax(14rem,0.7fr)_minmax(0,1.3fr)] md:items-center md:gap-14">
      <div className="relative flex h-full items-center justify-center md:justify-start">
        <div className="absolute bottom-12 top-12 w-px bg-foreground/15" aria-hidden="true" />
        <div className="relative flex flex-col items-center gap-8">
          {stages.map((stage, index) => (
            <button
              key={`${stage.label}-${stage.school}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
              aria-label={`Show ${stage.label} education`}
              aria-pressed={activeIndex === index}
              className="group relative flex items-center gap-4 rounded-xl p-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:gap-6"
            >
              <GlyphSegment active={activeIndex === index} />
              <span className="absolute left-[5.5rem] whitespace-nowrap font-mono text-xs uppercase tracking-[0.08em] text-foreground/65 transition-colors group-hover:text-foreground/90 sm:left-24 sm:text-sm sm:tracking-[0.1em]">
                {stage.label}
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="min-w-0 rounded-2xl border border-accent/35 bg-accent/[0.06] p-6 sm:p-9">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
          Education node // {String(activeIndex + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-4 text-2xl font-semibold leading-snug text-foreground sm:text-3xl">{activeStage.school}</h3>
        <p className="mt-3 text-base leading-7 text-foreground/80">{activeStage.detail}</p>
        <div className="mt-7 flex flex-wrap gap-3 font-mono text-xs uppercase tracking-[0.1em] text-foreground/65">
          <span className="rounded-full border border-foreground/15 px-4 py-2">{activeStage.label}</span>
          <span className="rounded-full border border-foreground/15 px-4 py-2">{activeStage.period}</span>
        </div>
      </div>
    </div>
  );
}
