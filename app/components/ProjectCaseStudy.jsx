import Image from "next/image";
import Link from "next/link";
import { ArrowLeftIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { assets } from "../../assets/assets";
import ProjectSimulationLauncher from "./ProjectSimulationLauncher";

export default function ProjectCaseStudy({ project }) {
  return (
    <div className="min-h-svh bg-paper text-ink">
      <a
        href="#project-content"
        className="sr-only fixed left-4 top-4 z-[100] rounded-full bg-plum px-5 py-3 font-medium text-paper focus:not-sr-only"
      >
        Skip to project details
      </a>

      <header className="border-b border-ink/10 bg-paper/90 backdrop-blur">
        <div className="page-shell flex min-h-16 items-center justify-between gap-4">
          <Link
            href="/#top"
            aria-label="Nour Safta, home"
            className="rounded-sm"
          >
            <Image
              src={assets.logo}
              alt="Nour Safta"
              width={152}
              height={42}
              className="h-auto w-28 sm:w-36"
              priority
            />
          </Link>
          <Link
            href="/#work"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-sm font-medium transition-colors hover:bg-plum/10 hover:text-plum"
          >
            <ArrowLeftIcon aria-hidden="true" className="size-4" />
            <span>All projects</span>
          </Link>
        </div>
      </header>

      <main id="project-content" className="page-shell py-10 sm:py-16">
        <article className="mx-auto max-w-5xl">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink/65">
              <li>
                <Link href="/#work" className="underline underline-offset-4">
                  Selected work
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">
                {project.title}
              </li>
            </ol>
          </nav>

          <header className="mb-8 max-w-3xl">
            <p className="mb-3 font-mono text-sm uppercase tracking-[0.14em] text-plum">
              {project.category}
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,7vw,5rem)] leading-tight text-ink">
              {project.title}
            </h1>
            <p className="mt-4 font-serif text-xl text-ink/65">
              {project.description}
            </p>
          </header>

          <figure className="overflow-hidden rounded-2xl border border-ink/15 bg-paper/70 p-2 shadow-sm sm:p-3">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-ink/5 sm:aspect-[16/9]">
              <Image
                src={project.bgImage}
                alt={`${project.title} project screenshot`}
                fill
                sizes="(max-width: 900px) calc(100vw - 3rem), 70rem"
                className="object-contain"
                priority
              />
            </div>
            <figcaption className="flex items-center justify-between gap-3 px-2 py-3 text-sm text-ink/65 sm:px-3">
              <span>Project material from Nour&apos;s portfolio.</span>
              <span className="hidden font-mono text-sm uppercase tracking-wide sm:inline">
                Project archive
              </span>
            </figcaption>
          </figure>

          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(14rem,0.7fr)] lg:gap-14">
            <section aria-labelledby="overview-title" className="min-w-0">
              <p className="mb-2 font-mono text-sm uppercase tracking-[0.14em] text-plum">
                Project notes
              </p>
              <h2
                id="overview-title"
                className="font-serif text-3xl sm:text-4xl"
              >
                Project overview
              </h2>
              <div className="mt-5 max-w-prose space-y-5 text-base leading-relaxed text-ink/80 sm:text-lg">
                {project.fullDescription.split(/\n\s*\n/).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>

            <aside className="h-fit min-w-0 rounded-2xl border border-ink/15 bg-paper/70 p-5 sm:p-6">
              <h2 className="font-serif text-2xl">Explore this work</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">
                Browse the project notes, return to the archive, or open the
                public source when one is available.
              </p>
              <div className="mt-5 flex flex-col items-start gap-3">
                <Link
                  href="/#work"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-plum px-4 py-2 text-sm font-semibold text-paper transition-transform hover:-translate-y-0.5"
                >
                  <ArrowLeftIcon aria-hidden="true" className="size-4" />
                  Back to all work
                </Link>
                {project.source && (
                  <a
                    href={project.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-sm font-medium text-plum hover:bg-plum/10"
                  >
                    View source on GitHub
                    <ArrowUpRightIcon
                      aria-hidden="true"
                      className="size-4"
                    />
                  </a>
                )}
                {!project.source && (
                  <p className="text-sm text-ink/60">
                    Project source is not publicly available.
                  </p>
                )}
                <a
                  href="https://www.linkedin.com/in/nour-safta-6464a7147/overlay/1726761769717/single-media-viewer/?profileId=ACoAACN9fNYBLnXr17wFrhce-wM-d_1RGlu7gnk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-plum underline decoration-ink/25 underline-offset-4 hover:decoration-plum"
                >
                  View portfolio PDF
                </a>
              </div>
            </aside>
          </div>

          {project.demoId && (
            <ProjectSimulationLauncher
              demoId={project.demoId}
              projectTitle={project.title}
            />
          )}

          <nav
            aria-label="Project navigation"
            className="mt-12 border-t border-ink/15 pt-6"
          >
            <Link
              href="/#work"
              className="inline-flex min-h-11 items-center gap-2 rounded-sm font-medium text-plum underline decoration-ink/20 underline-offset-4 hover:decoration-plum"
            >
              <ArrowLeftIcon aria-hidden="true" className="size-4" />
              Explore more projects
            </Link>
          </nav>
        </article>
      </main>
    </div>
  );
}
