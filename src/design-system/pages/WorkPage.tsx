import {useState} from "react";
import {visibleCaseStudies,findCaseStudy,filterCaseStudies,isSafeDemoUrl,isSafeImagePath,studyCard} from "../../data/caseStudies";
import {ArchiveTemplate,CardList,DetailTemplate,Link,Text,MetadataList,FilterGroup,ArticleSection,StepSimulation,Panel,Heading,ContentSection} from "../index";

const categories=["All","Professional","Personal"] as const;

export function WorkArchive() {
  const [category,setCategory]=useState<typeof categories[number]>("All");
  const showFilters=visibleCaseStudies.length>=6;
  const studies=filterCaseStudies(visibleCaseStudies,showFilters?category:"All");
  return <ArchiveTemplate title="Selected Work" intro="Case studies from my professional and personal work.">
    {showFilters&&<FilterGroup label="Filter selected work" values={categories} value={category} onChange={setCategory}/>}
    {studies.length?<CardList items={studies.map(studyCard)} headingLevel={2}/>:<Text role="status">No case studies to display yet.</Text>}
  </ArchiveTemplate>;
}

export function CaseStudyDetail({slug}:{slug:string}) {
  const study=findCaseStudy(slug);
  if(!study)return <DetailTemplate title="Case study not found" intro="The requested work is not available."><Link href="/work">Browse selected work</Link></DetailTemplate>;

  const meta=study.status==="Illustrative"?"Fictional example":`${study.category} · ${study.status}`;
  return <DetailTemplate title={study.title} meta={meta} intro={study.summary}>
    {study.sections.map((section,index) => <ArticleSection key={index} id={`section-${index}`} content={{
      ...section,
      images:(section.images??[]).filter(image=>isSafeImagePath(image.src)&&image.alt.trim())
    }}/>)}
    {study.demo?.kind==="simulation"&&<StepSimulation steps={study.demo.steps}/>}
    {study.demo?.kind==="live"&&isSafeDemoUrl(study.demo.href)&&<Panel><Heading>Try it yourself</Heading><Link href={study.demo.href}>{study.demo.label}</Link></Panel>}
    <ContentSection id="methods" title="Focus and methods">
      <Text>{study.focus}</Text>
      <MetadataList label="Methods and technologies" values={study.methods}/>
      {study.status!=="Illustrative"&&<Text variant="meta">Last reviewed: {study.lastReviewed}</Text>}
    </ContentSection>
    <Link href="/work">All selected work</Link>
  </DetailTemplate>;
}
