import { useState } from "react";
import { experienceData } from "../../data/experienceData";
import "./Universe.css";

const stations = [
  { id: "build", name: "Build", role: "Full Stack Engineer · Levrx Technology Inc.", x: 24, y: 48 },
  { id: "design", name: "Design", role: "UX Designer · Flight Centre Travel Group", x: 73, y: 23 },
  { id: "deliver", name: "Deliver", role: "Software Developer Consultant · Netcompany", x: 66, y: 77 },
] as const;

type StationId = (typeof stations)[number]["id"];
const flightOrigin = { x: 48, y: 55 };

export default function Universe() {
  const [active, setActive] = useState<StationId | null>(null);
  const [visited, setVisited] = useState<readonly StationId[]>([]);
  const station = stations.find(({ id }) => id === active);
  const entry = experienceData.find(({ title }) => title === station?.role);
  const complete = visited.length === stations.length;
  const route = [flightOrigin, ...visited.map((id) => stations.find((s) => s.id === id) ?? flightOrigin)]
    .map(({ x, y }) => `${x},${y}`)
    .join(" ");

  function visit(id: StationId) {
    setActive(id);
    setVisited((prior) => prior.includes(id) ? prior : [...prior, id]);
  }

  return (
    <main className="universe">
      <div className="universe__shell">
        <nav className="universe__top" aria-label="Portfolio modes">
          <a href="/">← Classic portfolio</a>
          <span aria-hidden="true">◈ FLIGHT LOG 01</span>
        </nav>

        <header className="universe__hero">
          <p className="universe__eyebrow">Luke Weller <span aria-hidden="true">/</span> Career flight map</p>
          <h1>Portfolio Universe</h1>
          <p>Plot a course through three stations to see how I build, design and deliver software.</p>
        </header>

        <div className="universe__flight">
          <div className="universe__hud">
            <span className="universe__eyebrow" aria-hidden="true">◆ Local sector</span>
            <p className="universe__signals" role="status" aria-atomic="true">
              {complete ? "Mission complete · " : ""}{visited.length}/3 signals logged{station ? ` · ${station.name} selected` : ""}
            </p>
          </div>

          <section className="universe__map" aria-label="Career star map">
            <svg aria-hidden="true" className="universe__orbit" viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
              <ellipse cx="50" cy="50" rx="41" ry="34" />
              <ellipse cx="50" cy="50" rx="32" ry="43" transform="rotate(-29 50 50)" />
              <path d="M24 48 73 23 66 77 24 48" />
              <polyline className="universe__route" points={route} />
            </svg>
            <span aria-hidden="true" className={`universe__ship${active ? ` universe__ship--${active}` : ""}`}>➤</span>
            {stations.map(({ id, name }, index) => (
              <button
                key={id}
                type="button"
                className={`universe__station universe__station--${id}`}
                aria-pressed={active === id}
                aria-controls="flight-detail"
                onClick={() => visit(id)}
              >
                <span className="universe__planet" aria-hidden="true" />
                <span className="universe__station-label">
                  <span className="universe__station-index" aria-hidden="true">0{index + 1}</span>
                  {name}
                  {visited.includes(id) && <span aria-hidden="true"> ✓</span>}
                </span>
              </button>
            ))}
          </section>
        </div>

        <section id="flight-detail" className="universe__detail" aria-labelledby="flight-detail-heading">
          <p className="universe__eyebrow">{station ? "Signal decoded" : "Incoming transmission"}</p>
          <h2 id="flight-detail-heading">{station?.name ?? "Mission briefing"}</h2>
          {entry && "description" in entry ? (
            <>
              <p className="universe__role">{entry.title}</p>
              <p>{entry.description}</p>
            </>
          ) : <p>Pick a station to read its career log. Collect all three signals to complete the flight.</p>}
          {complete && <p className="universe__complete">Route complete. All three career logs are connected.</p>}
        </section>

        <nav className="universe__list" aria-label="Station list">
          <p className="universe__eyebrow">Browse as a list</p>
          <ul>{stations.map(({ id, name }) => (
            <li key={id}>
              <button type="button" aria-pressed={active === id} aria-controls="flight-detail" onClick={() => visit(id)}>
                {name}{visited.includes(id) ? " · Visited" : ""}
              </button>
            </li>
          ))}</ul>
        </nav>

        <footer className="universe__footer">
          <a href="/experience">Read the full experience archive →</a>
          <a href="/">Return to classic portfolio</a>
        </footer>
      </div>
    </main>
  );
}
