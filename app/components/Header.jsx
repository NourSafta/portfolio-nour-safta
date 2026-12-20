"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowDownTrayIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { assets } from "../../assets/assets";
import Doodle from "./Doodle";

export default function Header() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="page-shell flex min-h-[88svh] scroll-mt-0 items-center pb-16 pt-28 sm:pb-20 sm:pt-32"
    >
      <div className="grid w-full items-center gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(17rem,0.9fr)] md:gap-12 lg:gap-20">
        <div className="min-w-0">
          <p className="mb-5 flex items-center gap-2 font-mono text-sm font-medium uppercase tracking-[0.16em] text-plum sm:text-sm">
            <Doodle kind="spark" className="size-5 shrink-0 text-berry" />
            Software engineer · Tunisia
          </p>

          <h1
            id="hero-title"
            className="max-w-[13ch] font-serif text-[clamp(3rem,8vw,6.75rem)] leading-[0.98] tracking-[-0.045em] text-ink"
          >
            Thoughtful software, built with curiosity.
          </h1>

          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-ink/75 sm:text-xl">
            Hey, I&apos;m Nour Safta — a Software Engineer based in Tunisia.
          </p>

          <div className="mt-7 max-w-xl">
            <button
              type="button"
              aria-expanded={showIntro}
              aria-controls="hero-intro"
              onClick={() => setShowIntro((visible) => !visible)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/15 bg-paper/80 px-4 py-2 text-sm font-medium text-plum transition-colors hover:bg-plum/10"
            >
              {showIntro ? "A little more about me" : "Read a little about me"}
              <ArrowRightIcon
                aria-hidden="true"
                className={`size-4 transition-transform ${
                  showIntro ? "rotate-90" : ""
                }`}
              />
            </button>
            <div
              id="hero-intro"
              hidden={!showIntro}
              className="mt-4 border-l-2 border-berry pl-4 text-pretty text-base leading-relaxed text-ink/75 sm:pl-5 sm:text-lg"
            >
              <p>
                I build smooth UIs, explore digital mysteries, and have a soft
                spot for clean code and K-dramas. With experience in front-end
                development, AI, and cybersecurity, I create secure, thoughtful
                apps that look as good as they perform. Driven by curiosity and
                a love for detail, I approach every project like a detective —
                solving tech puzzles and dreaming up the next big thing.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 min-[26rem]:flex-row min-[26rem]:flex-wrap">
            <a
              href="#work"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-plum px-6 py-3 text-center font-semibold text-paper transition-transform hover:-translate-y-0.5"
            >
              Explore selected work
              <ArrowRightIcon aria-hidden="true" className="size-4" />
            </a>
            <a
              href="/nour-resume.pdf"
              download
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-ink/20 bg-paper px-6 py-3 text-center font-semibold text-ink transition-colors hover:bg-ink/5"
            >
              Download résumé
              <ArrowDownTrayIcon aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>

        <figure className="mx-auto w-full max-w-[25rem] px-2 sm:px-5 md:px-2">
          <div className="rotate-[1deg] rounded-2xl border border-ink/15 bg-paper p-3 shadow-[0_16px_48px_-24px_color-mix(in_srgb,var(--ink)_45%,transparent)] sm:p-4">
            <Image
              src={assets.profile_img}
              alt="Nour Safta, software engineer based in Tunisia"
              width={800}
              height={1000}
              sizes="(max-width: 767px) 85vw, (max-width: 1200px) 38vw, 25rem"
              className="aspect-[4/5] w-full rounded-xl object-cover object-center"
              priority
            />
            <figcaption className="flex items-center justify-between gap-3 px-2 py-4">
              <span className="font-serif text-lg text-ink/80">
                Built with curiosity.
              </span>
              <span className="flex items-center gap-2 rounded-full border border-berry/30 px-3 py-1 font-mono text-sm uppercase tracking-wider text-berry">
                Tunis, Tunisia
                <Doodle kind="tulip" className="size-5 shrink-0" />
              </span>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
