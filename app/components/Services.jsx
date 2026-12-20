"use client";

import { useState } from "react";
import Image from "next/image";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { ArrowRightIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { assets, serviceData } from "@/assets/assets";

const serviceDetails = {
  "Web Design & Development": {
    description:
      "I build responsive, accessible, and performance-optimized websites using React, Next.js, Tailwind CSS, Node.js, MongoDB, and SQL. I prioritize security, scalability, and sleek UI.",
    tech: ["React", "Next.js", "Tailwind CSS", "Node.js", "MongoDB", "SQL"],
    projects: [
      { title: "DarkShare", link: "#darkshare" },
      { title: "ODC Platform", link: "#odc-platform" },
    ],
  },
  "Mobile App Development": {
    description:
      "I develop cross-platform mobile applications using React Native and native Java for Android, focusing on performance, fluid UX, and intuitive design.",
    tech: ["React Native", "Flutter", "Java", "Expo"],
    projects: [
      { title: "MentaloLife App", link: "#mentalolife" },
      { title: "Program Management System", link: "#program-management" },
    ],
  },
  "UI/UX Design": {
    description:
      "I design wireframes, prototypes, and interactive UI flows using Figma and Adobe XD, aiming for accessible and engaging experiences.",
    tech: ["Figma", "Adobe XD", "Balsamiq"],
    projects: [
      { title: "Cool Meals Website", link: "#cool-meals" },
      { title: "Movie Seat Reservation App", link: "#movie-seat" },
    ],
  },
  "Cybersecurity Consulting": {
    description:
      "I offer security-first architecture guidance, vulnerability assessments, and penetration testing. Tools include Wireshark, Burp Suite, Nmap, and Kali Linux.",
    tech: ["Burp Suite", "Wireshark", "Nmap", "Kali Linux"],
    projects: [{ title: "DarkShare", link: "#darkshare" }],
  },
  "AI-Powered Features": {
    description:
      "I integrate machine learning models and smart automation using TensorFlow and PyTorch, enabling predictive insights and real-time adaptation.",
    tech: ["TensorFlow", "PyTorch", "Python", "Jupyter"],
    projects: [{ title: "MentaloLife", link: "#mentalolife" }],
  },
  "Data Visualization": {
    description:
      "I build clean, interactive dashboards and reports using Chart.js, D3.js, and Jupyter notebooks to transform data into actionable insights.",
    tech: ["Chart.js", "D3.js", "Jupyter", "Python"],
    projects: [{ title: "ODC Analytics Module", link: "#odc-platform" }],
  },
};

export default function Services() {
  const [selectedService, setSelectedService] = useState(null);
  const details = serviceDetails[selectedService];

  const navigateToProject = (event, targetId) => {
    event.preventDefault();
    setSelectedService(null);
    window.setTimeout(() => {
      const target = document.querySelector(targetId);
      target?.scrollIntoView({ behavior: "smooth", block: "center" });
      if (!target) return;
      target.classList.add("ring-2", "ring-berry/60");
      window.setTimeout(() => {
        target.classList.remove("ring-2", "ring-berry/60");
      }, 1400);
    }, 150);
  };

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="scroll-mt-24 border-y border-ink/10 bg-paper/45 py-[var(--section-space)]"
    >
      <div className="page-shell">
        <header className="mb-10 max-w-2xl">
          <p className="mb-3 font-mono text-sm font-medium uppercase tracking-[0.16em] text-plum">
            What I can help with
          </p>
          <h2 id="services-title" className="font-serif text-4xl sm:text-5xl">
            From first sketch to finished product.
          </h2>
          <p className="mt-4 max-w-prose text-pretty leading-relaxed text-ink/70">
            From front-end design to cybersecurity and AI, I craft elegant,
            secure, and intelligent digital solutions that make a real impact.
          </p>
        </header>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,17rem),1fr))] gap-4 lg:gap-5">
          {serviceData.map(({ icon, title, description }) => (
            <article
              key={title}
              className="flex min-w-0 flex-col rounded-2xl border border-ink/15 bg-paper p-5 shadow-sm transition-transform hover:-translate-y-1 sm:p-6"
            >
              <div className="mb-4 flex size-12 items-center justify-center rounded-full border border-plum/20 bg-plum/10">
                <Image
                  src={icon}
                  alt=""
                  width={30}
                  height={30}
                  className="size-7 object-contain"
                />
              </div>
              <h3 className="font-serif text-2xl">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/75">
                {description}
              </p>
              <button
                type="button"
                onClick={() => setSelectedService(title)}
                className="mt-5 inline-flex min-h-11 w-fit items-center gap-2 rounded-full px-1 py-2 text-sm font-semibold text-leaf transition-colors hover:text-plum"
                aria-label={`Learn more about ${title}`}
              >
                Learn more
                <ArrowRightIcon aria-hidden="true" className="size-4" />
              </button>
            </article>
          ))}
        </div>
      </div>

      <Dialog
        open={selectedService !== null}
        onClose={() => setSelectedService(null)}
        className="relative z-[70]"
      >
        <div
          aria-hidden="true"
          className="fixed inset-0 bg-ink/55 backdrop-blur-sm"
        />
        <div className="fixed inset-0 flex items-end justify-center overflow-y-auto p-2 sm:items-center sm:p-5">
          <DialogPanel className="relative my-auto w-full max-w-xl rounded-2xl border border-ink/10 bg-paper p-5 shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setSelectedService(null)}
              aria-label="Close service details"
              className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full border border-ink/15 transition-colors hover:bg-ink/5"
            >
              <XMarkIcon aria-hidden="true" className="size-5" />
            </button>
            <p className="mb-2 pr-12 font-mono text-sm uppercase tracking-[0.16em] text-plum">
              Services
            </p>
            <DialogTitle className="pr-10 font-serif text-3xl">
              {selectedService}
            </DialogTitle>

            {details && (
              <div className="mt-5 space-y-6">
                <p className="leading-relaxed text-ink/80">{details.description}</p>

                <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                  {details.tech.map((technology) => (
                    <li
                      key={technology}
                      className="rounded-full border border-leaf/35 bg-leaf/10 px-3 py-1 text-sm text-ink"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>

                <div>
                  <h3 className="mb-3 font-semibold">Related projects</h3>
                  <ul className="flex flex-wrap gap-2">
                    {details.projects.map((project) => (
                      <li key={project.link}>
                        <a
                          href={project.link}
                          onClick={(event) =>
                            navigateToProject(event, project.link)
                          }
                          className="inline-flex min-h-11 items-center rounded-full border border-ink/15 px-3 py-1.5 text-sm text-plum transition-colors hover:bg-plum/10"
                        >
                          {project.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#contact"
                  onClick={() => setSelectedService(null)}
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-plum px-5 py-2.5 font-semibold text-paper transition-transform hover:-translate-y-0.5"
                >
                  Get in touch
                </a>
              </div>
            )}
          </DialogPanel>
        </div>
      </Dialog>
    </section>
  );
}
