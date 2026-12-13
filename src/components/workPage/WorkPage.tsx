import { caseStudies, findCaseStudy } from "../../data/caseStudies";
import AppLink from "../appLink/AppLink";
import "./WorkPage.css";

export function WorkList() {
  return caseStudies.length ? (
    <ul className="work-list">
      {caseStudies.map((study) => (
        <li key={study.slug}>
          <p className="work-meta">{study.category} · {study.status}</p>
          <h2><AppLink href={`/work/${study.slug}`}>{study.title}</AppLink></h2>
          <p>{study.summary}</p>
          <ul className="work-tags" aria-label="Technologies">
            {study.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        </li>
      ))}
    </ul>
  ) : <p>Case studies will appear here as work is ready to share.</p>;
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
        <WorkList />
      </> : study ? (
        <article className="work-article">
          <header>
            <p className="work-meta">{study.category} · {study.status}</p>
            <h1>{study.title}</h1>
            <p className="work-intro">{study.summary}</p>
            <ul className="work-tags" aria-label="Technologies">
              {study.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          </header>
          {study.sections.map((section, index) => (
            <section key={section.heading} aria-labelledby={`section-${index}`}>
              <h2 id={`section-${index}`}>{section.heading}</h2>
              {section.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
            </section>
          ))}
        </article>
      ) : <>
        <h1>Case study not found</h1>
        <AppLink href="/work">Browse selected work</AppLink>
      </>}
    </main>
  );
}
