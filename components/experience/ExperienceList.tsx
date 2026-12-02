"use client";

import type { ExperienceEntry } from "@/lib/types";
import { useMemo, useState } from "react";

function initialsFor(company: string) {
  const initials = company
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();
  return initials;
}

function logoSource(source: string) {
  try {
    const url = new URL(source);
    const isWikimediaFile = url.hostname.endsWith("wikimedia.org") && url.pathname.includes("/File:");

    if (isWikimediaFile) {
      const fileName = url.pathname.split("/File:")[1];
      return `https://commons.wikimedia.org/wiki/Special:FilePath/${fileName}`;
    }

    const hasImageExtension = /\.(avif|gif|jpe?g|png|svg|webp)(?:$|[?#])/i.test(url.pathname);
    if (hasImageExtension) return source;

    return `https://www.google.com/s2/favicons?domain=${url.hostname}&sz=128`;
  } catch {
    return source;
  }
}

function DotMatrixLogo({ company, logoSrc }: Pick<ExperienceEntry, "company" | "logoSrc">) {
  const [showFallback, setShowFallback] = useState(false);
  const initials = useMemo(() => initialsFor(company), [company]);
  const resolvedLogo = useMemo(() => logoSource(logoSrc), [logoSrc]);

  return (
    <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border border-foreground/20 bg-background shadow-inner sm:h-28 sm:w-28">
      {!showFallback && resolvedLogo ? (
        // External sources are resolved at runtime and may not be compatible with next/image optimization.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={resolvedLogo}
          alt={`${company} logo`}
          loading="lazy"
          onError={() => setShowFallback(true)}
          className="h-full w-full object-contain p-5 [mix-blend-mode:screen] sm:p-6"
        />
      ) : (
        <>
          <div className="absolute inset-3 grid grid-cols-5 grid-rows-5 gap-1 opacity-75" aria-hidden="true">
            {Array.from({ length: 25 }, (_, index) => (
              <span
                key={index}
                className={`rounded-full ${index % 3 === 0 || index % 7 === 0 ? "bg-accent" : "bg-foreground/35"}`}
              />
            ))}
          </div>
          <span className="relative z-10 font-display text-sm tracking-[0.16em] text-foreground">{initials}</span>
        </>
      )}
    </div>
  );
}

function ExperienceCard({ entry, index }: { entry: ExperienceEntry; index: number }) {
  return (
    <article className="grid gap-6 rounded-2xl border border-foreground/10 bg-foreground/[0.035] p-6 transition hover:border-accent/40 hover:bg-foreground/[0.055] sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-8 sm:p-8">
      <div className="flex items-start justify-center sm:justify-start">
        <DotMatrixLogo company={entry.company} logoSrc={entry.logoSrc} />
      </div>
      <div className="min-w-0">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
              {String(index + 1).padStart(2, "0")} {"// Experience node"}
            </p>
            <h3 className="mt-3 text-2xl font-semibold leading-snug tracking-tight text-foreground">{entry.role}</h3>
            <p className="mt-2 text-base font-medium text-foreground/80">{entry.company}</p>
          </div>
          <span className="shrink-0 font-mono text-xs uppercase tracking-[0.1em] text-foreground/60">
            {entry.period}
          </span>
        </div>
        {entry.achievements.length > 0 && (
          <ul className="mt-6 space-y-4 text-base leading-7 text-foreground/75">
            {entry.achievements.map((achievement) => (
              <li key={achievement} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
        )}
        {entry.actionLinks && entry.actionLinks.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-3">
            {entry.actionLinks.map((actionLink) => (
              <a
                key={actionLink.label}
                href={actionLink.href}
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-accent/40 bg-accent/10 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-foreground transition hover:border-accent hover:bg-accent/20 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-xs"
              >
                {actionLink.label} -&gt;
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export function ExperienceList({
  workEntries,
  organizationEntries,
  showCategories = true,
}: {
  workEntries: ExperienceEntry[];
  organizationEntries: ExperienceEntry[];
  showCategories?: boolean;
}) {
  const [activeCategory, setActiveCategory] = useState<"work" | "organizations">("work");
  const entries = showCategories
    ? activeCategory === "work"
      ? workEntries
      : organizationEntries
    : workEntries;

  return (
    <div className="mt-8 min-w-0 sm:mt-10">
      {showCategories && (
        <div className="flex w-full max-w-2xl flex-col rounded-2xl border border-foreground/15 bg-foreground/[0.04] p-1.5 sm:flex-row sm:rounded-full" aria-label="Experience categories">
          {[
            { id: "work" as const, label: "Work Experience" },
            { id: "organizations" as const, label: "Leadership & Community" },
          ].map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              className={`min-h-11 flex-1 rounded-full px-4 py-2.5 text-center font-mono text-xs uppercase tracking-[0.1em] transition sm:px-6 ${
                activeCategory === category.id
                  ? "bg-accent/25 text-foreground shadow-[0_0_18px_rgba(207,103,227,0.16)]"
                  : "text-foreground/60 hover:text-foreground"
              }`}
              aria-pressed={activeCategory === category.id}
            >
              {category.label}
            </button>
          ))}
        </div>
      )}
      <div className={`${showCategories ? "mt-7" : ""} space-y-6`}>
        {entries.map((entry, index) => (
          <ExperienceCard key={entry.id} entry={entry} index={index} />
        ))}
      </div>
    </div>
  );
}
