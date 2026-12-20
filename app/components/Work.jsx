"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownIcon, ArrowRightIcon } from "@heroicons/react/24/outline";

const filters = [
  "All projects",
  "Web & mobile",
  "Product design",
  "AI & analytics",
  "Cybersecurity",
  "Hardware",
];

export default function Work({ projects }) {
  const [activeFilter, setActiveFilter] = useState("All projects");
  const [showMore, setShowMore] = useState(false);

  const visibleProjects = useMemo(() => {
    const filtered =
      activeFilter === "All projects"
        ? projects
        : projects.filter((project) => project.category === activeFilter);

    return activeFilter === "All projects" && !showMore
      ? filtered.slice(0, 6)
      : filtered;
  }, [activeFilter, showMore, projects]);

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="scroll-mt-24 border-y border-ink/10 bg-paper/60 py-[var(--section-space)]"
    >
      <div className="page-shell">
        <header className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-sm font-medium uppercase tracking-[0.16em] text-plum">
              Selected work &amp; experiments
            </p>
            <h2 id="work-title" className="font-serif text-4xl sm:text-5xl">
              A few things I&apos;ve made.
            </h2>
            <p className="mt-4 max-w-prose text-pretty leading-relaxed text-ink/70">
              {projects.length} projects across software, design, data, and the
              occasional circuit board. Explore the stories behind them.
            </p>
          </div>

        </header>

        <div
          className="mb-8 flex max-w-full flex-wrap gap-2 py-1"
          aria-label="Filter projects by discipline"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={`min-h-11 shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                activeFilter === filter
                  ? "border-plum bg-plum text-paper"
                  : "border-ink/15 bg-paper text-ink/80 hover:border-plum/50 hover:text-plum"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,18rem),1fr))] gap-5 xl:gap-7">
          {visibleProjects.map((project, index) => (
            <article
              id={project.id}
              key={project.id}
              className="group min-w-0 scroll-mt-28 overflow-hidden rounded-2xl border border-ink/15 bg-paper shadow-sm transition-shadow hover:shadow-lg"
            >
              <Link
                href={`/projects/${project.id}`}
                className="block rounded-sm"
                aria-label={`Read the ${project.title} case study`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-ink/5">
                  <Image
                    src={project.bgImage}
                    alt={`${project.title} project screenshot`}
                    fill
                    sizes="(max-width: 620px) calc(100vw - 2rem), (max-width: 900px) 50vw, (max-width: 1280px) 33vw, 28rem"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                    priority={index < 3}
                  />
                  <span className="absolute left-3 top-3 rounded-full border border-ink/10 bg-paper/95 px-3 py-1 font-mono text-sm uppercase tracking-wide text-plum backdrop-blur-sm">
                    {project.category}
                  </span>
                  {project.demoId && (
                    <span className="absolute bottom-3 right-3 rounded-full bg-berry px-3 py-1 text-sm font-semibold text-paper">
                      Interactive demo
                    </span>
                  )}
                </div>

                <div className="flex items-start justify-between gap-4 p-5 sm:p-6">
                  <div className="min-w-0">
                    <p className="mb-2 font-mono text-sm uppercase tracking-wider text-ink/60">
                      {project.description}
                    </p>
                    <h3 className="font-serif text-2xl text-ink transition-colors group-hover:text-plum">
                      {project.title}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink/70">
                      {project.cardSummary || project.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-leaf">
                      Read case study
                      <ArrowRightIcon aria-hidden="true" className="size-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {activeFilter === "All projects" && projects.length > 6 && (
          <button
            type="button"
            onClick={() => setShowMore((visible) => !visible)}
            aria-expanded={showMore}
            className="mx-auto mt-8 inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/20 bg-paper px-5 py-2.5 font-medium transition-colors hover:bg-ink/5"
          >
            {showMore ? "Show fewer projects" : `Show all ${projects.length} projects`}
            <ArrowDownIcon
              aria-hidden="true"
              className={`size-4 transition-transform ${showMore ? "rotate-180" : ""}`}
            />
          </button>
        )}

        <p className="mt-12 text-center text-sm text-ink/70">
          Prefer a PDF format?{" "}
          <a
            href="https://www.linkedin.com/in/nour-safta-6464a7147/overlay/1726761769717/single-media-viewer/?profileId=ACoAACN9fNYBLnXr17wFrhce-wM-d_1RGlu7gnk"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-plum underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-plum"
          >
            View my portfolio PDF here
          </a>
          .
        </p>
      </div>
    </section>
  );
}
