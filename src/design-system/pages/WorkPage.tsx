import {useState} from "react";
import {visibleCaseStudies,showPreviewExamples,findCaseStudy,filterCaseStudies,isSafeDemoUrl,isSafeImagePath} from "../../data/caseStudies";
import {studyCard} from "../../data/caseStudies";
import {ArchiveTemplate,ResponsiveArchive,DetailTemplate,Link,Text,TagList,ContentSection,Notice,FilterGroup,DataTable,Figure,StepSimulation,Panel,Heading} from "../index";

const categories=["All","Professional","Personal"] as const;
const links=[{href:"/",label:"← Luke Weller"},{href:"/work",label:"All selected work"}];

export function WorkArchive() {
  const [category,setCategory]=useState<typeof categories[number]>("All");
  const showFilters=visibleCaseStudies.length>=6;
  const studies=filterCaseStudies(visibleCaseStudies,showFilters?category:"All");
  return <ArchiveTemplate title="Selected Work" intro="Case studies from my professional and personal work.">
    {showPreviewExamples&&<Notice>Editorial preview: fictional examples, not actual projects or verified results.</Notice>}
    {showFilters&&<FilterGroup label="Filter selected work" values={categories} value={category} onChange={setCategory}/>}
    {studies.length?<ResponsiveArchive label="Selected work" headers={["Project","Type","Focus","Delivered"]} cards={studies.map(studyCard)} rows={studies.map(study=>({key:study.slug,cells:[<><Link href={`/work/${study.slug}`}>{study.title}</Link><Text variant="meta">{study.summary}</Text></>,study.status==="Illustrative"?"Fictional example":study.category,study.focus,study.status==="Illustrative"?"Not a real release":study.deliveredDate??"—"]}))}/>:<Text role="status">No case studies to display yet.</Text>}
  </ArchiveTemplate>;
}
export function CaseStudyDetail({slug}:{slug:string}) {
  const study=findCaseStudy(slug);
  if(!study)return <DetailTemplate links={links} title="Case study not found" intro="The requested work is not available."><Link href="/work">Browse selected work</Link></DetailTemplate>;
  return <DetailTemplate links={links} title={study.title} meta={study.status==="Illustrative"?"Fictional example · editorial preview":`${study.category} · ${study.status}`} intro={study.summary} headerExtra={<>{study.status==="Illustrative"&&<Notice>This is an illustrative case study with fictional scenarios and sample visuals. It is not a claim about Luke’s work or a real project.</Notice>}<TagList values={study.tags}/></>}>
    {study.sections.map((section,i)=><ContentSection key={i} id={`section-${i}`} title={section.heading}>
      {section.paragraphs.map((paragraph,j)=><Text key={j}>{paragraph}</Text>)}
      {section.quote&&<Panel><blockquote>{section.quote}</blockquote></Panel>}
      {section.bullets&&<ul>{section.bullets.map(bullet=><li key={bullet}>{bullet}</li>)}</ul>}
      {section.comparison&&<DataTable label={section.heading} headers={section.comparison.headers} rows={section.comparison.rows.map(([scenario,outcome])=>({key:scenario,cells:[scenario,outcome]}))} rowHeaders/>}
      {section.images?.filter(image=>isSafeImagePath(image.src)&&image.alt.trim()).map(image=><Figure key={image.src} {...image}/>)}
    </ContentSection>)}
    {study.demo?.kind==="simulation"&&<StepSimulation steps={study.demo.steps}/>}
    {study.demo?.kind==="live"&&isSafeDemoUrl(study.demo.href)&&<Panel><Heading>Try it yourself</Heading><Link href={study.demo.href}>{study.demo.label}</Link></Panel>}
    {study.status!=="Illustrative"&&<Text variant="meta">Last reviewed: {study.lastReviewed}</Text>}
  </DetailTemplate>;
}
