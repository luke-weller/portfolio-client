import {useEffect} from "react";
import {portfolioHomeLink} from "../../data/profileData";
import {educationData} from "../../data/educationData";
import {experienceDirectory, experienceCard, findExperience, experienceTitle, canonicalExperienceSlug, earlierExperienceData, earlierCareer, relocation} from "../../data/experienceData";
import {caseStudies} from "../../data/caseStudies";
import {ArchiveTemplate, ResponsiveArchive, DetailTemplate, Link, Text, TagList, ContentSection, RelatedLink, RelatedNavigation, CardSection, ArticleSection, ReferenceList} from "../index";

const links=[portfolioHomeLink,{href:"/experience",label:"All experience"}];

export function ExperienceArchive() {
  return <ArchiveTemplate links={[portfolioHomeLink]} title="Experience Archive" intro="Explore my career across business, user experience and software engineering.">
    <ResponsiveArchive label="Work experience" headers={["Period","Role","Company","Location","Snapshot"]} cards={experienceDirectory.map(experienceCard)} rows={experienceDirectory.map(entry=>{
      const {role,company}=experienceTitle(entry.title);
      return {key:entry.slug,cells:[<Text variant="meta">{entry.period}</Text>,<Link href={`/experience/${entry.slug}`}>{role}</Link>,company || "Various employers",entry.location,entry.teaser ?? entry.description]};
    })}/>
    <ContentSection id="relocation" title="Relocation"><Text>{relocation.period} · {relocation.location}</Text></ContentSection>
    <CardSection id="education" title="Education" items={educationData}/>
  </ArchiveTemplate>;
}

function EarlierCareerPage() {
  const previous=experienceDirectory[experienceDirectory.length-2];
  return <DetailTemplate links={links} title={earlierCareer.title} meta={earlierCareer.period+" · "+earlierCareer.location}>
    <ContentSection id="overview" title="Overview">
      <Text>Before moving into UX design and software engineering, I worked in customer-facing roles, led activity teams and supported day-to-day operations.</Text>
    </ContentSection>
    <ContentSection id="roles" title="Earlier positions">
      <ReferenceList label="Earlier career history" entries={earlierExperienceData.map(entry=>({
        key:entry.slug,label:entry.title,value:[entry.period,entry.location].filter(Boolean).join(" · "),description:entry.description ?? "—"
      }))}/>
    </ContentSection>
    {previous&&<RelatedNavigation><RelatedLink label="More recent role" title={previous.title} href={`/experience/${previous.slug}`}/></RelatedNavigation>}
  </DetailTemplate>;
}

export function ExperienceDetail({slug}:{slug:string}) {
  const canonical=canonicalExperienceSlug(slug);
  useEffect(()=>{
    // Keep existing bookmarked role URLs working without duplicating detail pages.
    if(canonical!==slug)window.history.replaceState(null,"",canonical?`/experience/${canonical}`:"/experience");
  },[slug,canonical]);
  if(!canonical)return <ExperienceArchive/>;
  if(canonical===earlierCareer.slug)return <EarlierCareerPage/>;
  const entry=findExperience(canonical);
  if(!entry)return <DetailTemplate links={links} title="Experience not found" intro="This role is not available."><Link href="/experience">Browse experience</Link></DetailTemplate>;
  const {role,company}=experienceTitle(entry.title);
  const index=experienceDirectory.findIndex(item=>item.slug===canonical);
  const newer=experienceDirectory[index-1],older=experienceDirectory[index+1];
  const related=caseStudies.filter(study=>entry.caseStudySlugs?.includes(study.slug));
  return <DetailTemplate links={links} title={role} meta={[entry.period,company,entry.location].filter(Boolean).join(" · ")} headerExtra={<>{entry.tags&&<TagList values={entry.tags}/>} {entry.href&&<Link href={entry.href}>Visit {company||"organisation"}</Link>}</>}>
    <ContentSection id="overview" title="Overview"><Text>{entry.description ?? entry.location ?? "Additional details are not yet available."}</Text></ContentSection>
    {entry.details?.map((section,i)=><ArticleSection id={`experience-section-${i}`} content={section} key={i}/>)}
    {related.length>0&&<CardSection id="related-work" title="Related selected work" items={related.map(study=>({period:study.deliveredDate??study.category,title:study.title,description:study.summary,href:`/work/${study.slug}`,tags:[...study.tags]}))}/>}
    {(newer||older)&&<RelatedNavigation>{newer&&<RelatedLink label="More recent role" title={newer.title} href={`/experience/${newer.slug}`}/>} {older&&<RelatedLink label="Earlier role" title={older.title} href={`/experience/${older.slug}`}/>}</RelatedNavigation>}
  </DetailTemplate>;
}
