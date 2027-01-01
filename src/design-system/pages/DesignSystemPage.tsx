import {useEffect,useState} from "react";
import {BrandIcon} from "../atoms/BrandIcon";
import registry from "../foundations/token-registry.json";
import {ArchiveTemplate,ContentSection,Heading,Text,Button,Link,Tag,Input,Select,Textarea,ChoiceInput,TagList,Actions,Notice,Panel,FilterGroup,PortfolioCard,StepSimulation,RelatedLink,Field,Choice,FormStateExample,CardSection,ArticleSection,ReferenceList,DirectoryList,Disclosure,ColourSwatches} from "../index";

const choices=["All","Professional","Personal"] as const;
const swatches=registry.tokens.filter(token=>token.group==="colour"&&token.name!=="--focus-color");
const coreColours=swatches.filter(token=>["--bg-primary","--text-primary","--text-secondary","--accent","--control-border"].includes(token.name)||(token.name.startsWith("--status-")&&!token.name.endsWith("-bg")));
const spacings=registry.tokens.filter(token=>token.group==="spacing");
const chapters=[
  {id:"foundations",label:"Foundations",description:"Colour, typography, spacing, layout, responsiveness and motion.",parent:null},
  {id:"atoms",label:"Atoms",description:"Text, icons, buttons, links and native controls.",parent:null},
  {id:"molecules",label:"Molecules",description:"Fields, choices, cards, feedback and shared compositions.",parent:null},
  {id:"organisms",label:"Organisms",description:"Complete collections, articles, navigation and form workflows.",parent:null},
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
    if(legacyHash==="states")window.history.replaceState(null,"","/design-system/molecules#fields");
  },[legacyHash]);
  const chapter=chapters.find(item=>item.id===selectedId);
  const [selection,setSelection]=useState<typeof choices[number]>("All");
  const [sampleAction,setSampleAction]=useState("Ready");
  const [toggleSelected,setToggleSelected]=useState(false);
  if(!chapter)return <ArchiveTemplate title="Design library" intro="A practical guide to the reusable visual language and components behind this portfolio." className="ds-library-overview">
    {section&&<Notice tone="neutral">That library section was not found. Choose a topic below.</Notice>}
    <DirectoryList label="Atomic design hierarchy" entries={chapters.filter(item=>item.parent===null).map(item=>({href:"/design-system/"+item.id,label:item.label,description:item.description}))}/>
    <Text variant="meta">Real shared React components, shown with illustrative content. Use the section pages to explore examples and usage guidance.</Text>
  </ArchiveTemplate>;
  const content:Record<ChapterId,React.ReactNode>={
    foundations:<ContentSection id="foundations" title="Shared foundations">
      <Text>These are the common rules every layer uses. Foundations define values and behaviour, rather than creating separate visual components.</Text>
      <DirectoryList label="Foundation topics" entries={chapters.filter(item=>item.parent==="foundations").map(item=>({href:"/design-system/"+item.id,label:item.label,description:item.description}))}/>
      <Text>Use one separator between related records and use greater space and a single boundary between major sections. Use consistent patterns and proximity to show relationships; make the next action clear and remove decoration or repetition that does not help the reader. Use semantic HTML, readable contrast, natural reading order and visible keyboard focus throughout. Test narrow viewports, enlarged text and reduced motion.</Text>
      <Text>Guidance: <Link href="https://atomicdesign.bradfrost.com/chapter-2/" variant="inline" showArrow={false}>Atomic Design</Link>, <Link href="https://www.nngroup.com/articles/aesthetic-minimalist-design/" variant="inline" showArrow={false}>minimalist design</Link> and <Link href="https://www.w3.org/WAI/tutorials/page-structure/" variant="inline" showArrow={false}>accessible page structure</Link>.</Text>
    </ContentSection>,
    colours:<ContentSection id="colours" title="Colour tokens">
      <Text>Use the existing navy canvas, two text levels and one blue accent. Use that accent for interaction, not decorative emphasis. Reserve green, amber and red for meaningful feedback; status always has a text label. Keyboard focus reuses the accent through the focus colour alias. Non-interactive tags use the neutral surface.</Text>
      <Panel><ColourSwatches tokens={coreColours}/></Panel>
      <Disclosure label="All supporting surface and border tokens"><Panel><ColourSwatches tokens={swatches.filter(token=>!coreColours.includes(token))}/></Panel></Disclosure>
    </ContentSection>,
    spacing:<ContentSection id="spacing" title="4px base"><Panel><div className="ds-spacing-grid">{spacings.map(token=><div key={token.name}><span className="ds-space-example" style={{width:`var(${token.name})`}} aria-hidden="true"/><Text variant="meta">{token.label}</Text><Text variant="meta" className="ds-token-name">{token.name}</Text></div>)}</div><Text>Use closer spacing within a related group and larger gaps between separate sections so proximity communicates structure. Keep the same spacing for equivalent components. The scale assumes a default 16px root font size. Standalone interactive controls use a 44px target.</Text></Panel></ContentSection>,
    layout:<ContentSection id="layout" title="Responsive behaviour">
      <Panel><Heading level={3} variant="item">Layout and responsive composition</Heading><Text>Use the shared fluid page gutter and section rhythm. The site shell is capped at 1280px, archives at 1100px, and detailed articles at 760px. Collections use the available width, stacking on narrow screens rather than forcing a table or horizontal scrolling. Keep reading order unchanged when layouts reflow.</Text><Text>Use the 44px standalone control target, visible focus ring and existing surface radii. Motion is decorative and must respect reduced-motion preferences.</Text></Panel>
      <Panel><Heading level={3} variant="item">Layout, motion and sizing tokens</Heading><TokenList groups={["layout","motion"]} label="Layout and motion tokens"/></Panel>
      <Panel><Heading level={3} variant="item">Breakpoints</Heading><ReferenceList label="Responsive breakpoints" entries={registry.breakpoints.map(bp=>({key:bp.name,label:bp.name,value:`${bp.maxWidth}px and below`,description:bp.usage}))}/></Panel>
    </ContentSection>,
    typography:<ContentSection id="typography" title="Five size roles"><Panel>
      <Text variant="meta">Page title · --type-title (fluid)</Text><Heading level={3} variant="title">Product-minded Software Engineer</Heading>
      <Text variant="meta">Section heading · --type-section</Text><Heading level={3}>Selected Work</Heading>
      <Text variant="meta">Item heading · --type-base</Text><Heading level={3} variant="item">A clearly defined problem</Heading>
      <Text variant="meta">Lead and card title · --type-emphasis</Text><Text variant="lead">Introduce the problem and why it matters.</Text>
      <Text variant="meta">Body · --type-base / --line-copy</Text><Text>Readable body copy uses one system font; rely on size, weight and spacing rather than a different font or colour.</Text>
      <Text variant="meta">Supporting metadata · --type-sm</Text><Text variant="meta">2024–Present · Location</Text>
      <Text variant="meta">Small labels · --type-sm</Text><TagList values={["Product discovery", "UX design", "Engineering"]}/>
      <Text variant="meta">Inline link</Text><Text>See the <Link href="/experience" variant="inline" showArrow={false}>experience archive</Link> for an example.</Text>
      <Disclosure label="Font and type token registry"><TokenList groups={["typography"]} label="Typography tokens"/></Disclosure>
    </Panel></ContentSection>,
    atoms:<ContentSection id="atoms" title="Atomic controls"><Panel><Heading level={3} variant="item">Actions and input states</Heading><Notice tone="neutral">Use a Button for an operation, a Link for navigation. One primary action per group is a useful default; reserve disabled and busy states for genuinely unavailable actions.</Notice>
      <Actions><Button variant="primary" onClick={()=>setSampleAction("Primary action selected")}>Primary action</Button><Button onClick={()=>setSampleAction("Ready")}>Secondary action</Button><Button disabled>Unavailable</Button><Button busy>Loading</Button><Link href="/" variant="secondary">Internal link</Link><Link href="https://github.com/luke-weller">External link</Link></Actions>
      <Text role="status" variant="meta">Sample interaction: {sampleAction}</Text><Text>Hover or focus a control, press Tab to see its focus indicator, or select an available button to change the example state.</Text>
    </Panel>
      <Panel><Heading level={3} variant="item">Action variants</Heading><Text>Focus and press the live controls; selected is reserved for toggle controls. Disabled and busy are different states. Do not disable a link: omit it or explain why navigation is unavailable.</Text>
        <Actions><Button aria-pressed={toggleSelected} onClick={()=>setToggleSelected(value=>!value)}>Toggle selection</Button><Button variant="primary" disabled>Disabled primary</Button><Button variant="primary" busy busyLabel="Saving…">Save</Button></Actions><Text variant="meta">The examples above use the same Button component with different properties.</Text>
      </Panel>
      <Panel><Heading level={3} variant="item">Text and tags</Heading><Text>Use Heading and Text for semantic type and Tag for a short, non-interactive label.</Text><Text as="div"><Tag>Engineering</Tag></Text><Text><BrandIcon platform="github"/> GitHub · <BrandIcon platform="linkedin"/> LinkedIn</Text><Text>Decorative icons are hidden from screen readers; icon-only links need an accessible name.</Text><Link href="/design-system/typography">Typography foundations</Link></Panel>
      <Panel><Heading level={3} variant="item">Native form controls</Heading><Text>These atoms provide native input behaviour. Use the Field and Choice molecules in forms for visible labels, hints and validation messages.</Text>
        <label className="ds-field">Text input<Input defaultValue="Example text"/></label><label className="ds-field">Disabled input<Input disabled defaultValue="Unavailable"/></label>
        <label className="ds-field">Native select<Select defaultValue="example"><option value="example">Example option</option><option value="other">Another option</option></Select></label>
        <label className="ds-field">Text area<Textarea defaultValue="Example description" rows={2}/></label>
        <label className="ds-choice"><ChoiceInput type="checkbox" defaultChecked/><span>Native checkbox</span></label><label className="ds-choice"><ChoiceInput type="radio" name="atom-radio" defaultChecked/><span>Native radio</span></label>
      </Panel>
    </ContentSection>,
    molecules:<ContentSection id="molecules" title="Shared compositions">
      <ContentSection id="fields" title="Fields and choices" headingLevel={3}>
      <Text>Fields combine native controls with visible labels, hints and feedback. Errors have accessible descriptions and invalid state; warnings and successes do not mark valid fields invalid. Choice groups use a visible legend.</Text>
      <Panel><Heading level={4} variant="item">Field examples</Heading><Text variant="meta">The same field composition supports different native controls and validation feedback.</Text>
        <Field label="Empty field" placeholder="Example title" hint="Use concise wording."/>
        <Field label="Completed field" defaultValue="Project discovery"/>
        <Field label="Required field with error" required defaultValue="" feedback={{tone:"error",message:"Enter a title before continuing."}}/>
        <Field label="Warning field" defaultValue="Draft title" feedback={{tone:"warning",message:"Review the wording before publishing."}}/>
        <Field label="Validated field" defaultValue="example-slug" feedback={{tone:"success",message:"This example identifier is available."}}/>
        <Field label="Read-only field" defaultValue="Assigned reference" readOnly/>
        <Field label="Disabled field" defaultValue="Not available yet" disabled hint="Available once a project is selected."/>
        <Field label="Category" kind="select" defaultValue="" options={[{value:"",label:"Choose a category"},{value:"personal",label:"Personal"},{value:"professional",label:"Professional"}]}/>
        <Field label="Description" kind="textarea" defaultValue="A concise description."/>
        <fieldset className="ds-choice-group"><legend>Choice examples</legend><Choice type="checkbox">Unselected checkbox</Choice><Choice type="checkbox" defaultChecked>Selected checkbox</Choice><Choice type="checkbox" disabled>Disabled checkbox</Choice></fieldset>
      </Panel>
      <Link href="/design-system/organisms#form-workflow">See the complete form workflow</Link>
      </ContentSection><Panel><Notice tone="neutral">Combine atoms to express one purpose. Use the same record for experience and work; use labelled notices for meaningful status, never colour alone.</Notice><TagList values={["Design","Engineering","Research"]}/><Actions><Link href="/experience" variant="primary">View experience</Link><Link href="/work" variant="secondary">View work</Link></Actions><FilterGroup label="Example filters" values={choices} value={selection} onChange={setSelection}/><Text role="status" variant="meta">Selected filter: {selection}</Text></Panel>
      <ContentSection id="record-states" title="Record states" headingLevel={3}>
        <Text>Work, experience and education use the same record. Optional metadata and tags are content, not new visual styles. A connected record has one title link and a full-record target. Hover is a subtle surface on pointer devices; keyboard focus has one persistent outline; pressing has a temporary surface. There is no selected state for a link that navigates to another page. Non-interactive records have no arrow or focus target.</Text>
        <PortfolioCard period="Example role" title="Product discovery workshop" description="The same record used for experience and selected work." href="/experience" tags={["UX","Engineering"]}/>
        <PortfolioCard period="Non-interactive" title="Plain information" description="No action is available."/>
      </ContentSection>
      <Panel><Heading level={3} variant="item">Notice states</Heading><Notice tone="neutral">Empty · No matching items. Adjust your filters.</Notice><Notice>Loading · Retrieving items…</Notice><Notice tone="success">Success · The requested operation completed.</Notice><Notice tone="warning">Warning · Some information needs review.</Notice><Notice tone="error">Error · The request could not complete. Try again.</Notice><Text variant="meta">These are illustrative states, not live network requests. A real data component provides actionable retry and preserves context.</Text></Panel>
    </ContentSection>,
    organisms:<ContentSection id="organisms" title="Complete interactions"><Notice tone="neutral">Organisms coordinate a complete interaction. Keep the state local to the interaction and pass business information in as data.</Notice><CardSection id="collection-example" title="Card collection" headingLevel={3} items={[{period:"Example",title:"A reusable collection",description:"The same section composition used on the homepage.",href:"/work"}]} action={{href:"/work",label:"Browse selected work"}}/><ArticleSection id="article-example" headingLevel={3} content={{heading:"Article content",paragraphs:["The same content composition used in position write-ups and case studies."],bullets:["Text and supporting evidence stay in a consistent reading order."],comparison:{headers:["Context","Example decision"],rows:[{key:"example",cells:["Mobile comparison","Stack related values"]}]}}}/><StepSimulation steps={[{title:"Understand",description:"Identify the problem."},{title:"Validate",description:"Test the solution."}]}/><RelatedLink label="Example related navigation" title="Browse experience" href="/experience"/>
      <ContentSection id="form-workflow" title="Form workflow" headingLevel={3}><Text>Pristine, editing, invalid, submitting, success and recoverable failure. Preserve input, focus the invalid field, and announce useful changes without repeating every keystroke.</Text><FormStateExample headingLevel={4}/></ContentSection>
    </ContentSection>,
    templates:<ContentSection id="templates" title="Reusable page layouts">
      <ReferenceList label="Shared templates" entries={[
        {key:"site",label:"Site layout",description:"Shared header, main content and footer landmarks; one predictable navigation across the site."},
        {key:"home",label:"Home template",description:"Compact profile and work-first collections; a single reading sequence at every width."},
        {key:"archive",label:"Archive template",description:"Consistent heading and collection content with fluid gutters and stacked rows on mobile."},
        {key:"detail",label:"Detail template",description:"Narrow reading column with an article, contextual navigation and supporting content."}
      ]}/>
      <Text>Reuse the templates before creating a new layout. Verify real content, empty content, narrow viewports, enlarged text and keyboard operation.</Text><Link href="/design-system/pages">See the actual pages</Link>
    </ContentSection>,
    pages:<ContentSection id="pages" title="Real page examples"><DirectoryList label="Portfolio pages" entries={[
      {href:"/",label:"Home",description:"Profile and selected work."},
      {href:"/work",label:"Selected work",description:"Work archive and case study entry points."},
      {href:"/experience",label:"Experience",description:"Career archive."},
      {href:"/experience/levrx-full-stack-engineer",label:"Experience detail",description:"Shared article template with real content."},
      {href:"/experience/earlier-career",label:"Earlier career",description:"Narrative and historical reference list."},
      {href:"/design-system",label:"Design library",description:"The component directory itself."}
    ]}/></ContentSection>
  };
  return <ArchiveTemplate links={[{href:"/design-system",label:"← Design library"},...(chapter.parent?[{href:"/design-system/foundations",label:"Foundations"}]:[])]} title={chapter.label} intro={chapter.description} className="ds-library-chapter">
    {content[chapter.id]}
    <Link href="/design-system">All library sections</Link>
  </ArchiveTemplate>;
}
