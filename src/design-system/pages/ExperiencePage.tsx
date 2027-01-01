import {useEffect} from "react";
import {educationData} from "../../data/educationData";
import {experienceDirectory,experienceCard,findExperience,experienceTitle,canonicalExperienceSlug,earlierExperienceData,earlierCareer,relocation} from "../../data/experienceData";
import {caseStudies,studyCard} from "../../data/caseStudies";
import {ArchiveTemplate,CardList,DetailTemplate,Link,Text,MetadataList,ContentSection,RelatedLink,RelatedNavigation,CardSection,ArticleSection,ReferenceList} from "../index";

export function ExperienceArchive() {
  return <ArchiveTemplate title="Experience" intro="Explore my career across business, user experience and software engineering.">
    <CardList items={experienceDirectory.map(experienceCard)} headingLevel={2}/>
    <ContentSection id="relocation" title="Relocation">
      <Text variant="meta">{relocation.period} · {relocation.location}</Text>
    </ContentSection>
    <CardSection id="education" title="Education" items={educationData}/>
  </ArchiveTemplate>;
}

function EarlierCareerPage() {
  const previous=experienceDirectory[experienceDirectory.length-2];
  return <DetailTemplate back={{href:"/experience",label:"← All experience"}} title={earlierCareer.title} meta={earlierCareer.period+" · "+earlierCareer.location}
    intro={earlierCareer.description ?? ""}>
    {earlierCareer.details?.map((section,i)=><ArticleSection id={`career-story-${i}`} content={section} key={i}/>)}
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
    // Existing bookmarked URLs resolve to the consolidated career archive.
    if(canonical!==slug)window.history.replaceState(null,"",canonical?`/experience/${canonical}`:"/experience");
  },[slug,canonical]);
  if(!canonical)return <ExperienceArchive/>;
  if(canonical===earlierCareer.slug)return <EarlierCareerPage/>;
  const entry=findExperience(canonical);
  if(!entry)return <DetailTemplate title="Experience not found" intro="This role is not available."><Link href="/experience">Browse experience</Link></DetailTemplate>;

  const {role,company}=experienceTitle(entry.title);
  const index=experienceDirectory.findIndex(item=>item.slug===canonical);
  const newer=experienceDirectory[index-1],older=experienceDirectory[index+1];
  const related=caseStudies.filter(study=>entry.caseStudySlugs?.includes(study.slug));
  return <DetailTemplate back={{href:"/experience",label:"← All experience"}} title={role} meta={[entry.period,company,entry.location].filter(Boolean).join(" · ")}
    intro={entry.teaser ?? entry.description ?? entry.location ?? "Additional details are not yet available."}>
    {entry.details?.map((section,i)=><ArticleSection id={`experience-section-${i}`} content={section} key={i}/>)}
    {related.length>0&&<CardSection id="related-work" title="Related selected work" items={related.map(studyCard)}/>}
    {(entry.skills?.length||entry.href)?<ContentSection id="role-context" title="Skills and company">
      {entry.skills?.length?<MetadataList label="Skills and technologies" values={entry.skills}/>:null}
      {entry.href&&<Link href={entry.href}>Visit {company||"organisation"}</Link>}
    </ContentSection>:null}
    {(newer||older)&&<RelatedNavigation>
      {newer&&<RelatedLink label="More recent role" title={newer.title} href={`/experience/${newer.slug}`}/>}
      {older&&<RelatedLink label="Earlier role" title={older.title} href={`/experience/${older.slug}`}/>}
    </RelatedNavigation>}
  </DetailTemplate>;
}
