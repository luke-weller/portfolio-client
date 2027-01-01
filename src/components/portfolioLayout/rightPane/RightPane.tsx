import "./RightPane.css";
import { visibleCaseStudies, showPreviewExamples } from "../../../data/caseStudies";
import CardListSection from "./CardListSection";
import { latestExperienceData } from "../../../data/experienceData";
import SectionFooterLink from "../../sectionFooterLink/SectionFooterLink";

function RightPane() {
  const latestWork = [...visibleCaseStudies]
    .sort((a, b) => (b.deliveredDate ?? b.lastReviewed ?? "").localeCompare(a.deliveredDate ?? a.lastReviewed ?? ""))
    .slice(0, 3)
    .map((study) => ({
      period: study.status === "Illustrative" ? "Fictional example" : study.deliveredDate ?? study.category,
      title: study.title,
      location: study.status === "Illustrative" ? study.focus : study.category,
      description: study.summary,
      href: `/work/${study.slug}`,
      tags: [...study.tags],
    }));
  return (
    <section className="right-pane">
      {latestWork.length > 0 && <section id="work" className="right-pane__section right-pane__section--work" aria-labelledby="selected-work-heading">
        <h2 id="selected-work-heading">Selected Work</h2>
        {showPreviewExamples && <p className="preview-notice">Editorial preview: the examples below are fictional and demonstrate the intended case-study format. They are not claims about my work.</p>}
        <CardListSection items={latestWork} />
        <SectionFooterLink href="/work" label="See all selected work" external={false} />
      </section>}

      <section id="about" className="right-pane__section right-pane__section--about" aria-labelledby="about-heading">
        <h2 id="about-heading">About</h2>
        <p>
          My background spans business, UX design and software engineering. I do my best work where those disciplines overlap: understanding the problem, designing the experience and building dependable software.
        </p>
        <p>
          I currently build healthcare products at{" "}
          <a href="https://www.levrx.com/" target="_blank" rel="noreferrer">Levrx</a>, working on configurable workflows, integrations and web and mobile experiences. Before that I built software at{" "}
          <a href="https://www.netcompany.com/" target="_blank" rel="noreferrer">Netcompany</a>{" "}
          and worked in UX design and corporate account management at Flight Centre.
        </p>
        <p>Outside work, I love being a dad, travelling and picking up the guitar.</p>
      </section>

      <section id="experience" className="right-pane__section" aria-labelledby="experience-heading">
        <h2 id="experience-heading">Experience</h2>
        <CardListSection items={latestExperienceData} />
        <SectionFooterLink
          href="/experience"
          label="See full experience"
          external={false}
        />
      </section>

      <footer className="right-pane__footer">
        Created by yours truly with{" "}
        <a href="https://react.dev/" target="_blank" rel="noreferrer">
          React
        </a>
        ,{" "}
        <a
          href="https://www.typescriptlang.org/"
          target="_blank"
          rel="noreferrer"
        >
          TypeScript
        </a>
        , custom{" "}
        <a
          href="https://developer.mozilla.org/en-US/docs/Web/CSS"
          target="_blank"
          rel="noreferrer"
        >
          CSS
        </a>
        . Built with{" "}
        <a href="https://openai.com/codex/" target="_blank" rel="noreferrer">
          Codex
        </a>{" "}
        and{" "}
        <a
          href="https://code.visualstudio.com/"
          target="_blank"
          rel="noreferrer"
        >
          Visual Studio Code
        </a>
        . Notable mention to{" "}
        <a
          href="https://v4.brittanychiang.com/"
          target="_blank"
          rel="noreferrer"
        >
          Brittany Chiang
        </a>{" "}
        for design inspiration and{" "}
        <a
          href="https://codepen.io/mr_alien/pen/NWygPw"
          target="_blank"
          rel="noreferrer"
        >
          Mr Alien
        </a>{" "}
        for the original loading animation.
        {" "}Find me on <a href="https://www.instagram.com/lukedweller/" target="_blank" rel="noreferrer">Instagram</a>.
      </footer>
    </section>
  );
}

export default RightPane;
