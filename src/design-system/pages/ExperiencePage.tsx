import { educationData } from "../../data/educationData";
import { experienceData, experienceCard, findExperience, experienceTitle } from "../../data/experienceData";
import { caseStudies, showPreviewExamples } from "../../data/caseStudies";
import { ArchiveTemplate, ResponsiveArchive, DetailTemplate, Link, Text, TagList, ContentSection, Notice, RelatedLink, RelatedNavigation, CardList } from "../index";

const links=[{href:"/",label:"← Luke Weller"},{href:"/experience",label:"All experience"}];
export function ExperienceArchive() {
  return <ArchiveTemplate title="Experience Archive" intro="Explore my career across business, user experience and software engineering.">
    <ResponsiveArchive label="Work experience" headers={["Period","Role","Company","Location","Snapshot"]} cards={experienceData.map(experienceCard)} rows={experienceData.map(entry=>{
      const {role,company}=experienceTitle(entry.title);
      return {key:entry.slug,cells:[<Text variant="meta">{entry.period}</Text>,<Link href={`/experience/${entry.slug}`}>{role}</Link>,company,entry.location,entry.description ?? entry.location ?? "—"]};
    })}/>
    <ContentSection id="education" title="Education"><CardList items={educationData}/></ContentSection>
  </ArchiveTemplate>;
}
export function ExperienceDetail({slug}:{slug:string}) {
  const entry=findExperience(slug);
  if(!entry)return <DetailTemplate links={links} title="Experience not found" intro="This role is not available."><Link href="/experience">Browse experience</Link></DetailTemplate>;
  const {role,company}=experienceTitle(entry.title);
  const index=experienceData.findIndex(item=>item.slug===slug);
  const newer=experienceData[index-1],older=experienceData[index+1];
  const related=caseStudies.filter(study=>entry.caseStudySlugs?.includes(study.slug));
  return <DetailTemplate links={links} title={role} meta={[entry.period,company,entry.location].filter(Boolean).join(" · ")} headerExtra={<>{entry.tags&&<TagList values={entry.tags}/>} {entry.href&&<Link href={entry.href}>Visit {company||"organisation"}</Link>}</>}>
    <ContentSection id="overview" title="Overview"><Text>{entry.description ?? entry.location ?? "Additional details are not yet available."}</Text></ContentSection>
    {entry.details?.map((section,i)=><ContentSection id={`experience-section-${i}`} title={section.heading} key={i}>{section.paragraphs.map((paragraph,j)=><Text key={j}>{paragraph}</Text>)}{section.bullets&&<ul>{section.bullets.map(bullet=><li key={bullet}>{bullet}</li>)}</ul>}</ContentSection>)}
    {showPreviewExamples&&!entry.details?.length&&<ContentSection id="editorial" title="Further detail"><Notice tone="neutral">Editorial placeholder. A fuller position write-up can include verified responsibilities, key decisions, collaboration and outcomes once the content is approved. No additional achievements are claimed here.</Notice></ContentSection>}
    {related.length>0&&<ContentSection id="related-work" title="Related selected work"><CardList items={related.map(study=>({period:study.deliveredDate??study.category,title:study.title,description:study.summary,href:`/work/${study.slug}`,tags:[...study.tags]}))}/></ContentSection>}
    {(newer||older)&&<RelatedNavigation>{newer&&<RelatedLink label="More recent role" title={newer.title} href={`/experience/${newer.slug}`}/>} {older&&<RelatedLink label="Earlier role" title={older.title} href={`/experience/${older.slug}`}/>}</RelatedNavigation>}
  </DetailTemplate>;
}
