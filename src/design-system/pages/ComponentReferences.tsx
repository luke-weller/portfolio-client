import {useState,type ReactNode} from "react";
import registry from "../foundations/token-registry.json";
import {Actions,ArticleSection,BrandIcon,Button,CardList,CardSection,ColourSwatches,ContentSection,Disclosure,Figure,FilterGroup,Heading,Link,LinkArrow,LinkedParagraph,MetadataList,ProportionBars,ReferenceList,ResponsiveComparison,StepSimulation,Text} from "../index";
import {experienceDirectory,experienceCard} from "../../data/experienceData";
import {visibleCaseStudies,studyCard} from "../../data/caseStudies";

type Reference={
  id:string;
  title:string;
  description:string;
  variants?:string;
  states?:string;
  example?:ReactNode;
  usage?:{href:string;label:string};
};

const navigationStates="Default, hover, keyboard focus and active while pressed.";
const noInteraction="Not interactive.";
const linkUsage={href:"/",label:"See the homepage contact link"};
const articleUsage={href:"/experience/relocation",label:"See the editorial article"};
const comparisonUsage={href:"/design-system/layout#responsive",label:"Try the responsive comparison"};
const recordUsage={href:"/experience",label:"See the experience collection"};
const choices=["All","Professional","Personal"] as const;
const sampleRecords=[
  {title:"Product discovery workshop",period:"Example role",description:"A connected record with one title link.",href:"/experience"},
  {title:"Plain information",period:"Non-interactive",description:"No action is available."}
] as const;

function ReferenceChapter({id,title,intro,references}:{id:string;title:string;intro:string;references:readonly Reference[]}) {
  return <>
    <ContentSection id={id} title={title}>
      <Text>{intro}</Text>
      <Disclosure label="Jump to a reference"><CardList label="Reference index" items={references.map(ref=>({title:ref.title,href:"#"+ref.id}))} headingLevel={3}/></Disclosure>
    </ContentSection>
    {references.map(ref=><ContentSection key={ref.id} id={ref.id} title={ref.title}>
      <Text>{ref.description}</Text>
      <Text variant="meta">Variants: {ref.variants??"None"}. States: {ref.states??noInteraction}</Text>
      {ref.example}
      {ref.usage&&<Link href={ref.usage.href}>{ref.usage.label}</Link>}
    </ContentSection>)}
  </>;
}

function ButtonExample() {
  const [action,setAction]=useState("Ready");
  const [selected,setSelected]=useState(false);
  return <>
    <Actions>
      <Button variant="primary" onClick={()=>setAction("Primary action selected")}>Primary action</Button>
      <Button onClick={()=>setAction("Secondary action selected")}>Secondary action</Button>
      <Button variant="primary" disabled>Disabled primary</Button>
      <Button disabled>Unavailable</Button>
      <Button aria-pressed={selected} onClick={()=>setSelected(value=>!value)}>Toggle selected</Button>
    </Actions>
    <Text role="status" variant="meta">Sample interaction: {action}. Toggle: {selected?"Selected":"Not selected"}.</Text>
  </>;
}

function FilterExample() {
  const [selection,setSelection]=useState<typeof choices[number]>("All");
  return <>
    <FilterGroup label="Example filters" values={choices} value={selection} onChange={setSelection}/>
    <Text role="status" variant="meta">Selected filter: {selection}</Text>
  </>;
}

export function AtomReferences() {
  return <ReferenceChapter id="atoms" title="Atomic controls" intro="Each atom has its own reference. Try real pointer, keyboard and pressed states; outlined and selected states are used only where the actual component supports them." references={[
    {id:"button",title:"Button",description:"Perform an action. Keep one primary action per group; use disabled only when an action cannot be performed. A toggle has a real aria-pressed value.",variants:"Primary and secondary",states:"Default, hover, keyboard focus, active, disabled; selected only for toggle buttons.",example:<ButtonExample/>},
    {id:"link",title:"Link",description:"Navigate with a native link. Inline links use bold primary text, an underline on interaction, and a persistent keyboard focus indicator. The bare variant belongs to navigation, records and social links; the outlined variant is reserved for the keyboard skip link.",variants:"Text, inline, bare, outlined skip link; optional decorative arrow",states:navigationStates+" No disabled state.",example:<><Actions><Link href="/">Internal link</Link><Link href="https://github.com/luke-weller">External link</Link></Actions><Text>Read the <Link href="/experience" variant="inline" showArrow={false}>experience archive</Link> for an inline example.</Text></>,usage:linkUsage},
    {id:"heading",title:"Heading",description:"Set the semantic heading level independently of its visual size; use one page title and logical heading order.",variants:"Title, section and item",example:<><Heading level={3} variant="title">Page title</Heading><Heading level={3} variant="section">Section heading</Heading><Heading level={3} variant="item">Item heading</Heading></>,usage:{href:"/design-system/typography",label:"See the typography foundations"}},
    {id:"text",title:"Text",description:"Use paragraphs for readable copy, spans for metadata within an existing element, and lead text for summaries.",variants:"Body, lead and metadata",example:<><Text>Body text for readable copy.</Text><Text variant="lead">Lead text for a summary.</Text><Text variant="meta">Supporting metadata.</Text></>},
    {id:"brand-icon",title:"BrandIcon",description:"Decorative icon paths are hidden from screen readers; icon-only links need an accessible name.",variants:"GitHub and LinkedIn",example:<Text><BrandIcon platform="github"/> GitHub · <BrandIcon platform="linkedin"/> LinkedIn</Text>,usage:{href:"/",label:"See the footer social links"}},
    {id:"link-arrow",title:"LinkArrow",description:"A decorative direction cue, not a link or control on its own. Interior and exterior destinations share the same atom.",variants:"Internal and external",example:<Text>Internal <LinkArrow href="/experience"/> · External <LinkArrow href="https://github.com/luke-weller"/></Text>}
  ]}/>;
}

