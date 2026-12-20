import Image from "next/image";
import { assets, infoList } from "@/assets/assets";

const languageList = [
  ["Arabic", "Native"],
  ["English", "C1"],
  ["French", "C1"],
  ["Turkish", "B2"],
  ["Spanish", "A2"],
  ["Italian", "A1"],
];

const toolCategories = {
  Development: [
    [assets.vscode, "VS Code"],
    [assets.react, "React"],
    [assets.next, "Next.js"],
    [assets.nodejs, "Node.js"],
    [assets.mongodb, "MongoDB"],
  ],
  "Design & prototyping": [
    [assets.figma, "Figma"],
    [assets.xd, "Adobe XD"],
  ],
  "Cloud & DevOps": [
    [assets.google, "Google Cloud"],
    [assets.aws, "AWS"],
    [assets.azure, "Azure"],
  ],
  "Testing & automation": [
    [assets.jest, "Jest"],
    [assets.junit, "JUnit"],
    [assets.selenium, "Selenium"],
  ],
  Cybersecurity: [
    [assets.wireshark, "Wireshark"],
    [assets.burpsuite, "Burp Suite"],
    [assets.nmap, "Nmap"],
    [assets.kali, "Kali Linux"],
  ],
  "AI & machine learning": [
    [assets.tensorflow, "TensorFlow"],
    [assets.pytorch, "PyTorch"],
    [assets.jupyter, "Jupyter"],
  ],
  Other: [
    [assets.git, "Git"],
    [assets.github, "GitHub"],
    [assets.web, "Web Components"],
  ],
};

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-24 py-[var(--section-space)]"
    >
      <div className="page-shell">
        <header className="mb-12 max-w-2xl">
          <p className="mb-3 font-mono text-sm font-medium uppercase tracking-[0.16em] text-plum">
            A little context
          </p>
          <h2 id="about-title" className="font-serif text-4xl sm:text-5xl">
            Technology, with a human point of view.
          </h2>
        </header>

        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div className="min-w-0">
            <p className="max-w-prose text-pretty text-lg leading-relaxed text-ink/80">
              I’m a Software Engineer with a strong foundation in cybersecurity,
              AI, and full-stack development — driven by innovation and a love
              for precision. I craft secure, smart solutions with elegant code
              and purposeful design. Passionate about lifelong learning and
              self-growth.
            </p>

            <h3 className="mb-4 mt-9 font-serif text-2xl">Languages I speak</h3>
            <ul className="flex flex-wrap gap-2">
              {languageList.map(([language, level]) => (
                <li
                  key={language}
                  className="rounded-full border border-ink/15 bg-paper/70 px-3 py-1.5 text-sm"
                >
                  <span className="font-medium">{language}</span>
                  <span className="ml-1.5 text-ink/65">{level}</span>
                </li>
              ))}
            </ul>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {infoList.map((item) => (
              <li
                key={item.title}
                className="min-w-0 rounded-2xl border border-ink/15 bg-paper/75 p-5 shadow-sm transition-transform hover:-translate-y-1"
              >
                <Image
                  src={item.icon}
                  alt=""
                  width={32}
                  height={32}
                  className="size-8 object-contain"
                />
                <h3 className="mt-5 font-serif text-xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-20 border-t border-ink/15 pt-10">
          <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 font-mono text-sm uppercase tracking-[0.16em] text-plum">
                Tools of the trade
              </p>
              <h3 className="font-serif text-3xl">A practical toolkit.</h3>
            </div>
            <p className="max-w-md text-pretty text-sm text-ink/70">
              The tools behind the interface, the infrastructure, and the
              experiments.
            </p>
          </div>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-x-8 gap-y-7">
            {Object.entries(toolCategories).map(([category, tools]) => (
              <div key={category} className="min-w-0">
                <h4 className="mb-3 text-base font-semibold">{category}</h4>
                <ul className="flex flex-wrap gap-2">
                  {tools.map(([icon, name]) => (
                    <li
                      key={name}
                      className="inline-flex min-w-0 items-center gap-2 rounded-full border border-ink/10 bg-paper/70 px-3 py-2 text-sm"
                    >
                      <Image
                        src={icon}
                        alt=""
                        width={20}
                        height={20}
                        className="size-5 shrink-0 object-contain"
                      />
                      <span className="break-words">{name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 grid items-center gap-8 border-t border-ink/15 pt-10 lg:grid-cols-2 lg:gap-12">
          <div className="min-w-0">
            <p className="mb-2 font-mono text-sm uppercase tracking-[0.16em] text-plum">
              Working together
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl">
              Good work starts with good questions.
            </h3>
            <p className="mt-5 max-w-prose leading-relaxed text-ink/75">
              AI-powered radar chart capturing soft skills I bring into every
              project — from empathy to leadership, creativity to time
              management.
            </p>
            <p className="mt-3 max-w-prose leading-relaxed text-ink/75">
              My soft skills are the secret sauce that makes my tech skills
              shine even brighter. They help me connect, communicate, and create
              with impact.
            </p>
            <p className="mt-5 font-serif text-xl italic text-berry">
              “Lorsqu&apos;on veut, on peut.” — because mindset matters.
            </p>
          </div>

          <Image
            src={assets.chart}
            alt="Radar chart illustrating Nour’s soft skills"
            width={1000}
            height={720}
            sizes="(max-width: 1024px) 90vw, 42vw"
            className="mx-auto w-full max-w-xl rounded-2xl border border-ink/10 bg-paper/80 object-contain p-3"
          />
        </div>
      </div>
    </section>
  );
}
