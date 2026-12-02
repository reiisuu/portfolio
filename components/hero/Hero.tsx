"use client";

import { DotMatrixText } from "@/components/ui/DotMatrixText";
import { StatusBar } from "@/components/layout/StatusBar";
import { LinksSection } from "@/components/hero/LinksSection";
import { TechCube } from "@/components/cube/TechCube";
import { links, name, role, tagline } from "@/lib/data";

export function Hero({ onNavigate }: { onNavigate: (tab: string) => void }) {
  return (
    <section className="mx-auto flex min-h-[100svh] w-full max-w-7xl flex-col justify-start gap-[clamp(1rem,4vw,2.5rem)] px-[clamp(1rem,5vw,3rem)] py-[clamp(1.25rem,5vw,3rem)] sm:justify-center sm:px-8 lg:px-10">
      <StatusBar />
      <div className="flex min-h-0 flex-1 flex-col gap-[clamp(1.25rem,5vw,3rem)] lg:grid lg:grid-cols-[minmax(0,1.4fr)_minmax(22rem,0.9fr)] lg:items-center lg:gap-10">
        <div className="order-1 flex h-[clamp(20rem,46svh,30rem)] min-h-0 justify-center overflow-visible sm:h-[32rem] sm:min-h-[32rem] lg:order-1 lg:h-[min(72svh,44rem)] lg:min-h-[34rem]">
          <TechCube />
        </div>
        <div className="order-2 flex min-w-0 flex-col justify-center gap-4 pt-3 sm:gap-6 sm:pt-4 lg:order-2 lg:pt-0">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-foreground/60 sm:text-sm">Hi, I am</p>
          <DotMatrixText className="block text-[clamp(2.25rem,12vw,4.5rem)] leading-none text-accent">{name}</DotMatrixText>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-foreground/80 sm:text-xs sm:tracking-[0.16em]">{role}</p>
          <p className="max-w-xl text-pretty text-[clamp(0.9375rem,3.5vw,1.125rem)] leading-7 text-foreground/70 sm:leading-8">{tagline}</p>
          <LinksSection items={links} />
          <div className="grid gap-3">
            <a
              href="#portfolio-sections"
              onClick={() => onNavigate("projects")}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-accent/45 bg-accent/10 px-5 py-3 text-center font-mono text-[10px] uppercase leading-5 tracking-[0.1em] text-foreground transition hover:border-accent hover:bg-accent/20 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-xs"
            >
              Explore Security &amp; Dev Projects -&gt;
            </a>
            <a
              href="#portfolio-sections"
              onClick={() => onNavigate("resources")}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-foreground/20 px-5 py-3 text-center font-mono text-[10px] uppercase leading-5 tracking-[0.1em] text-foreground/75 transition hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-xs"
            >
              Free Student Tech Roadmap -&gt;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
