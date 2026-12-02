"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { DotMatrixText } from "@/components/ui/DotMatrixText";
import { ProjectCarousel } from "@/components/projects/ProjectCarousel";
import { GlyphMeter } from "@/components/education/GlyphMeter";
import { ExperienceList } from "@/components/experience/ExperienceList";
import { CertificationFolders } from "@/components/certifications/CertificationFolders";
import { ResourceGrid } from "@/components/resources/ResourceGrid";
import { bio, certCategories, ctfCompetitions, education, experience, organizations, photo, projects } from "@/lib/data";

export function SectionContainer({ activeTab }: { activeTab: string }) {
  const label = activeTab.toUpperCase();
  return (
    <section id="portfolio-sections" className="mx-auto h-[calc(100svh-5rem)] min-h-[38rem] w-full max-w-6xl scroll-mt-28 px-[clamp(1rem,5vw,2.5rem)] pb-10 pt-8 sm:pb-12 sm:pt-10 lg:px-10 lg:pb-14 lg:pt-12">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          className="h-full min-h-0"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.15 }}
        >
          <GlassPanel className="flex h-full min-h-0 min-w-0 flex-col overflow-y-auto overscroll-contain p-[clamp(1.25rem,4vw,3rem)] [scrollbar-color:var(--accent)_transparent] [scrollbar-width:thin]">
            <DotMatrixText className="shrink-0 text-3xl text-accent sm:text-4xl">{label}</DotMatrixText>
            {activeTab === "about" ? (
              <div className="mt-8 grid min-w-0 gap-8 md:mt-10 md:grid-cols-[minmax(16rem,0.8fr)_minmax(0,1.2fr)] md:items-center md:gap-12">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-foreground/15 bg-foreground/[0.06]">
                  <Image
                    src={photo}
                    alt="Portrait"
                    fill
                    sizes="(max-width: 767px) 100vw, 320px"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/50">
                    Profile // Builder-defender
                  </p>
                  <p className="max-w-2xl text-base leading-8 text-foreground/70 sm:text-lg sm:leading-9">
                    {bio}
                  </p>
                </div>
              </div>
            ) : activeTab === "projects" ? (
              <ProjectCarousel projects={projects} />
            ) : activeTab === "education" ? (
              <div className="flex flex-1 items-center">
                <GlyphMeter stages={education} />
              </div>
            ) : activeTab === "experience" ? (
              <ExperienceList workEntries={experience} organizationEntries={organizations} />
            ) : activeTab === "ctfs" ? (
              <ExperienceList
                workEntries={ctfCompetitions}
                organizationEntries={[]}
                showCategories={false}
              />
            ) : activeTab === "certifications" ? (
              <div className="flex flex-1 items-center">
                <CertificationFolders categories={certCategories} />
              </div>
            ) : activeTab === "resources" ? (
              <ResourceGrid />
            ) : (
              <p className="mt-6 max-w-xl text-sm leading-6 text-foreground/60 sm:mt-8 sm:text-base sm:leading-normal">
                This portfolio section is not configured.
              </p>
            )}
          </GlassPanel>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
