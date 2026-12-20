"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { PaperAirplaneIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { assets } from "../../assets/assets";

const initialMessages = [
  {
    text: "I’m the portfolio guide. Pick a topic below or ask me a question.",
    sender: "guide",
  },
];

const quickPrompts = ["Skills", "Experience", "Projects", "Education", "Contact"];

const responses = {
  skills:
    "My key skills include:\n- Frontend: React, Next.js, Tailwind CSS\n- Backend: Node.js, Express\n- Design: UI/UX, Figma\n- Tools: Git, Docker, AWS",
  experience:
    "Professional experience:\n\nJan 2024–July 2024: Cybersecurity Research Intern at SMU\nJuly 2023–Sept 2023: Front-end Developer at TourisFair\nAug 2021: Operations Management Intern at Tunisie Construction",
  projects:
    "Featured projects:\n\nDarkShare Platform (React.js, Node.js, MongoDB, LLMs)\nSelf-Learn ODC Platform (React.js, Node.js, MySQL)\nProgram Management System (React.js, Node.js, React Native)\n\nVisit the work section for more details.",
  contact:
    "Contact Nour at saftanour@gmail.com or +216 53 299 043. Based in Tunis, Tunisia.",
  education:
    "Education:\n\nEngineering Diploma in Software Engineering — South Mediterranean University (2024)\nUX Design Certification — Coursera",
  technologies:
    "Technologies:\n\nFrontend: React, Vue, Svelte\nBackend: Node.js, Python, Go\nDatabases: MongoDB, PostgreSQL\nDevOps: AWS, Docker, Kubernetes",
  availability:
    "Nour is currently available for full-time positions, contract work, and freelance projects.",
};

function getResponse(question) {
  const normalized = question.toLowerCase();
  const match = Object.entries(responses).find(([topic]) =>
    normalized.includes(topic)
  );

  return (
    match?.[1] ??
    "I can help with skills, experience, education, technologies, projects, availability, and contact details."
  );
}

export default function AIChat({ onClose }) {
  const [messages, setMessages] = useState(initialMessages);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const responseTimer = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ block: "end" });
  }, [messages]);

  useEffect(
    () => () => {
      window.clearTimeout(responseTimer.current);
    },
    []
  );

  const submitQuestion = (question) => {
    const trimmed = question.trim();
    if (!trimmed) return;

    setMessages((current) => [
      ...current,
      { text: trimmed, sender: "visitor" },
    ]);
    setInputValue("");

    window.clearTimeout(responseTimer.current);
    responseTimer.current = window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        { text: getResponse(trimmed), sender: "guide" },
      ]);
    }, 250);
  };

  const onSubmit = (event) => {
    event.preventDefault();
    submitQuestion(inputValue);
  };

  return (
    <Dialog open onClose={onClose} className="relative z-[90]">
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-ink/25 backdrop-blur-[2px]"
      />
      <div className="fixed inset-0 flex items-end justify-center p-2 sm:justify-end sm:p-5">
        <DialogPanel className="flex max-h-[min(84dvh,42rem)] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-ink/15 bg-paper shadow-2xl">
          <header className="flex items-center justify-between gap-4 border-b border-ink/10 bg-paper px-4 py-4 sm:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <Image
                src={assets.ai}
                alt=""
                width={28}
                height={28}
                className="size-7 shrink-0 object-contain"
              />
              <div className="min-w-0">
                <DialogTitle className="font-serif text-xl">
                  Nour&apos;s portfolio guide
                </DialogTitle>
                <p className="text-sm text-ink/65">
                  A quick guide to the information on this site
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close portfolio guide"
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-ink/15 transition-colors hover:bg-ink/5"
            >
              <XMarkIcon aria-hidden="true" className="size-5" />
            </button>
          </header>

          <div
            role="log"
            aria-label="Conversation with the portfolio guide"
            aria-live="polite"
            className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4 sm:px-5"
          >
            {messages.map((message, index) => (
              <p
                key={`${message.sender}-${index}`}
                className={`max-w-[90%] whitespace-pre-line break-words rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  message.sender === "guide"
                    ? "rounded-bl-sm border border-ink/10 bg-ink/5 text-ink"
                    : "ml-auto rounded-br-sm bg-plum text-paper"
                }`}
              >
                {message.text}
              </p>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="border-t border-ink/10 px-4 pb-3 pt-3 sm:px-5">
            <p className="mb-2 font-mono text-sm uppercase tracking-wider text-ink/60">
              Explore a topic
            </p>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {quickPrompts.map((prompt) => (
                <button
                  type="button"
                  key={prompt}
                  onClick={() => submitQuestion(prompt)}
                  className="min-h-11 shrink-0 rounded-full border border-ink/15 px-3 py-1 text-sm font-medium transition-colors hover:border-plum hover:text-plum"
                >
                  {prompt}
                </button>
              ))}
            </div>

            <form onSubmit={onSubmit} className="flex min-w-0 gap-2 pt-2">
              <label htmlFor="portfolio-guide-input" className="sr-only">
                Ask the portfolio guide
              </label>
              <input
                ref={inputRef}
                id="portfolio-guide-input"
                type="text"
                value={inputValue}
                onChange={(event) => setInputValue(event.target.value)}
                placeholder="Ask about the portfolio…"
                className="min-h-11 min-w-0 flex-1 rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink/50"
              />
              <button
                type="submit"
                aria-label="Send question"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-plum text-paper transition-opacity hover:opacity-85"
              >
                <PaperAirplaneIcon aria-hidden="true" className="size-5" />
              </button>
            </form>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
