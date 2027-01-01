import {portfolioHomeLink} from "../../data/profileData";
import {useState} from "react";
import {visibleCaseStudies,findCaseStudy,filterCaseStudies,isSafeDemoUrl,isSafeImagePath} from "../../data/caseStudies";
import {studyCard} from "../../data/caseStudies";
import {ArchiveTemplate,ResponsiveArchive,DetailTemplate,Link,Text,TagList,FilterGroup,ArticleSection,StepSimulation,Panel,Heading} from "../index";

const categories=["All","Professional","Personal"] as const;
const links=[portfolioHomeLink,{href:"/work",label:"All selected work"}];

export function WorkArchive() {
  const [category,setCategory]=useState<typeof categories[number]>("All");
  const showFilters=visibleCaseStudies.length>=6;
  const studies=filterCaseStudies(visibleCaseStudies,showFilters?category:"All");
  return <ArchiveTemplate links={[portfolioHomeLink]} title="Selected Work" intro="Case studies from my professional and personal work.">
    {showFilters&&<FilterGroup label="Filter selected work" values={categories} value={category} onChange={setCategory}/>}
    {studies.length?<ResponsiveArchive label="Selected work" headers={["Project","Type","Focus","Delivered"]} cards={studies.map(studyCard)} rows={studies.map(study=>({key:study.slug,cells:[<><Link href={`/work/${study.slug}`}>{study.title}</Link><Text variant="meta">{study.summary}</Text></>,study.status==="Illustrative"?"Fictional example":study.category,study.focus,study.deliveredDate??"—"]}))}/>:<Text role="status">No case studies to display yet.</Text>}
  </ArchiveTemplate>;
}
export function CaseStudyDetail({slug}:{slug:string}) {
  const study=findCaseStudy(slug);
  if(!study)return <DetailTemplate links={links} title="Case study not found" intro="The requested work is not available."><Link href="/work">Browse selected work</Link></DetailTemplate>;
  return <DetailTemplate links={links} title={study.title} meta={study.status==="Illustrative"?"Fictional example":`${study.category} · ${study.status}`} intro={study.summary} headerExtra={<><TagList values={study.tags}/></>}>
    {study.sections.map((section,i)=><ArticleSection key={i} id={`section-${i}`} content={{
      heading:section.heading,paragraphs:section.paragraphs,
      ...(section.quote?{quote:section.quote}:{}),
      ...(section.bullets?{bullets:section.bullets}:{}),
      ...(section.comparison?{comparison:{headers:section.comparison.headers,rows:section.comparison.rows.map(([scenario,outcome])=>({key:scenario,cells:[scenario,outcome]}))}}:{}),
      ...(section.images?{images:section.images.filter(image=>isSafeImagePath(image.src)&&image.alt.trim())}:{})
    }}/>)}
    {study.demo?.kind==="simulation"&&<StepSimulation steps={study.demo.steps}/>}
    {study.demo?.kind==="live"&&isSafeDemoUrl(study.demo.href)&&<Panel><Heading>Try it yourself</Heading><Link href={study.demo.href}>{study.demo.label}</Link></Panel>}
    {study.status!=="Illustrative"&&<Text variant="meta">Last reviewed: {study.lastReviewed}</Text>}
  </DetailTemplate>;
}