export function MoleculeReferences() {
  const colours=registry.tokens.filter(token=>["--text-primary","--accent"].includes(token.name));
  const widths=registry.tokens.filter(token=>["--content-width","--archive-width"].includes(token.name)).map(token=>({label:token.label,value:Number.parseFloat(token.value),unit:"px"}));
  return <ReferenceChapter id="molecules" title="Shared compositions" intro="These references cover the 15 molecules currently used by the portfolio and library. Each combines real atoms; no speculative component or duplicate directory style." references={[
    {id:"record-states",title:"PortfolioCard",description:"Projects, experience, education and library directories share the same record. Metadata and description are optional content. The connected record has one link and a full-record pointer target.",variants:"Connected or non-interactive record",states:"Default, hover, one persistent keyboard focus outline and a temporary active surface when connected; no selected or disabled link state.",example:<CardList items={sampleRecords} headingLevel={3}/>,usage:recordUsage},
    {id:"metadata-list",title:"MetadataList",description:"Plain-text skills and methods wrap as a semantic list; separators are decorative, not clickable tags.",example:<MetadataList label="Example skills" values={["Design","Engineering","Research"]}/>,usage:{href:"/experience/levrx-full-stack-engineer#role-context",label:"See skills and technologies"}},
    {id:"actions",title:"Actions",description:"Group controls for one purpose. Wrap on narrow screens, keep click targets on the individual controls.",states:"Each child link or button owns its interaction states.",example:<Actions><Link href="/experience">View experience</Link><Link href="/work">View projects</Link></Actions>},
    {id:"filter-group",title:"FilterGroup",description:"A group of real toggle buttons with one selected value and an accessible group label.",variants:"Available choices supplied as data",states:"Default, hover, keyboard focus, active and selected.",example:<FilterExample/>},
    {id:"content-section",title:"ContentSection",description:"This reference uses the same semantic section, heading and anchor pattern as the homepage. Section links move focus to the heading, while the contents retain the shared spacing rhythm.",variants:"Heading level 2 or 3",usage:{href:"/#about",label:"See a homepage section"}},
    {id:"page-header",title:"PageHeader",description:"The title and introduction above this chapter use the real page-header molecule. Article headers also support metadata and a lead.",variants:"Archive and detail",usage:articleUsage},
    {id:"linked-paragraph",title:"LinkedParagraph",description:"Render plain paragraphs or a sequence of text and semantic inline links. The paragraph is not a control.",variants:"Body and other Text variants",states:"Inline links own navigation states.",example:<LinkedParagraph content={["Read the ",{label:"career story",href:"/experience/relocation"}," in the shared article layout."]}/>},
    {id:"related-link",title:"RelatedLink",description:"Contextual article navigation combines a short label, destination title and direction arrow. The surrounding surface is used in real detail pages, not as a generic library card.",states:navigationStates,usage:{href:"/experience/relocation",label:"See related navigation at the end of this article"}},
    {id:"panel",title:"Panel",description:"A bounded surface for a genuine self-contained interaction or live-demo link, not a card around ordinary documentation.",states:"Child controls own their states.",usage:{href:"/design-system/organisms#step-simulation",label:"See the actual simulation surface"}},
    {id:"figure",title:"Figure",description:"A responsive image has meaningful alternative text and an optional caption. This reused illustrative diagram is a component example, not a delivered project.",variants:"Image with or without caption",example:<Figure src="/case-studies/example-order-status.svg" alt="Illustrative workflow: two sources feed customer progress from received to preparing to dispatched." caption="Illustrative image and its caption."/>},
    {id:"reference-list",title:"ReferenceList",description:"Pair a term with its value or description. Rows stack responsively rather than forcing a wide table.",variants:"Description, optional value",example:<ReferenceList label="Sample reference" entries={[{key:"gutter",label:"Page gutter",value:"16–48px nominal",description:"Keeps content away from the viewport edge."},{key:"record",label:"Record separator",value:"1px",description:"Divides related records."}]}/>,usage:{href:"/experience/earlier-career#roles",label:"See earlier career entries"}},
    {id:"disclosure",title:"Disclosure",description:"Native details and summary reveal optional information. The keyboard and screen-reader expanded state come from the browser.",states:"Closed, open and keyboard focus.",example:<Disclosure label="Show optional details"><Text>This content is available when the disclosure is open.</Text></Disclosure>},
    {id:"colour-swatches",title:"ColourSwatches",description:"Render real semantic colour tokens and their roles using the reference list; the colour block is decorative.",example:<ColourSwatches label="Example colour roles" tokens={colours}/>,usage:{href:"/design-system/colours",label:"See the complete colour palette"}},
    {id:"proportion-bars",title:"ProportionBars",description:"Show relative token values with text labels and a caption; graphics are supplementary to the numeric values.",example:<ProportionBars items={widths} caption="Relative content and archive widths."/>},
    {id:"responsive-comparison",title:"ResponsiveComparison",description:"Compare related values using stacked reference rows on narrow viewports and a semantic table when space permits.",variants:"Stacked rows or table, chosen by available width",example:<ResponsiveComparison label="Sample comparison" headers={["Condition","Result"]} rows={[["Narrow content","Stack related values"],["Enough space","Show a semantic table"]]}/>,usage:comparisonUsage}
  ]}/>;
}

