import { visibleCaseStudies, studyCard } from "../../data/caseStudies";
import { CardSection, Link, ContentSection, LinkedParagraph } from "../index";
import {profileData} from "../../data/profileData";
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
        {profileData.about.map((paragraph,index)=><LinkedParagraph key={index} content={paragraph}/>)}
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
