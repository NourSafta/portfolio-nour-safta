"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpIcon, HeartIcon } from "@heroicons/react/24/outline";
import { assets } from "../../assets/assets";

const socials = [
  ["GitHub", "https://github.com/NourSafta", assets.github],
  [
    "LinkedIn",
    "https://www.linkedin.com/in/nour-safta-6464a7147/",
    assets.linkedin,
  ],
  ["Instagram", "https://www.instagram.com/nour.safta/", assets.instagram],
  ["WhatsApp", "https://wa.me/21653299043", assets.whatsapp],
];

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <footer className="border-t border-ink/15 py-8">
      <div className="page-shell">
        <div className="flex flex-col items-center justify-between gap-6 border-b border-ink/15 pb-7 sm:flex-row">
          <a href="#top" aria-label="Nour Safta, back to top">
            <Image
              src={assets.logo}
              alt="Nour Safta"
              width={152}
              height={42}
              className="h-auto w-32"
            />
          </a>

          <p className="inline-flex items-center gap-2 text-center text-sm text-ink/70">
            Made with curiosity and care
            <HeartIcon aria-hidden="true" className="size-4 text-berry" />
          </p>

          <a
            href="mailto:saftanour@gmail.com"
            className="break-all text-center text-sm font-medium text-plum underline decoration-ink/25 underline-offset-4 hover:decoration-plum"
          >
            saftanour@gmail.com
          </a>
        </div>

        <div className="flex flex-col items-center justify-between gap-5 pt-6 text-sm text-ink/70 sm:flex-row">
          <p>© 2026 Nour Safta. All rights reserved.</p>
          <nav aria-label="Social links">
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-3">
              {socials.map(([label, href, icon]) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm transition-colors hover:text-plum"
                  >
                    <Image
                      src={icon}
                      alt=""
                      width={18}
                      height={18}
                      className="size-[18px] object-contain"
                    />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-4 right-4 z-40 inline-flex size-11 items-center justify-center rounded-full border border-ink/15 bg-paper text-plum shadow-md transition-colors hover:bg-plum hover:text-paper sm:bottom-6 sm:right-6"
        >
          <ArrowUpIcon aria-hidden="true" className="size-5" />
        </button>
      )}
    </footer>
  );
}