export function OrganismReferences() {
  return <ReferenceChapter id="organisms" title="Complete interactions" intro="Organisms compose atoms and molecules for complete tasks. Where the component depends on the surrounding page, inspect the real page instead of building a second pretend version." references={[
    {id:"profile-panel",title:"ProfilePanel",description:"Homepage introduction with name, role, summary and optional contact action. Inspect its actual placement and shared spacing.",variants:"With or without actions",states:"The contact link owns navigation states.",usage:linkUsage},
    {id:"primary-navigation",title:"PrimaryNavigation",description:"The header on this page is the real component. Navigate to a page to see its current-page indicator: 4px accent aligned with the 2px boundary. Nested pages use aria-current=location; the current page uses aria-current=page.",states:"Default, hover, keyboard focus and current page or location.",usage:{href:"/experience",label:"See selected Experience navigation"}},
    {id:"breadcrumbs",title:"Breadcrumbs",description:"The link above this chapter demonstrates the same compact context navigation used by article pages.",states:navigationStates,usage:articleUsage},
    {id:"related-navigation",title:"RelatedNavigation",description:"An intrinsic grid of contextual RelatedLink items; wraps to one column when space is limited.",states:"Each related link owns its navigation states.",usage:{href:"/experience/relocation",label:"See related links at the end of the article"}},
    {id:"card-list",title:"CardList",description:"The records on library directories, Home and archives use the same collection. The jump list above is also a real CardList, not another card variant.",variants:"Connected or plain records, optional metadata or description",states:"Each connected record owns its states.",usage:recordUsage},
    {id:"collection-example",title:"CardSection",description:"A titled ContentSection containing a CardList and optional end action. Its section rhythm is shared with the other homepage sections.",variants:"With or without end action",states:"Record and action links own their states.",example:<CardSection id="collection-live-example" title="Example collection" headingLevel={3} items={[{title:"A reusable collection",description:"The same record used on the homepage.",href:"/experience"}]} action={{href:"/experience",label:"Browse experience"}}/>},
    {id:"article-example",title:"ArticleSection",description:"Readable article content can contain paragraphs, linked prose, lists, images and responsive comparisons without changing the reading order.",variants:"Optional evidence, lists and media",states:"Only links and embedded controls are interactive.",example:<ArticleSection id="article-live-example" headingLevel={3} content={{heading:"Article content",paragraphs:["The same content composition used in position write-ups and case studies."],bullets:["Text and supporting evidence stay in a consistent reading order."],comparison:{headers:["Context","Example decision"],rows:[["Mobile comparison","Stack related values"]]}}}/>,usage:articleUsage},
    {id:"step-simulation",title:"StepSimulation",description:"A real, local, synthetic-data walkthrough. Back and Next disable at the ends; Reset returns to the first step and a live region announces progress.",states:"Default, hover, keyboard focus, active, disabled controls and current step.",example:<StepSimulation headingLevel={3} steps={[{title:"Understand",description:"Identify the problem."},{title:"Validate",description:"Test the solution."}]}/>},
    {id:"portfolio-footer",title:"PortfolioFooter",description:"The footer at the end of every page shows the actual social links and library access; the home page also includes site credits. Its boundary uses the shared section rhythm.",variants:"With or without credits",states:"Links own navigation and keyboard focus states.",usage:{href:"/",label:"See the homepage footer"}},
    {id:"page-layout-example",title:"PageLayoutExample",description:"The live foundations layout specimen uses the same width, gutter and section-gap tokens.",usage:{href:"/design-system/layout#layout",label:"See the layout demonstration"}},
    {id:"responsive-examples",title:"ResponsiveExamples",description:"Diagrams and a real comparison demonstrate available-width composition.",states:"The comparison width switch uses actual selected filter state.",usage:comparisonUsage},
    {id:"motion-examples",title:"MotionExamples",description:"Live controls demonstrate target size, real visible focus and reduced-motion-aware destination feedback.",states:"Default, hover, keyboard focus, active and toggle selected.",usage:{href:"/design-system/layout#motion",label:"Try interaction and motion"}},
    {id:"reading-example",title:"ReadingExample",description:"Live examples of standard, enlarged and custom-spaced body text.",states:"The view selector uses actual selected filter state.",usage:{href:"/design-system/layout#layout-checks",label:"Try text reflow"}}
  ]}/>;
}

