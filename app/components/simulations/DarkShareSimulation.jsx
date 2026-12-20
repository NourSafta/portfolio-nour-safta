"use client";

import { useState } from "react";
import { CheckIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";

const sampleAlerts = [
  {
    id: "DEMO-014",
    severity: "High",
    title: "Review a fictional sign-in anomaly",
    summary:
      "A sample sign-in record falls outside the example team’s usual time window.",
    detail:
      "This fixed, invented record is included to demonstrate the review flow. It is not a live event and contains no real account or network information.",
  },
  {
    id: "DEMO-009",
    severity: "Medium",
    title: "Check a sample policy change",
    summary:
      "An illustrative configuration update is waiting for a second look.",
    detail:
      "The sample describes a routine documentation review. No real system configuration is read or changed.",
  },
  {
    id: "DEMO-004",
    severity: "Low",
    title: "Revisit a fictional access note",
    summary:
      "A mock team note has not been reviewed since it was added to this queue.",
    detail:
      "This example shows how an analyst could record a review state in a local interface. It is not connected to an identity provider.",
  },
];

const filters = ["All", "High", "Medium", "Low"];

export default function DarkShareSimulation() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedId, setSelectedId] = useState(sampleAlerts[0].id);
  const [reviewedIds, setReviewedIds] = useState(() => new Set());

  const visibleAlerts = sampleAlerts.filter(
    (alert) => activeFilter === "All" || alert.severity === activeFilter
  );
  const selectedAlert =
    visibleAlerts.find((alert) => alert.id === selectedId) ?? visibleAlerts[0];

  const markReviewed = () => {
    if (!selectedAlert) return;
    setReviewedIds((current) => new Set(current).add(selectedAlert.id));
  };

  return (
    <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(17rem,0.85fr)]">
      <section
        aria-labelledby="alert-queue-title"
        className="min-w-0 rounded-2xl border border-ink/10 bg-paper p-4 sm:p-5"
      >
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 id="alert-queue-title" className="font-serif text-2xl">
              Review queue
            </h3>
            <p className="mt-1 text-sm text-ink/65">
              Three invented records for this walkthrough
            </p>
          </div>
          <ShieldCheckIcon
            aria-hidden="true"
            className="size-6 shrink-0 text-leaf"
          />
        </div>

        <div
          className="mb-4 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter sample alerts by severity"
        >
          {filters.map((filter) => (
            <button
              type="button"
              key={filter}
              aria-pressed={activeFilter === filter}
              onClick={() => {
                setActiveFilter(filter);
                const firstVisible = sampleAlerts.find(
                  (alert) => filter === "All" || alert.severity === filter
                );
                if (firstVisible) setSelectedId(firstVisible.id);
              }}
              className={`min-h-11 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${
                activeFilter === filter
                  ? "border-plum bg-plum text-paper"
                  : "border-ink/15 hover:bg-plum/10 hover:text-plum"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <ul className="grid gap-2">
          {visibleAlerts.map((alert) => {
            const isReviewed = reviewedIds.has(alert.id);
            const isSelected = selectedAlert?.id === alert.id;

            return (
              <li key={alert.id}>
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(alert.id)}
                  className={`flex min-h-16 w-full min-w-0 items-start justify-between gap-3 rounded-xl border p-3 text-left transition-colors ${
                    isSelected
                      ? "border-plum/50 bg-plum/10"
                      : "border-ink/10 bg-paper hover:bg-ink/5"
                  }`}
                >
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-mono text-sm font-semibold text-plum">
                        {alert.id}
                      </span>
                      <span className="text-sm text-ink/65">
                        {alert.severity} priority
                      </span>
                    </span>
                    <span className="mt-1 block break-words text-sm font-medium leading-snug">
                      {alert.title}
                    </span>
                  </span>
                  {isReviewed && (
                    <span className="shrink-0 rounded-full border border-leaf/30 px-2 py-1 text-sm font-medium text-leaf">
                      Reviewed
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section
        aria-labelledby="alert-detail-title"
        className="flex min-w-0 flex-col rounded-2xl border border-ink/10 bg-paper p-4 sm:p-5"
      >
        {selectedAlert ? (
          <>
            <p className="font-mono text-sm uppercase tracking-[0.12em] text-berry">
              {selectedAlert.id} · {selectedAlert.severity} priority
            </p>
            <h3
              id="alert-detail-title"
              className="mt-3 break-words font-serif text-2xl"
            >
              {selectedAlert.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-ink/75">
              {selectedAlert.summary}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink/65">
              {selectedAlert.detail}
            </p>
            <div className="mt-auto pt-6">
              <button
                type="button"
                disabled={reviewedIds.has(selectedAlert.id)}
                onClick={markReviewed}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-plum px-4 py-2.5 font-semibold text-paper transition-opacity hover:opacity-85 disabled:cursor-default disabled:opacity-65"
              >
                <CheckIcon aria-hidden="true" className="size-4" />
                {reviewedIds.has(selectedAlert.id)
                  ? "Marked reviewed"
                  : "Mark as reviewed"}
              </button>
              <p aria-live="polite" className="mt-3 min-h-6 text-sm text-leaf">
                {reviewedIds.has(selectedAlert.id)
                  ? "Review state updated for this demo only."
                  : "Review state is held in memory and resets with the demo."}
              </p>
            </div>
          </>
        ) : (
          <p id="alert-detail-title" className="text-ink/70">
            No example alerts match that filter.
          </p>
        )}
      </section>
    </div>
  );
}
