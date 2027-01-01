import { useState } from "react";
import { visibleCaseStudies, showPreviewExamples, findCaseStudy, filterCaseStudies, isSafeDemoUrl, isSafeImagePath } from "../../data/caseStudies";
import type { CaseStudy } from "../../data/caseStudies";
import AppLink from "../appLink/AppLink";
import "./WorkPage.css";

const categories = ["All", "Professional", "Personal"] as const;

export function WorkList() {
  const [category, setCategory] = useState<typeof categories[number]>("All");
  const showFilters = visibleCaseStudies.length >= 6;
  const studies = filterCaseStudies(visibleCaseStudies, showFilters ? category : "All");
  return <>
    {showFilters && <div className="work-filters" role="group" aria-label="Filter selected work">
      {categories.map((value) => <button key={value} type="button" aria-pressed={category === value} onClick={() => setCategory(value)}>{value}</button>)}
    </div>}
    {studies.length ? <div className="work-table-wrap">
      <table className="work-table">
        <thead><tr><th scope="col">Project</th><th scope="col">Type</th><th scope="col">Focus</th><th scope="col">Delivered</th></tr></thead>
        <tbody>{studies.map((study) => <tr key={study.slug}>
          <td><AppLink href={`/work/${study.slug}`}>{study.title}</AppLink><p className="work-meta">{study.summary}</p></td>
          <td>{study.status === "Illustrative" ? "Fictional example" : study.category}</td><td>{study.focus}</td><td>{study.status === "Illustrative" ? "Not a real release" : study.deliveredDate ?? "—"}</td>
        </tr>)}</tbody>
      </table>
    </div> : <p role="status">No case studies to display yet.</p>}
  </>;
}

function Simulation({ steps }: Readonly<{ steps: readonly { title: string; description: string }[] }>) {
  const [index, setIndex] = useState(0);
  const step = steps[index];
  if (!step) return null;
  return <section className="work-demo" aria-label="Interactive simulation">
    <h2>Try the workflow</h2>
    <p className="work-meta">Simulation · synthetic data · no live system changes</p>
    <div aria-live="polite"><p className="work-meta">Step {index + 1} of {steps.length}</p><h3>{step.title}</h3><p>{step.description}</p></div>
    <div className="work-filters">
      <button type="button" disabled={index === 0} onClick={() => setIndex(index - 1)}>Back</button>
      <button type="button" disabled={index >= steps.length - 1} onClick={() => setIndex(index + 1)}>Next</button>
      <button type="button" onClick={() => setIndex(0)}>Reset</button>
    </div>
  </section>;
}

function StudyDemo({ demo }: Readonly<{ demo: NonNullable<CaseStudy["demo"]> }>) {
  if (demo.kind === "simulation") return <Simulation steps={demo.steps} />;
  return isSafeDemoUrl(demo.href) ? <section className="work-demo"><h2>Try it yourself</h2><AppLink href={demo.href}>{demo.label}</AppLink></section> : null;
}

export default function WorkPage({ slug }: Readonly<{ slug?: string }>) {
  const study = slug ? findCaseStudy(slug) : undefined;
  return (
    <main className="work-page">
      <nav aria-label="Page navigation" className="work-nav">
        <AppLink href="/" showArrow={false}>← Luke Weller</AppLink>
        {slug && <AppLink href="/work" showArrow={false}>All selected work</AppLink>}
      </nav>
      {!slug ? <>
        <h1>Selected Work</h1>
        <p>Case studies from my professional and personal work.</p>
        {showPreviewExamples && <p className="preview-notice">Editorial preview: fictional examples, not actual projects or verified results.</p>}
        <WorkList />
      </> : study ? (
        <article className="work-article">
          <header>
            <p className="work-meta">{study.status === "Illustrative" ? "Fictional example · editorial preview" : `${study.category} · ${study.status}`}</p>
            {study.status === "Illustrative" && <p className="preview-notice">This is an illustrative case study with fictional scenarios and sample visuals. It is not a claim about Luke’s work or a real project.</p>}
            <h1>{study.title}</h1>
            <p className="work-intro">{study.summary}</p>
            <ul className="work-tags" aria-label="Technologies">
              {study.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          </header>
          {study.sections.map((section, index) => (
            <section key={index} aria-labelledby={`section-${index}`}>
              <h2 id={`section-${index}`}>{section.heading}</h2>
              {section.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
              {section.quote && <blockquote className="work-demo" style={{ margin: 0 }}>“{section.quote}”</blockquote>}
              {section.bullets && <ul style={{ margin: 0, paddingInlineStart: "1.4rem", lineHeight: 1.8 }}>
                {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>}
              {section.comparison && <table className="work-table" style={{ minWidth: 0 }} aria-labelledby={`section-${index}`}>
                <thead><tr>{section.comparison.headers.map((heading) => <th key={heading} scope="col">{heading}</th>)}</tr></thead>
                <tbody>{section.comparison.rows.map(([scenario, outcome]) => (
                  <tr key={scenario}><th scope="row" style={{ fontSize: "inherit", textTransform: "none", letterSpacing: "normal" }}>{scenario}</th><td>{outcome}</td></tr>
                ))}</tbody>
              </table>}
              {section.images?.filter((image) => isSafeImagePath(image.src) && image.alt.trim()).map((image) =>
                <figure key={image.src}><img src={image.src} alt={image.alt} loading="lazy" />{image.caption && <figcaption>{image.caption}</figcaption>}</figure>)}
            </section>
          ))}
          {study.demo && <StudyDemo demo={study.demo} />}
          {study.status !== "Illustrative" && <p className="work-meta">Last reviewed: {study.lastReviewed}</p>}
        </article>
      ) : <>
        <h1>Case study not found</h1>
        <AppLink href="/work">Browse selected work</AppLink>
      </>}
    </main>
  );
}
