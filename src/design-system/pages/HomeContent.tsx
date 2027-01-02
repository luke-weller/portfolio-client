import { visibleCaseStudies, studyCard } from "../../data/caseStudies";
import { CardSection, ContentSection, Text, Link } from "../index";
import {profileData} from "../../data/profileData";
import { experienceDirectory, experienceCard } from "../../data/experienceData";

const featuredRoles = ["levrx-full-stack-engineer", "netcompany-software-developer-consultant", "flight-centre-ux-designer"];

function HomeContent() {
  const latestWork = [...visibleCaseStudies]
    .sort((a, b) => (b.deliveredDate ?? b.lastReviewed ?? "").localeCompare(a.deliveredDate ?? a.lastReviewed ?? ""))
    .slice(0, 3)
    .map(studyCard);
  return (
    <>
      {latestWork.length > 0 && <CardSection id="work" title="Selected projects"
        items={latestWork} {...(visibleCaseStudies.length>latestWork.length?{action:{href:"/work",label:"See all projects"}}:{})}/>}

      <CardSection id="experience" title="Experience" items={experienceDirectory.filter(entry=>featuredRoles.includes(entry.slug)).map(experienceCard)} action={{href:"/experience",label:"See full experience"}}/>

      <ContentSection id="about" title="About">
        <Text>{profileData.aboutPreview}</Text>
        <Link href="/about" className="ds-section-end-link">More about me</Link>
      </ContentSection>
    </>
  );
}

export default HomeContent;
