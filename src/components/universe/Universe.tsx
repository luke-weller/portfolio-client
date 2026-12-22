import { useState } from "react";
import { experienceData } from "../../data/experienceData";
import AtlasGuide from "./AtlasGuide";
import WorkflowExample from "./WorkflowExample";
import { AtlasEyebrow } from "./design/AtlasAtoms";
import AppLink from "../appLink/AppLink";
import "./design/tokens.css";
import "./Universe.css";

const entries = [
  { id: "design", label: "Design", title: "Start with the person using it.", role: "UX Designer · Flight Centre Travel Group", x: 90, y: 159 },
  { id: "build", label: "Build", title: "Make the system explain itself.", role: "Full Stack Engineer · Levrx Technology Inc.", x: 243, y: 89 },
  { id: "connect", label: "Connect", title: "Join up the pieces that matter.", role: "Software Developer Consultant · Netcompany", x: 385, y: 135 },
] as const;

export default function Universe() {
  const [active, setActive] = useState<(typeof entries)[number]["id"]>("design");
  const current = entries.find(({ id }) => id === active) ?? entries[0];
  const entry = experienceData.find(({ title }) => title === current.role);

  return (
    <main className="atlas">
      <div className="atlas__shell">
        <nav className="atlas__top" aria-label="Portfolio mode">
          <AppLink className="atlas-link" href="/" showArrow={false}>← Classic portfolio</AppLink>
          <span>Luke Weller</span>
        </nav>

        <header className="atlas__hero">
          <AtlasEyebrow>An interactive portfolio</AtlasEyebrow>
          <h1>The work,<br />up close.</h1>
          <p>I work at the point where design meets engineering. Explore three parts of the work, from what someone sees to the system behind it.</p>
        </header>

        <div className="atlas__explorer">
          <AtlasGuide entries={entries} current={current} onSelect={setActive} />

          <section className="atlas__detail" id="atlas-detail" aria-labelledby="atlas-heading">
            <div aria-live="polite" aria-atomic="true">
              <AtlasEyebrow>{current.label}</AtlasEyebrow>
              <h2 id="atlas-heading">{current.title}</h2>
              {entry && "description" in entry && (
                <>
                  <p className="atlas__role">{entry.title}</p>
                  <p>{entry.description}</p>
                </>
              )}
            </div>
            {active === "build" && <WorkflowExample />}
            <AppLink className="atlas-link atlas__archive" href="/experience">Read the full work history</AppLink>
          </section>
        </div>
      </div>
    </main>
  );
}