export function TemplateReferences() {
  return <ReferenceChapter id="templates" title="Reusable page layouts" intro="Templates arrange real components and semantic landmarks rather than adding visual variants. Open the actual page to see its layout." references={[
    {id:"site-layout",title:"SiteLayout",description:"This page uses the shared header, main content, footer and keyboard skip link. Sticky behaviour adapts to short viewports.",states:"Navigation current state and keyboard focus belong to the actual links.",usage:{href:"/",label:"See the shared site layout"}},
    {id:"home-template",title:"HomeTemplate",description:"Compact profile and work-first collections in one reading sequence. Section boundaries and the footer use the common rhythm.",usage:{href:"/",label:"See the homepage"}},
    {id:"archive-template",title:"ArchiveTemplate",description:"This chapter uses the shared page header, optional contextual links and constrained archive content. Records stack on narrow screens.",variants:"With or without contextual navigation",usage:recordUsage},
    {id:"detail-template",title:"DetailTemplate",description:"Editorial article layout with readable prose, wider evidence and generous internal section rhythm.",variants:"With or without context link, metadata and lead",usage:articleUsage}
  ]}/>;
}

export function PageReferences() {
  return <ReferenceChapter id="pages" title="Real page examples" intro="These are the actual page patterns and routes, assembled from the same templates. Open the page to observe its real navigation and content states." references={[
    {id:"home-page",title:"HomePage",description:"Profile, selected work when available, experience and About.",usage:{href:"/",label:"Open Home"}},
    {id:"work-archive",title:"WorkArchive",description:"Projects collection or a meaningful empty state. The filter appears only when there are enough studies.",states:"Available projects, empty collection and optional selected category.",usage:{href:"/work",label:"Open My projects"}},
    {id:"case-study-detail",title:"CaseStudyDetail",description:"Editorial work detail uses sections, images, methods and optional demonstration. Preview-only examples are not linked on production.",states:"Existing approved or preview-visible project; recoverable not-found state.",example:visibleCaseStudies.length?<CardList label="Available study pages" headingLevel={3} items={visibleCaseStudies.map(studyCard)}/>:<Text variant="meta">No approved public case study is available yet.</Text>},
    {id:"experience-archive",title:"ExperienceArchive",description:"Career and education collections use the shared record list.",usage:{href:"/experience",label:"Open Experience"}},
    {id:"experience-detail",title:"ExperienceDetail",description:"Canonical role, relocation and earlier-career pages reuse the article and collection patterns. Old role bookmarks lead to their canonical page.",states:"Existing entry or recoverable not-found state.",example:<CardList label="Canonical experience pages" headingLevel={3} items={experienceDirectory.map(experienceCard)}/>},
    {id:"about-page",title:"AboutPage",description:"The longer personal career story, linked from the homepage.",usage:{href:"/about",label:"Open About"}},
    {id:"design-system-page",title:"DesignSystemPage",description:"The directory and chapter views document actual components and foundations. The page-owned reference chapter, token list and local interaction examples compose the same shared sections, records, disclosures and controls; they are not additional interface components.",variants:"Directory, chapter and recoverable unknown chapter",usage:{href:"/design-system",label:"Open the design library"}},
    {id:"not-found-page",title:"Not-found page",description:"Unrecognised paths use the real detail template with a way back home.",usage:{href:"/not-found-example",label:"Open the not-found example"}}
  ]}/>;
}
