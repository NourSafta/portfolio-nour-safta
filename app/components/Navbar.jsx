"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRightIcon,
  Bars3Icon,
  HeartIcon,
  MoonIcon,
  SunIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { assets } from "../../assets/assets";
import FavoritesModal from "./FavoritesModal";

const sections = [
  ["top", "Home"],
  ["work", "Selected work"],
  ["about", "About"],
  ["services", "Services"],
  ["contact", "Contact"],
];

export default function Navbar({ onChatClick }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const mobileNavRef = useRef(null);
  const menuButtonRef = useRef(null);
  const returnFocusToMenuRef = useRef(false);

  useEffect(() => {
    let frame = 0;

    const updateScrollState = () => {
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        frame = 0;
        setIsScrolled(window.scrollY > 24);

        const activePosition = window.scrollY + window.innerHeight / 3;
        const currentSection = [...sections]
          .reverse()
          .find(([id]) => {
            const section = document.getElementById(id);
            return section && section.offsetTop <= activePosition;
          });
        setActiveSection(currentSection?.[0] ?? "top");

        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const percentage =
          scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
        setScrollProgress(Math.min(100, Math.max(0, percentage)));
      });
    };

    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      setIsMenuOpen(false);
      window.requestAnimationFrame(() => menuButtonRef.current?.focus());
    };

    window.addEventListener("keydown", closeOnEscape);
    mobileNavRef.current?.querySelector("a")?.focus();

    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle("dark");

    try {
      window.localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // The current theme still works when browser storage is unavailable.
    }
  };

  const openFavorites = () => {
    returnFocusToMenuRef.current = isMenuOpen;
    setIsMenuOpen(false);
    setIsFavoritesOpen(true);
  };

  const closeFavorites = () => {
    setIsFavoritesOpen(false);
    if (!returnFocusToMenuRef.current) return;

    returnFocusToMenuRef.current = false;
    window.requestAnimationFrame(() => menuButtonRef.current?.focus());
  };

  return (
    <>
      <div
        aria-label="Page scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollProgress)}
        role="progressbar"
        className="fixed inset-x-0 top-0 z-[60] h-1 bg-transparent"
      >
        <span
          className="block h-full bg-leaf transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
          isScrolled
            ? "border-b border-ink/10 bg-paper/95 shadow-sm backdrop-blur-lg"
            : "bg-paper/85 backdrop-blur-sm"
        }`}
      >
        <nav aria-label="Primary navigation" className="page-shell">
          <div className="flex min-h-[4.75rem] items-center justify-between gap-3 sm:gap-5">
            <a
              href="#top"
              className="flex min-w-0 shrink items-center rounded-sm"
              aria-label="Nour Safta, home"
              onClick={() => setIsMenuOpen(false)}
            >
              <Image
                src={assets.logo}
                alt="Nour Safta"
                width={152}
                height={42}
                sizes="(max-width: 640px) 7rem, 9.5rem"
                className="h-auto w-28 sm:w-36"
                priority
              />
            </a>

            <ul className="hidden items-center gap-1 rounded-full border border-ink/10 bg-paper/80 p-1 shadow-sm min-[72rem]:flex">
              {sections.map(([id, label]) => (
                <li key={id}>
                  <a
                    aria-current={activeSection === id ? "location" : undefined}
                    className={`block min-h-11 rounded-full px-3 py-2 text-sm font-medium transition-colors focus-visible:relative focus-visible:z-10 ${
                      activeSection === id
                        ? "bg-plum/10 text-plum"
                        : "text-ink/80 hover:bg-ink/5 hover:text-plum"
                    }`}
                    href={`#${id}`}
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => setIsFavoritesOpen(true)}
                  className="flex min-h-11 items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-ink/80 transition-colors hover:bg-berry/10 hover:text-berry"
                >
                  <HeartIcon aria-hidden="true" className="size-4" />
                  Faves
                </button>
              </li>
            </ul>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex size-11 items-center justify-center rounded-full border border-ink/15 bg-paper text-plum transition-colors hover:bg-plum/10"
                aria-label="Toggle color theme"
                title="Toggle color theme"
              >
                <SunIcon aria-hidden="true" className="size-5 dark:hidden" />
                <MoonIcon
                  aria-hidden="true"
                  className="hidden size-5 dark:block"
                />
              </button>

              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setIsMenuOpen((open) => !open)}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-navigation"
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                className="inline-flex size-11 items-center justify-center rounded-full border border-ink/15 bg-paper text-ink transition-colors hover:bg-plum/10 min-[72rem]:hidden"
              >
                {isMenuOpen ? (
                  <XMarkIcon aria-hidden="true" className="size-5" />
                ) : (
                  <Bars3Icon aria-hidden="true" className="size-5" />
                )}
              </button>

              <button
                type="button"
                onClick={onChatClick}
                className="hidden items-center gap-2 rounded-full bg-plum px-4 py-2.5 text-sm font-semibold text-paper transition-transform hover:-translate-y-0.5 focus-visible:ring-offset-2 min-[72rem]:inline-flex"
              >
                <span>Portfolio guide</span>
                <ArrowUpRightIcon aria-hidden="true" className="size-4" />
              </button>
            </div>
          </div>

          {isMenuOpen && (
            <div
              id="mobile-navigation"
              ref={mobileNavRef}
              className="mb-4 rounded-2xl border border-ink/10 bg-paper p-3 shadow-lg min-[72rem]:hidden"
            >
              <ul className="grid gap-1">
                {sections.map(([id, label]) => (
                  <li key={id}>
                    <a
                      aria-current={activeSection === id ? "location" : undefined}
                      href={`#${id}`}
                      onClick={() => setIsMenuOpen(false)}
                      className={`block rounded-xl px-4 py-3 text-base transition-colors hover:bg-plum/10 hover:text-plum ${
                        activeSection === id ? "bg-plum/10 text-plum" : ""
                      }`}
                    >
                      {label}
                    </a>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={openFavorites}
                    className="flex w-full items-center gap-2 rounded-xl px-4 py-3 text-base transition-colors hover:bg-berry/10 hover:text-berry"
                  >
                    <HeartIcon aria-hidden="true" className="size-5" />
                    Favorites
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false);
                      onChatClick?.();
                    }}
                    className="flex w-full items-center justify-between rounded-xl bg-plum px-4 py-3 text-base font-semibold text-paper"
                  >
                    Portfolio guide
                    <ArrowUpRightIcon aria-hidden="true" className="size-5" />
                  </button>
                </li>
              </ul>
            </div>
          )}
        </nav>
      </header>

      <FavoritesModal
        open={isFavoritesOpen}
        onClose={closeFavorites}
      />
    </>
  );
}
