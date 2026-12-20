"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRightIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
import { assets } from "../../assets/assets";

export default function Contact() {
  const [result, setResult] = useState({ message: "", status: "idle" });

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult({ message: "Sending your message…", status: "pending" });

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", "d11e7263-415f-459d-b955-5e2dc83314ac");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setResult({ message: "Message sent successfully.", status: "success" });
        form.reset();
      } else {
        setResult({
          message: data.message || "Your message could not be sent. Try again.",
          status: "error",
        });
      }
    } catch {
      setResult({
        message: "A network error occurred. Please try again.",
        status: "error",
      });
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-24 border-t border-ink/15 py-[var(--section-space)]"
    >
      <div className="page-shell">
        <header className="mx-auto mb-10 max-w-2xl text-center">
          <EnvelopeIcon
            aria-hidden="true"
            className="mx-auto mb-4 size-8 text-plum"
          />
          <p className="mb-3 font-mono text-sm uppercase tracking-[0.16em] text-plum">
            Get in touch
          </p>
          <h2 id="contact-title" className="font-serif text-4xl sm:text-5xl">
            Let’s start a conversation.
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-ink/70">
            I’m always open to discussing new projects, creative ideas, or
            opportunities to collaborate. Use the form below to reach out.
          </p>
        </header>

        <form
          onSubmit={onSubmit}
          className="mx-auto grid w-full max-w-3xl gap-5 rounded-2xl border border-ink/15 bg-paper/80 p-5 shadow-sm sm:p-8"
        >
          <div className="grid min-w-0 gap-5 sm:grid-cols-2">
            <label className="grid min-w-0 gap-2 text-sm font-medium">
              Your name
              <input
                type="text"
                name="name"
                autoComplete="name"
                required
                placeholder="Enter your name"
                className="min-h-12 w-full min-w-0 rounded-xl border border-ink/20 bg-paper px-4 py-3 text-base text-ink placeholder:text-ink/50"
              />
            </label>
            <label className="grid min-w-0 gap-2 text-sm font-medium">
              Your email
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
                placeholder="Enter your email"
                className="min-h-12 w-full min-w-0 rounded-xl border border-ink/20 bg-paper px-4 py-3 text-base text-ink placeholder:text-ink/50"
              />
            </label>
          </div>

          <label className="grid gap-2 text-sm font-medium">
            Your message
            <textarea
              name="message"
              rows={6}
              required
              placeholder="Tell me a little about what you have in mind"
              className="w-full min-w-0 resize-y rounded-xl border border-ink/20 bg-paper px-4 py-3 text-base leading-relaxed text-ink placeholder:text-ink/50"
            />
          </label>

          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
            <button
              type="submit"
              disabled={result.status === "pending"}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-plum px-6 py-3 font-semibold text-paper transition-colors hover:bg-plum/90 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
            >
              {result.status === "pending" ? "Sending…" : "Send a message"}
              <ArrowRightIcon aria-hidden="true" className="size-4" />
            </button>
            {result.message && (
              <p
                aria-live="polite"
                role="status"
                className={`text-sm ${
                  result.status === "error"
                    ? "text-berry"
                    : result.status === "success"
                      ? "text-leaf"
                      : "text-ink/70"
                }`}
              >
                {result.message}
              </p>
            )}
          </div>
        </form>

        <p className="mt-8 text-center text-sm text-ink/70">
          Prefer a direct note?{" "}
          <a
            href="mailto:saftanour@gmail.com"
            className="font-semibold text-plum underline decoration-ink/30 underline-offset-4 hover:decoration-plum"
          >
            saftanour@gmail.com
          </a>
        </p>
      </div>
    </section>
  );
}
