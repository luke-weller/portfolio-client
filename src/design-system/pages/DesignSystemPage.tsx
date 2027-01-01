import {useEffect,useState} from "react";
import registry from "../foundations/token-registry.json";
import {ArchiveTemplate,ContentSection,Heading,Text,Button,Link,BrandIcon,MetadataList,Actions,Panel,FilterGroup,PortfolioCard,StepSimulation,RelatedLink,CardSection,ArticleSection,ReferenceList,DirectoryList,Disclosure,ColourSwatches} from "../index";

const choices=["All","Professional","Personal"] as const;
const swatches=registry.tokens.filter(token=>token.group==="colour"&&token.name!=="--focus-color");
const coreColours=swatches.filter(token=>["--bg-primary","--text-primary","--text-secondary","--accent","--control-border"].includes(token.name));
const spacings=registry.tokens.filter(token=>token.group==="spacing");
const moleculeInventory=[
  {key:"record",label:"PortfolioCard",description:"Projects, experience and education records."},
  {key:"metadata",label:"MetadataList",description:"Plain-text skills and methods, with wrapping separators."},
  {key:"actions",label:"Actions",description:"Profile contact and walkthrough controls."},
  {key:"panel",label:"Panel",description:"Walkthrough, live demo and library example surfaces."},
  {key:"figure",label:"Figure",description:"Case-study images and captions."},
  {key:"section",label:"ContentSection / PageHeader",description:"Shared headings, sections and reading order."},
  {key:"filters",label:"FilterGroup",description:"Projects archive filter when six or more studies exist."},
  {key:"related",label:"RelatedLink",description:"Contextual experience navigation."},
  {key:"prose",label:"LinkedParagraph",description:"About, articles and site credits."},
  {key:"comparison",label:"ResponsiveComparison",description:"Paired case-study evidence, table on wide screens and stacked on phones."},
  {key:"reference",label:"ReferenceList",description:"Earlier career history, comparisons and token references."},
  {key:"directory",label:"DirectoryList / Disclosure / ColourSwatches",description:"Actual library navigation and token documentation."}
];
const organismInventory=[
  {key:"collection",label:"CardList / CardSection",description:"Projects, experience and education collections."},
  {key:"article",label:"ArticleSection",description:"Shared experience and case-study narratives."},
  {key:"profile",label:"ProfilePanel",description:"Compact homepage introduction."},
  {key:"nav",label:"PrimaryNavigation / Breadcrumbs / RelatedNavigation",description:"Site, library and contextual article navigation."},
  {key:"footer",label:"PortfolioFooter",description:"Shared social links, library access and credits."},
  {key:"walkthrough",label:"StepSimulation",description:"Interactive case-study walkthrough and disabled boundary states."}
];
const chapters=[
  {id:"foundations",label:"Foundations",description:"Colour, typography, spacing, layout, responsiveness and motion.",parent:null},
  {id:"atoms",label:"Atoms",description:"Text, icons, buttons and links.",parent:null},
  {id:"molecules",label:"Molecules",description:"Records, metadata, filters and shared compositions.",parent:null},
  {id:"organisms",label:"Organisms",description:"Collections, articles, navigation and interactive walkthroughs.",parent:null},
  {id:"templates",label:"Templates",description:"Shared responsive layout and page structure.",parent:null},
  {id:"pages",label:"Pages",description:"Real portfolio examples built from the templates.",parent:null},
  {id:"colours",label:"Colour",description:"Palette, semantic roles and contrast.",parent:"foundations"},
  {id:"spacing",label:"Spacing",description:"The 4px scale and how to group content.",parent:"foundations"},
  {id:"typography",label:"Typography",description:"Type hierarchy, text styles and font tokens.",parent:"foundations"},
  {id:"layout",label:"Layout, responsiveness and motion",description:"Content widths, grids, breakpoints, sizing and focus.",parent:"foundations"}
] as const;
type ChapterId=typeof chapters[number]["id"];
function TokenList({groups,label}:{groups:readonly string[];label:string}) {
  return <ReferenceList label={label} entries={registry.tokens.filter(token=>groups.includes(token.group)).map(token=>({key:token.name,label:token.label,value:<span className="ds-token-name">{token.name} · {token.value}</span>,description:token.usage}))}/>;
}
export function DesignSystemPage({section=""}:{section?:string}) {
  const [hash,setHash]=useState(()=>window.location.hash.slice(1));
  useEffect(()=>{
    const updateHash=()=>setHash(window.location.hash.slice(1));
    window.addEventListener("hashchange",updateHash);
    return ()=>window.removeEventListener("hashchange",updateHash);
  },[]);
  const legacyHash=section||hash;
  const selectedId=legacyHash==="states"?"molecules":legacyHash;
  useEffect(()=>{
    if(legacyHash==="states"||(section==="molecules"&&hash==="fields"))window.history.replaceState(null,"","/design-system/molecules#record-states");
    if(section==="organisms"&&hash==="form-workflow")window.history.replaceState(null,"","/design-system/organisms");
  },[legacyHash,section,hash]);
  const chapter=chapters.find(item=>item.id===selectedId);
  const [selection,setSelection]=useState<typeof choices[number]>("All");
  const [sampleAction,setSampleAction]=useState("Ready");
  if(!chapter)return <ArchiveTemplate title="Design library" intro="A practical guide to the reusable visual language and components behind this portfolio." className="ds-library-overview">
    {section&&<Text>That library section was not found. Choose a topic below.</Text>}
    <DirectoryList label="Atomic design hierarchy" entries={chapters.filter(item=>item.parent===null).map(item=>({href:"/design-system/"+item.id,label:item.label,description:item.description}))}/>
    <Text variant="meta">Real shared React components, shown with illustrative content. Use the section pages to explore examples and usage guidance.</Text>
  </ArchiveTemplate>;
  const content:Record<ChapterId,React.ReactNode>={
    foundations:<ContentSection id="foundations" title="Shared foundations">
      <Text>These are the common rules every layer uses. Foundations define values and behaviour, rather than creating separate visual components.</Text>
      <DirectoryList label="Foundation topics" entries={chapters.filter(item=>item.parent==="foundations").map(item=>({href:"/design-system/"+item.id,label:item.label,description:item.description}))}/>
      <Text>Use a subtle separator between related records, and greater space with a single stronger boundary between major sections. Use consistent patterns and proximity to show relationships; make the next action clear and remove decoration or repetition that does not help the reader. Use semantic HTML, readable contrast, natural reading order and visible keyboard focus throughout. Test narrow viewports, enlarged text and reduced motion.</Text>
      <Text>Guidance: <Link href="https://atomicdesign.bradfrost.com/chapter-2/" variant="inline" showArrow={false}>Atomic Design</Link>, <Link href="https://www.nngroup.com/articles/aesthetic-minimalist-design/" variant="inline" showArrow={false}>minimalist design</Link> and <Link href="https://www.w3.org/WAI/tutorials/page-structure/" variant="inline" showArrow={false}>accessible page structure</Link>.</Text>
    </ContentSection>,
    colours:<ContentSection id="colours" title="Colour tokens">
      <Text>Use the existing navy canvas, two text levels and one blue accent. Use that accent for interaction, not decorative emphasis. Keep status labels as text; add new semantic colours only when a real feature requires them. Keyboard focus reuses the accent through the focus colour alias. Skills and methods are plain metadata, not interactive controls.</Text>
      <ColourSwatches label="Core colours" tokens={coreColours}/>
      <Disclosure label="All supporting surface and border tokens"><ColourSwatches label="Supporting colours" tokens={swatches.filter(token=>!coreColours.includes(token))}/></Disclosure>
    </ContentSection>,
    spacing:<ContentSection id="spacing" title="4px base"><Panel><div className="ds-spacing-grid">{spacings.map(token=><div key={token.name}><span className="ds-space-example" style={{width:`var(${token.name})`}} aria-hidden="true"/><Text variant="meta" className="ds-spacing-label">{token.label}</Text><Text variant="meta" className="ds-token-name">{token.name}</Text></div>)}</div><Text>Use closer spacing within a related group and larger gaps between separate sections so proximity communicates structure. Keep the same spacing for equivalent components. The scale assumes a default 16px root font size. Standalone interactive controls use a 44px target.</Text></Panel></ContentSection>,
    layout:<ContentSection id="layout" title="Responsive behaviour">
      <Panel><Heading level={3} variant="item">Layout and responsive composition</Heading><Text>Use the shared fluid page gutter and section rhythm. The site shell is capped at 1280px, archives at 1100px, and detailed articles at 760px. Collections and comparisons respond to the width of their own container, stacking when narrow or text is enlarged. Related links wrap into as many columns as fit without leaving empty grid columns. Keep reading order unchanged when layouts reflow. The compact sticky navigation uses its measured height to offset scrolling and stays in flow on very short viewports.</Text><Text>Use the 44px standalone control target, visible focus ring and existing surface radii. Let layout reflow naturally with no layout animation; decorative motion respects reduced-motion preferences.</Text></Panel>
      <Panel><Heading level={3} variant="item">Viewport rules</Heading><ReferenceList label="Viewport breakpoints" entries={registry.breakpoints.map(bp=>({key:bp.name,label:bp.name,value:`${bp.maxWidth}px and below`,description:bp.usage}))}/><Heading level={3} variant="item">Content-width rules</Heading><ReferenceList label="Container breakpoints" entries={registry.containers.map(rule=>({key:rule.name,label:rule.name,value:`${rule.minRem}rem and above`,description:rule.usage}))}/></Panel>
      <Disclosure label="Layout, motion and sizing tokens"><Panel><TokenList groups={["layout","motion"]} label="Layout and motion tokens"/></Panel></Disclosure>
    </ContentSection>,
    typography:<ContentSection id="typography" title="Five size roles">
      <ReferenceList label="Type examples" entries={[
        {key:"title",label:"Page title",value:"--type-title (fluid)",description:<Heading level={3} variant="title">Product-minded Software Engineer</Heading>},
        {key:"section",label:"Section heading",value:"--type-section (fluid)",description:<Heading level={3}>Selected projects</Heading>},
        {key:"item",label:"Item heading",value:"--type-base",description:<Heading level={3} variant="item">A clearly defined problem</Heading>},
        {key:"lead",label:"Lead and card title",value:"--type-emphasis",description:<Text variant="lead">Introduce the problem and why it matters.</Text>},
        {key:"body",label:"Body",value:"--type-base / --line-copy",description:"Readable body copy uses one system font; rely on size, weight and spacing rather than a different font or colour."},
        {key:"metadata",label:"Supporting metadata",value:"--type-sm",description:<Text variant="meta">2024–Present · Location</Text>},
        {key:"small",label:"Small labels",value:"--type-sm",description:<Text variant="meta">Product discovery · UX design · Engineering</Text>},
        {key:"link",label:"Inline link",description:<Text>See the <Link href="/experience" variant="inline" showArrow={false}>experience archive</Link> for an example.</Text>}
      ]}/>
      <Disclosure label="Font and type token registry"><TokenList groups={["typography"]} label="Typography tokens"/></Disclosure>
    </ContentSection>,
    atoms:<ContentSection id="atoms" title="Atomic controls"><Panel><Heading level={3} variant="item">Actions and navigation states</Heading><Text>Use a Button for an action, a Link for navigation. One primary action per group is a useful default; disable an action only when it cannot be performed.</Text>
      <Actions><Button variant="primary" onClick={()=>setSampleAction("Primary action selected")}>Primary action</Button><Button onClick={()=>setSampleAction("Ready")}>Secondary action</Button><Button disabled>Unavailable</Button><Button variant="primary" disabled>Disabled primary</Button><Link href="/" variant="secondary">Internal link</Link><Link href="https://github.com/luke-weller">External link</Link></Actions>
      <Text role="status" variant="meta">Sample interaction: {sampleAction}</Text><Text>Hover or focus a control, press Tab to see its focus indicator, or select an available button to change the example state.</Text>
    </Panel>
      <Text>Selected is reserved for the filter group's toggle buttons in Molecules. Links never have a disabled state.</Text>
      <Panel><Heading level={3} variant="item">Text and icons</Heading><Text>Use Heading and Text for semantic type and clear reading order.</Text><Text><BrandIcon platform="github"/> GitHub · <BrandIcon platform="linkedin"/> LinkedIn</Text><Text>Decorative icons are hidden from screen readers; icon-only links need an accessible name.</Text><Link href="/design-system/typography">Typography foundations</Link></Panel>
    </ContentSection>,
    molecules:<ContentSection id="molecules" title="Shared compositions">
      <Panel><Text>Combine atoms for one purpose. Use the same record for experience and projects; use text labels for meaningful status.</Text><MetadataList label="Example skills" values={["Design","Engineering","Research"]}/><Actions><Link href="/experience">View experience</Link><Link href="/work" variant="secondary">View projects</Link></Actions><FilterGroup label="Example filters" values={choices} value={selection} onChange={setSelection}/><Text role="status" variant="meta">Selected filter: {selection}</Text></Panel>
      <ContentSection id="record-states" title="Record states" headingLevel={3}>
        <Text>Projects, experience and education use the same record. Optional metadata and descriptions are content, not new visual styles. A connected record has one title link and a full-record target. Hover is a subtle surface on pointer devices; keyboard focus has one persistent outline; pressing has a temporary surface. There is no selected state for a link that navigates to another page. Non-interactive records have no arrow or focus target.</Text>
        <PortfolioCard period="Example role" title="Product discovery workshop" description="The same record used for experience and projects." href="/experience"/>
        <PortfolioCard period="Non-interactive" title="Plain information" description="No action is available."/>
      </ContentSection>
      <Disclosure label="Actual molecule inventory"><ReferenceList label="Molecules in use" entries={moleculeInventory}/></Disclosure>
    </ContentSection>,
    organisms:<ContentSection id="organisms" title="Complete interactions"><Text>Organisms coordinate a complete interaction. Keep the state local to the interaction and pass business information in as data.</Text><CardSection id="collection-example" title="Card collection" headingLevel={3} items={[{period:"Example",title:"A reusable collection",description:"The same section composition used on the homepage.",href:"/work"}]} action={{href:"/work",label:"Browse projects"}}/><ArticleSection id="article-example" headingLevel={3} content={{heading:"Article content",paragraphs:["The same content composition used in position write-ups and case studies."],bullets:["Text and supporting evidence stay in a consistent reading order."],comparison:{headers:["Context","Example decision"],rows:[["Mobile comparison","Stack related values"]]}}}/><StepSimulation steps={[{title:"Understand",description:"Identify the problem."},{title:"Validate",description:"Test the solution."}]}/><RelatedLink label="Example related navigation" title="Browse experience" href="/experience"/>
      <Disclosure label="Actual organism inventory"><ReferenceList label="Organisms in use" entries={organismInventory}/></Disclosure>
    </ContentSection>,
    templates:<ContentSection id="templates" title="Reusable page layouts">
      <ReferenceList label="Shared templates" entries={[
        {key:"site",label:"Site layout",description:"Shared header, main content and footer landmarks; one predictable compact sticky navigation across the site."},
        {key:"home",label:"Home template",description:"Compact profile and work-first collections; a single reading sequence at every width."},
        {key:"archive",label:"Archive template",description:"Consistent heading and collection content with fluid gutters and stacked rows on mobile."},
        {key:"detail",label:"Detail template",description:"Narrow reading column with an article, a back-to-archive link and contextual navigation."}
      ]}/>
      <Text>Reuse the templates before creating a new layout. Verify real content, empty content, narrow viewports, enlarged text and keyboard operation.</Text><Link href="/design-system/pages">See the actual pages</Link>
    </ContentSection>,
    pages:<ContentSection id="pages" title="Real page examples"><DirectoryList label="Portfolio pages" entries={[
      {href:"/",label:"Home",description:"Profile and selected projects."},
      {href:"/work",label:"My projects",description:"Projects archive and case study entry points."},
      {href:"/experience",label:"Experience",description:"Career archive."},
      {href:"/about",label:"About",description:"Career story, AI-assisted engineering and life outside work."},
      {href:"/experience/levrx-full-stack-engineer",label:"Experience detail",description:"Shared article template with real content."},
      {href:"/experience/relocation",label:"Moving to America",description:"A career chapter using the shared detail template."},
      {href:"/experience/earlier-career",label:"Earlier career",description:"Narrative and historical reference list."},
      {href:"/design-system",label:"Design library",description:"The component directory itself."}
    ]}/></ContentSection>
  };
  return <ArchiveTemplate links={[{href:"/design-system",label:"← Design library"},...(chapter.parent?[{href:"/design-system/foundations",label:"Foundations"}]:[])]} title={chapter.label} intro={chapter.description} className="ds-library-chapter">
    {content[chapter.id]}
    <Link href="/design-system">All library sections</Link>
  </ArchiveTemplate>;
}
