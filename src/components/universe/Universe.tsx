import { useRef, useState } from "react";
import { experienceData } from "../../data/experienceData";
import "./Universe.css";

const entries = [
  { id: "design", label: "Design", title: "Start with the person using it.", role: "UX Designer · Flight Centre Travel Group", x: 90, y: 159 },
  { id: "build", label: "Build", title: "Make the system explain itself.", role: "Full Stack Engineer · Levrx Technology Inc.", x: 243, y: 89 },
  { id: "connect", label: "Connect", title: "Join up the pieces that matter.", role: "Software Developer Consultant · Netcompany", x: 385, y: 135 },
] as const;

const contours = [
  "M-30 42C38 93 92 67 141 36S240-4 289 29s86 18 128-3 76-3 100 16",
  "M-26 63C43 111 100 85 151 53S238 11 286 44s89 20 135-3 76 0 100 19",
  "M-30 87C43 130 101 106 160 67s87-38 128-9 88 22 133-2 79 3 100 23",
  "M-30 110C37 149 108 123 170 82s80-35 121-7 87 20 132-6 77 11 98 28",
  "M-31 134C36 168 110 145 178 97s75-30 115-5 87 17 130-8 77 13 98 30",
  "M-30 156C34 190 125 160 185 114s69-27 110-4 85 13 127-12 77 13 98 29",
  "M-30 181C44 210 133 171 188 134s67-27 107-8 85 14 129-15 77 16 98 32",
  "M-30 204C51 231 134 188 190 153s65-25 103-8 87 11 130-20 79 16 99 32",
  "M-30 226C52 249 132 208 192 174s66-27 99-12 86 11 133-21 78 16 99 32",
  "M-20 246C57 267 136 226 199 192s64-25 96-13 87 9 132-22 77 18 101 34",
];

type ExampleStep = "received" | "working" | "waiting" | "review";

function WorkflowExample() {
  const [step, setStep] = useState<ExampleStep>("received");
  const primary = useRef<HTMLButtonElement>(null);
  const transitions: Record<ExampleStep, { label: string; next: ExampleStep }> = {
    received: { label: "Start work", next: "working" },
    working: { label: "Send for review", next: "review" },
    waiting: { label: "Details received", next: "working" },
    review: { label: "Start again", next: "received" },
  };
  const descriptions: Record<ExampleStep, { label: string; copy: string }> = {
    received: { label: "Received", copy: "The request is logged. The person who sent it can see it hasn’t been picked up yet." },
    working: { label: "In progress", copy: "Someone is working on the request. If they need more information, the status should say who needs to act." },
    waiting: { label: "Waiting for details", copy: "The next move belongs to the requester. This is different from work still being in progress." },
    review: { label: "Ready for review", copy: "The change is ready to look at. It hasn’t been published." },
  };

  return (
    <details className="atlas__example">
      <summary>Try a small workflow</summary>
      <p className="atlas__caption">Illustrative example. No live system or data.</p>
      <div className="atlas__state" role="status" aria-atomic="true">
        <strong>{descriptions[step].label}</strong>
        <p>{descriptions[step].copy}</p>
      </div>
      <div className="atlas__actions">
        <button ref={primary} type="button" onClick={() => setStep(transitions[step].next)}>
          {transitions[step].label}
        </button>
        {step === "working" && (
          <button
            type="button"
            onClick={() => {
              primary.current?.focus();
              setStep("waiting");
            }}
          >
            Ask for a detail
          </button>
        )}
      </div>
    </details>
  );
}

export default function Universe() {
  const [active, setActive] = useState<(typeof entries)[number]["id"]>("design");
  const current = entries.find(({ id }) => id === active) ?? entries[0];
  const entry = experienceData.find(({ title }) => title === current.role);

  return (
    <main className="atlas">
      <div className="atlas__shell">
        <nav className="atlas__top" aria-label="Portfolio mode">
          <a href="/">← Classic portfolio</a>
          <span>Luke Weller</span>
        </nav>

        <header className="atlas__hero">
          <p className="atlas__eyebrow">An interactive portfolio</p>
          <h1>The work,<br />up close.</h1>
          <p>I work at the point where design meets engineering. Explore three parts of the work, from what someone sees to the system behind it.</p>
        </header>

        <div className="atlas__explorer">
          <div className="atlas__guide">
            <div className="atlas__landscape" aria-hidden="true">
              <svg viewBox="0 0 480 220" focusable="false" preserveAspectRatio="xMidYMid slice">
                <defs>
                  <radialGradient id="atlas-light">
                    <stop stopColor="#e5bb82" stopOpacity=".33" />
                    <stop offset="1" stopColor="#e5bb82" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <g className="atlas__contours">{contours.map((path) => <path key={path} d={path} />)}</g>
                <path className="atlas__trail" d="M90 159C137 145 163 87 243 89s112 24 142 46" />
                {entries.map(({ id, x, y }) => <circle key={id} className="atlas__marker" cx={x} cy={y} r="3.3" />)}
                <g className="atlas__locator" transform={`translate(${current.x} ${current.y})`}>
                  <circle r="43" fill="url(#atlas-light)" />
                  <circle r="12" className="atlas__ring" />
                  <circle r="4.8" className="atlas__pin" />
                </g>
              </svg>
            </div>
            <div className="atlas__choices" role="group" aria-label="Explore the work">
              {entries.map(({ id, label }) => (
                <button key={id} type="button" aria-pressed={active === id} aria-controls="atlas-detail" onClick={() => setActive(id)}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          <section className="atlas__detail" id="atlas-detail" aria-labelledby="atlas-heading">
            <div aria-live="polite" aria-atomic="true">
              <p className="atlas__eyebrow">{current.label}</p>
              <h2 id="atlas-heading">{current.title}</h2>
              {entry && "description" in entry && (
                <>
                  <p className="atlas__role">{entry.title}</p>
                  <p>{entry.description}</p>
                </>
              )}
            </div>
            {active === "build" && <WorkflowExample />}
            <a className="atlas__archive" href="/experience">Read the full work history <span aria-hidden="true">↗</span></a>
          </section>
        </div>
      </div>
    </main>
  );
}
