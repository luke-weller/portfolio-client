import { visibleCaseStudies, studyCard } from "../../data/caseStudies";
import { CardSection, Text, Link, ContentSection } from "../index";
import { experienceDirectory, experienceCard, earlierCareer } from "../../data/experienceData";

function HomeContent() {
  const latestWork = [...visibleCaseStudies]
    .sort((a, b) => (b.deliveredDate ?? b.lastReviewed ?? "").localeCompare(a.deliveredDate ?? a.lastReviewed ?? ""))
    .slice(0, 3)
    .map(studyCard);
  return (
    <>
      {latestWork.length > 0 && <CardSection id="work" title="Selected Work" layout="grid"
        items={latestWork} {...(visibleCaseStudies.length>latestWork.length?{action:{href:"/work",label:"See all selected work"}}:{})}/>}

      <CardSection id="experience" title="Experience" items={experienceDirectory.filter(entry=>entry.slug!==earlierCareer.slug).map(experienceCard)} action={{href:"/experience",label:"See full experience"}}/>

      <ContentSection id="about" title="About">
        <Text>
          My background spans business, UX design and software engineering. I do my best work where those disciplines overlap: understanding the problem, designing the experience and building dependable software.
        </Text>
        <Text>
          I currently build healthcare products at{" "}
          <Link variant="inline" showArrow={false} href="/experience/levrx-full-stack-engineer">Levrx</Link>, working on configurable workflows, integrations and web and mobile experiences. Before that I built software at{" "}
          <Link variant="inline" showArrow={false} href="/experience/netcompany-software-developer-consultant">Netcompany</Link>{" "}
          and worked in <Link variant="inline" showArrow={false} href="/experience/flight-centre-ux-designer">UX design</Link>{" "}and <Link variant="inline" showArrow={false} href="/experience/flight-centre-corporate-account-manager">corporate account management</Link> at Flight Centre.
        </Text>
        <Text>Outside work, I love being a dad, travelling and picking up the guitar.</Text>
      </ContentSection>
    </>
  );
}

export function HomeCredits(){return <>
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
        for design inspiration.
        {" "}Find me on <Link variant="inline" showArrow={false} href="https://www.instagram.com/lukedweller/">Instagram</Link>.
</>;}

export default HomeContent;
