"use client";

import { useEffect, useState } from "react";
import { ArrowRightIcon, ArrowPathIcon } from "@heroicons/react/24/outline";

const simulationLoaders = {
  "movie-seat": () => import("./simulations/MovieSeatSimulation"),
  darkshare: () => import("./simulations/DarkShareSimulation"),
};

export default function ProjectSimulationLauncher({ demoId, projectTitle }) {
  const [LoadedSimulation, setLoadedSimulation] = useState(null);
  const [loadState, setLoadState] = useState("idle");
  const [resetKey, setResetKey] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setIsReady(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const launchSimulation = async () => {
    const load = simulationLoaders[demoId];
    if (!load || loadState === "loading") return;

    setLoadState("loading");

    try {
      const demoModule = await load();
      setLoadedSimulation(() => demoModule.default);
      setLoadState("ready");
    } catch {
      setLoadState("error");
    }
  };

  return (
    <section
      aria-labelledby="simulation-title"
      className="mt-12 scroll-mt-24 rounded-2xl border border-plum/25 bg-paper/80 p-5 sm:p-8"
    >
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="mb-2 font-mono text-sm uppercase tracking-[0.14em] text-plum">
            Simulation · fictional data
          </p>
          <h2 id="simulation-title" className="font-serif text-3xl">
            Try the {projectTitle} walkthrough
          </h2>
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-ink/70">
            This is an interactive portfolio demo using invented examples. It
            does not connect to the original project or save visitor data.
          </p>
        </div>
        {LoadedSimulation && (
          <button
            type="button"
            onClick={() => setResetKey((key) => key + 1)}
            className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-sm font-medium transition-colors hover:bg-ink/5"
          >
            <ArrowPathIcon aria-hidden="true" className="size-4" />
            Reset demo
          </button>
        )}
      </div>

      {LoadedSimulation ? (
        <LoadedSimulation key={resetKey} />
      ) : (
        <div>
          <button
            type="button"
            onClick={launchSimulation}
            disabled={!isReady || loadState === "loading"}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-plum px-5 py-2.5 font-semibold text-paper transition-opacity hover:opacity-85 disabled:cursor-wait disabled:opacity-70"
          >
            {!isReady
              ? "Preparing demo…"
              : loadState === "loading"
                ? "Opening demo…"
                : "Start simulation"}
            <ArrowRightIcon aria-hidden="true" className="size-4" />
          </button>
          {loadState === "error" && (
            <p role="alert" className="mt-3 text-sm text-berry">
              This demo could not be loaded. Please refresh the page and try
              again.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
