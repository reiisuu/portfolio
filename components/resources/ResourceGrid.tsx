import { resourceCategories } from "@/lib/resources";

export function ResourceGrid() {
  return (
    <div className="mt-7 space-y-12 sm:mt-9 sm:space-y-14">
      <p className="max-w-3xl text-sm leading-7 text-foreground/65 sm:text-base sm:leading-8">
        Curated, zero-cost learning paths and student credits to build practical
        skills without stretching your budget.
      </p>
      {resourceCategories.map((category, index) => (
        <section key={category.name} aria-labelledby={`resource-category-${index}`}>
          <div className="mb-6 flex items-center gap-4 border-b border-foreground/10 pb-4">
            <span className="font-mono text-xs tracking-[0.12em] text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h2
              id={`resource-category-${index}`}
              className="font-display text-lg tracking-[0.08em] text-foreground sm:text-xl"
            >
              {category.name}
            </h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {category.resources.map((resource) => (
              <article
                key={resource.title}
                className="flex min-w-0 flex-col rounded-2xl border border-foreground/10 bg-foreground/[0.035] p-6 transition hover:border-accent/40 hover:bg-foreground/[0.055] sm:p-7"
              >
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-accent sm:text-xs">
                    {category.name}
                  </span>
                  <span className="rounded-full border border-foreground/10 bg-foreground/[0.05] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-foreground/65 sm:text-xs">
                    {resource.tag}
                  </span>
                </div>
                <h3 className="text-xl font-medium leading-snug text-foreground sm:text-2xl">
                  {resource.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-foreground/65">
                  {resource.description}
                </p>
                <a
                  href={resource.href}
                  target="_blank"
                  rel="noopener"
                  className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full border border-accent/40 bg-accent/10 px-5 py-3 font-mono text-xs uppercase tracking-[0.1em] text-foreground transition hover:border-accent hover:bg-accent/20 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {resource.cta} <span aria-hidden="true">-&gt;</span>
                </a>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
