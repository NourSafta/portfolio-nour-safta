"use client";

import { useState } from "react";
import { CheckIcon } from "@heroicons/react/24/outline";

const seatRows = ["A", "B", "C", "D", "E"];
const seatNumbers = [1, 2, 3, 4, 5, 6, 7];
const occupiedSeats = new Set(["A2", "B6", "C4", "D2", "E6"]);
const ticketPrice = 12;

export default function MovieSeatSimulation() {
  const [selectedSeats, setSelectedSeats] = useState(() => new Set());
  const [showtime, setShowtime] = useState("6:30 PM");
  const [confirmed, setConfirmed] = useState(false);

  const toggleSeat = (seat) => {
    setSelectedSeats((current) => {
      const next = new Set(current);
      if (next.has(seat)) next.delete(seat);
      else next.add(seat);
      return next;
    });
    setConfirmed(false);
  };

  const total = (selectedSeats.size * ticketPrice).toFixed(2);
  const seatsSummary = [...selectedSeats].sort().join(", ");

  return (
    <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(14rem,0.7fr)]">
      <fieldset className="min-w-0 rounded-2xl border border-ink/10 bg-paper p-4 sm:p-6">
        <legend className="px-2 font-serif text-xl">Choose your seats</legend>
        <div
          aria-hidden="true"
          className="mx-auto mb-6 mt-2 h-2 w-3/4 max-w-sm rounded-full bg-plum/35"
        />
        <p className="mb-4 text-center font-mono text-sm uppercase tracking-[0.12em] text-ink/60">
          Screen
        </p>

        <div className="mx-auto grid w-full max-w-[26rem] gap-2">
          {seatRows.map((row) => (
            <div
              key={row}
              role="group"
              aria-label={`Row ${row}`}
              className="flex min-w-0 items-start gap-1"
            >
              <span
                aria-hidden="true"
                className="inline-flex size-5 shrink-0 items-center justify-center text-sm font-semibold text-ink/60"
              >
                {row}
              </span>
              <div className="flex min-w-0 flex-1 flex-wrap gap-1">
                {seatNumbers.map((number) => {
                  const seat = `${row}${number}`;
                  const isOccupied = occupiedSeats.has(seat);
                  const isSelected = selectedSeats.has(seat);

                  return (
                    <button
                      type="button"
                      key={seat}
                      disabled={isOccupied}
                      aria-pressed={isSelected}
                      aria-label={`Seat ${seat}, ${
                        isOccupied
                          ? "unavailable"
                          : isSelected
                            ? "selected"
                            : "available"
                      }`}
                      onClick={() => toggleSeat(seat)}
                      className={`inline-flex size-11 shrink-0 items-center justify-center rounded-md border font-mono text-sm transition-colors ${
                        isOccupied
                          ? "cursor-not-allowed border-berry/30 bg-berry/15 text-ink/45"
                          : isSelected
                            ? "border-plum bg-plum text-paper"
                            : "border-ink/20 bg-paper text-ink/75 hover:border-plum hover:bg-plum/10"
                      }`}
                    >
                      {seat}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <ul
          aria-label="Seat availability legend"
          className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-ink/70"
        >
          <li className="inline-flex items-center gap-2">
            <span className="size-3 rounded-sm border border-ink/20 bg-paper" />
            Available
          </li>
          <li className="inline-flex items-center gap-2">
            <span className="size-3 rounded-sm bg-plum" />
            Selected
          </li>
          <li className="inline-flex items-center gap-2">
            <span className="size-3 rounded-sm border border-berry/30 bg-berry/15" />
            Unavailable
          </li>
        </ul>
      </fieldset>

      <section
        aria-labelledby="booking-summary-title"
        className="flex min-w-0 flex-col rounded-2xl border border-ink/10 bg-paper p-4 sm:p-6"
      >
        <h3 id="booking-summary-title" className="font-serif text-2xl">
          Your screening
        </h3>
        <p className="mt-1 text-sm text-ink/65">The Lantern Room · Fictional film</p>

        <label htmlFor="demo-showtime" className="mb-2 mt-5 text-sm font-medium">
          Showtime
        </label>
        <select
          id="demo-showtime"
          value={showtime}
          onChange={(event) => {
            setShowtime(event.target.value);
            setConfirmed(false);
          }}
          className="min-h-11 w-full min-w-0 rounded-xl border border-ink/20 bg-paper px-3 py-2 text-base"
        >
          <option value="4:15 PM">Today · 4:15 PM</option>
          <option value="6:30 PM">Today · 6:30 PM</option>
          <option value="8:45 PM">Today · 8:45 PM</option>
        </select>

        <dl className="mt-5 space-y-3 text-sm">
          <div className="flex items-start justify-between gap-3">
            <dt className="text-ink/65">Selected seats</dt>
            <dd className="max-w-[65%] break-words text-right font-medium">
              {seatsSummary || "None yet"}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-ink/10 pt-3">
            <dt className="text-ink/65">Demo total</dt>
            <dd className="font-semibold">${total}</dd>
          </div>
        </dl>

        <button
          type="button"
          disabled={selectedSeats.size === 0 || confirmed}
          onClick={() => setConfirmed(true)}
          className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-plum px-4 py-2.5 font-semibold text-paper transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <CheckIcon aria-hidden="true" className="size-4" />
          {confirmed ? "Demo reservation confirmed" : "Confirm demo seats"}
        </button>

        <p
          aria-live="polite"
          className="mt-3 min-h-6 text-sm leading-relaxed text-leaf"
        >
          {confirmed
            ? `Demo only: ${selectedSeats.size} seat${
                selectedSeats.size === 1 ? "" : "s"
              } for ${showtime}. No real tickets were issued.`
            : "Choose a few seats to see the mock booking summary update."}
        </p>
      </section>
    </div>
  );
}
