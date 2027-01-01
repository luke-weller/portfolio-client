import "./HomeContent.css";
import { visibleCaseStudies, showPreviewExamples, studyCard } from "../../data/caseStudies";
import { CardList, SectionFooterLink, Text, Link, Notice, ContentSection } from "../index";
import { latestExperienceData, experienceCard } from "../../data/experienceData";


function HomeContent() {
  const latestWork = [...visibleCaseStudies]
    .sort((a, b) => (b.deliveredDate ?? b.lastReviewed ?? "").localeCompare(a.deliveredDate ?? a.lastReviewed ?? ""))
    .slice(0, 3)
    .map(studyCard);
  return (
    <section className="right-pane">
      {latestWork.length > 0 && <ContentSection id="work" title="Selected Work" className="right-pane__section right-pane__section--work">
        {showPreviewExamples && <Notice>Editorial preview: the examples below are fictional and demonstrate the intended case-study format. They are not claims about my work.</Notice>}
        <CardList items={latestWork} />
        <SectionFooterLink href="/work" label="See all selected work" external={false} />
      </ContentSection>}

      <ContentSection id="about" title="About" className="right-pane__section right-pane__section--about">
        <Text>
          My background spans business, UX design and software engineering. I do my best work where those disciplines overlap: understanding the problem, designing the experience and building dependable software.
        </Text>
        <Text>
          I currently build healthcare products at{" "}
          <Link variant="inline" showArrow={false} href="https://www.levrx.com/">Levrx</Link>, working on configurable workflows, integrations and web and mobile experiences. Before that I built software at{" "}
          <Link variant="inline" showArrow={false} href="https://www.netcompany.com/">Netcompany</Link>{" "}
          and worked in UX design and corporate account management at Flight Centre.
        </Text>
        <Text>Outside work, I love being a dad, travelling and picking up the guitar.</Text>
      </ContentSection>

      <ContentSection id="experience" title="Experience" className="right-pane__section">
        <CardList items={latestExperienceData.map(experienceCard)} />
        <SectionFooterLink
          href="/experience"
          label="See full experience"
          external={false}
        />
      </ContentSection>

      <footer className="right-pane__footer">
        Created by yours truly with{" "}
        <Link variant="inline" showArrow={false} href="https://react.dev/">
          React
        </Link>
        ,{" "}
        <Link variant="inline" showArrow={false}
          href="https://www.typescriptlang.org/"
        >
          TypeScript
        </Link>
        , custom{" "}
        <Link variant="inline" showArrow={false}
          href="https://developer.mozilla.org/en-US/docs/Web/CSS"
        >
          CSS
        </Link>
        . Built with{" "}
        <Link variant="inline" showArrow={false} href="https://openai.com/codex/">
          Codex
        </Link>{" "}
        and{" "}
        <Link variant="inline" showArrow={false}
          href="https://code.visualstudio.com/"
        >
          Visual Studio Code
        </Link>
        . Notable mention to{" "}
        <Link variant="inline" showArrow={false}
          href="https://v4.brittanychiang.com/"
        >
          Brittany Chiang
        </Link>{" "}
        for design inspiration and{" "}
        <Link variant="inline" showArrow={false}
          href="https://codepen.io/mr_alien/pen/NWygPw"
        >
          Mr Alien
        </Link>{" "}
        for the original loading animation.
        {" "}Find me on <Link variant="inline" showArrow={false} href="https://www.instagram.com/lukedweller/">Instagram</Link>.
      </footer>
    </section>
  );
}

export default HomeContent;
