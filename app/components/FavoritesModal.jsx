"use client";

import {
  Dialog,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { HeartIcon, XMarkIcon } from "@heroicons/react/24/outline";

const favorites = [
  ["Color", "Purple"],
  ["Flower", "Tulip"],
  ["Genres", "Comedy, adventure, mystery"],
  ["Anime", "Detective Conan, Hunter × Hunter"],
  [
    "K-dramas",
    "You’re Beautiful; City Hunter; Boys Over Flowers; Welcome to Waikiki 2",
  ],
  ["Quote", "“When there’s a will, there’s a way.”"],
  ["Animal", "Horse"],
  ["Food", "Pizza, lasagna, bibimbap, sushi"],
  [
    "Hobbies",
    "Solving mysteries and escape rooms; games; photography; yoga",
  ],
  ["Bucket list", "Japan, South Korea, Switzerland"],
];

export default function FavoritesModal({ open, onClose }) {
  return (
    <Dialog open={open} onClose={onClose} className="relative z-[80]">
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-ink/55 backdrop-blur-sm"
      />
      <div className="fixed inset-0 flex items-end justify-center overflow-y-auto p-2 sm:items-center sm:p-5">
        <DialogPanel className="relative my-auto w-full max-w-2xl rounded-2xl border border-ink/10 bg-paper p-5 shadow-2xl sm:p-8">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close favorites"
            className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full border border-ink/15 transition-colors hover:bg-ink/5"
          >
            <XMarkIcon aria-hidden="true" className="size-5" />
          </button>

          <div className="mb-7 flex items-start gap-3 pr-12">
            <HeartIcon aria-hidden="true" className="mt-1 size-7 shrink-0 text-berry" />
            <div>
              <p className="mb-2 font-mono text-sm uppercase tracking-[0.16em] text-plum">
                The personal page
              </p>
              <DialogTitle className="font-serif text-3xl">
                A few things I love.
              </DialogTitle>
            </div>
          </div>

          <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] gap-3">
            {favorites.map(([label, value]) => (
              <div
                key={label}
                className="min-w-0 rounded-xl border border-ink/10 bg-paper/75 p-4"
              >
                <dt className="mb-1 font-mono text-sm uppercase tracking-[0.12em] text-berry">
                  {label}
                </dt>
                <dd className="break-words text-sm leading-relaxed text-ink/85">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
