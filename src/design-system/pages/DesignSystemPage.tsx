import {portfolioHomeLink} from "../../data/profileData";
import {useEffect,useState} from "react";
import registry from "../foundations/token-registry.json";
import {ArchiveTemplate,ContentSection,Heading,Text,Button,Link,TagList,Actions,Notice,Panel,FilterGroup,PortfolioCard,StepSimulation,RelatedLink,Field,Choice,FormStateExample,ResponsiveArchive,CardSection,ArticleSection,ReferenceList,DirectoryList,Disclosure} from "../index";

const choices=["All","Professional","Personal"] as const;
const swatches=registry.tokens.filter(token=>token.group==="colour");
const coreColours=swatches.filter(token=>["--bg-primary","--text-primary","--text-secondary","--text-muted","--accent","--control-border","--focus-color"].includes(token.name)||(token.name.startsWith("--status-")&&!token.name.endsWith("-bg")));
const spacings=registry.tokens.filter(token=>token.group==="spacing");
const chapters=[
  {id:"colours",label:"Colour",description:"Palette, semantic roles and contrast.",group:"Foundations"},
  {id:"spacing",label:"Spacing",description:"The 4px scale and how to group content.",group:"Foundations"},
  {id:"typography",label:"Typography",description:"Type hierarchy, text styles and font tokens.",group:"Foundations"},
  {id:"layout",label:"Layout and motion",description:"Responsive widths, sizing and movement.",group:"Foundations"},
  {id:"atoms",label:"Buttons and links",description:"Action controls, selection and busy states.",group:"Components"},
  {id:"states",label:"Forms and states",description:"Fields, errors, warnings and save behaviour.",group:"Components"},
  {id:"molecules",label:"Molecules",description:"Cards, notices, tags and filters.",group:"Components"},
  {id:"organisms",label:"Organisms",description:"Collections, archives, articles and workflows.",group:"Patterns"},
  {id:"templates",label:"Templates and pages",description:"The assembled page layouts.",group:"Patterns"}
] as const;
const groups=["Foundations","Components","Patterns"] as const;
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
  const selectedId=legacyHash==="foundations"?"colours":legacyHash;
  const chapter=chapters.find(item=>item.id===selectedId);
  const [selection,setSelection]=useState<typeof choices[number]>("All");
  const [sampleAction,setSampleAction]=useState("Ready");
  const [toggleSelected,setToggleSelected]=useState(false);
  if(!chapter)return <ArchiveTemplate links={[portfolioHomeLink]} title="Design library" intro="A practical guide to the reusable visual language and components behind this portfolio." className="ds-library-overview">
    {section&&<Notice tone="neutral">That library section was not found. Choose a topic below.</Notice>}
    {groups.map(group=><ContentSection key={group} id={group.toLowerCase()} title={group}><DirectoryList label={group} entries={chapters.filter(item=>item.group===group).map(item=>({href:"/design-system/"+item.id,label:item.label,description:item.description}))}/></ContentSection>)}
    <Text variant="meta">Real shared React components, shown with illustrative content. Use the section pages to explore examples and usage guidance.</Text>
  </ArchiveTemplate>;
  const content:Record<ChapterId,React.ReactNode>={
    colours:<ContentSection id="colours" title="Colour tokens">
      <Text>Use semantic roles, not raw colour values, when styling components. Status must also have a text label.</Text>
      <Panel><div className="ds-swatch-grid">{coreColours.map(token=><div key={token.name} className="ds-swatch"><span style={{background:`var(${token.name})`}} className="ds-swatch-colour" aria-hidden="true"/><Text>{token.label}</Text><Text variant="meta" className="ds-token-name">{token.name}</Text><Text variant="meta">{token.value}</Text><Text variant="meta">{token.usage}</Text></div>)}</div></Panel>
      <Disclosure label="All supporting surface and decoration tokens"><Panel><div className="ds-swatch-grid">{swatches.filter(token=>!coreColours.includes(token)).map(token=><div key={token.name} className="ds-swatch"><span style={{background:`var(${token.name})`}} className="ds-swatch-colour" aria-hidden="true"/><Text>{token.label}</Text><Text variant="meta" className="ds-token-name">{token.name}</Text><Text variant="meta">{token.value}</Text><Text variant="meta">{token.usage}</Text></div>)}</div></Panel></Disclosure>
    </ContentSection>,
    spacing:<ContentSection id="spacing" title="4px base"><Panel><div className="ds-spacing-grid">{spacings.map(token=><div key={token.name}><span className="ds-space-example" style={{width:`var(${token.name})`}} aria-hidden="true"/><Text variant="meta">{token.label}</Text><Text variant="meta" className="ds-token-name">{token.name}</Text></div>)}</div><Text>Use closely related values inside a component, larger values between groups. The scale assumes a default 16px root font size. Standalone interactive controls use a 44px target.</Text></Panel></ContentSection>,
    layout:<ContentSection id="layout" title="Responsive behaviour">
      <Panel><Heading level={3} variant="item">Layout, motion and sizing</Heading><TokenList groups={["layout","motion"]} label="Layout and motion tokens"/></Panel>
      <Panel><Heading level={3} variant="item">Breakpoints</Heading><ReferenceList label="Responsive breakpoints" entries={registry.breakpoints.map(bp=>({key:bp.name,label:bp.name,value:`${bp.maxWidth}px and below`,description:bp.usage}))}/></Panel>
    </ContentSection>,
    typography:<ContentSection id="typography" title="Type examples"><Panel>
      <Text variant="meta">Page title · --type-title</Text><Heading level={3} variant="title">Product-minded Software Engineer</Heading>
      <Text variant="meta">Section heading · --type-section</Text><Heading level={3}>Selected Work</Heading>
      <Text variant="meta">Item heading · --type-base</Text><Heading level={3} variant="item">A clearly defined problem</Heading>
      <Text variant="meta">Lead · --type-lead</Text><Text variant="lead">Introduce the problem and why it matters.</Text>
      <Text variant="meta">Body · --type-base / --line-copy</Text><Text>Readable, natural body copy using the global system font stack and a comfortable line length.</Text>
      <Text variant="meta">Supporting metadata · --type-sm</Text><Text variant="meta">2024–Present · Location</Text>
      <Text variant="meta">Small labels · --type-xs</Text><TagList values={["Product discovery", "UX design", "Engineering"]}/>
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
    </ContentSection>,
    states:<ContentSection id="states" title="States and forms">
      <Panel><Disclosure label="State coverage reference"><Text>One component per purpose. Use native interaction states and shared semantic variants, not separate components for every possible combination. Do not show feedback until it is useful.</Text>
        <ReferenceList label="Component state coverage" entries={[
          {key:"action",label:"Buttons",description:"Default, hover, focus, pressed, disabled, busy, selected (toggle only)"},
          {key:"link",label:"Links and navigation",description:"Default, hover, focus, active; current location via aria-current. Visited does not change navigation styling."},
          {key:"field",label:"Text, textarea and select",description:"Empty, filled, hover, focus, required, disabled; read-only when supported; validation error, warning, success"},
          {key:"choice",label:"Checkbox and radio",description:"Unchecked, checked, focus, pressed, disabled; radio groups use a legend. Mixed checkbox state reserved for a future aggregate-selection control."},
          {key:"notice",label:"Notices",description:"Neutral, information, success, warning, error; announce live changes only when meaningful"},
          {key:"content",label:"Cards, archives and detail",description:"Default, interactive where applicable, empty/not found; for future data-driven views: loading, error with retry, success"},
          {key:"form",label:"Form workflow",description:"Pristine, editing, invalid, submitting, success, recoverable failure; preserve input"}
        ]}/></Disclosure>
      </Panel>
      <Panel><Heading level={3} variant="item">Field examples</Heading><Text variant="meta">The same field composition supports different native controls and validation feedback.</Text>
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
      <FormStateExample/>
    </ContentSection>,
    molecules:<ContentSection id="molecules" title="Shared compositions"><Panel><Notice tone="neutral">Combine atoms to express one purpose. Use the same card for experience and work; use labelled notices for meaningful status, never colour alone.</Notice><TagList values={["Design","Engineering","Research"]}/><Actions><Link href="/experience" variant="primary">View experience</Link><Link href="/work" variant="secondary">View work</Link></Actions><FilterGroup label="Example filters" values={choices} value={selection} onChange={setSelection}/><Text role="status" variant="meta">Selected filter: {selection}</Text></Panel>
      <PortfolioCard period="Example role" title="Product discovery workshop" description="An illustrative card, using the same layout as experience and selected work." href="/experience" tags={["UX","Engineering"]}/><PortfolioCard period="Non-interactive" title="Plain information" description="No action is available."/>
      <Panel><Heading level={3} variant="item">Content feedback</Heading><Notice tone="neutral">Empty · No matching items. Adjust your filters.</Notice><Notice>Loading · Retrieving items…</Notice><Notice tone="success">Success · The requested operation completed.</Notice><Notice tone="warning">Warning · Some information needs review.</Notice><Notice tone="error">Error · The request could not complete. Try again.</Notice><Text variant="meta">These are illustrative states, not live network requests. A real data component provides actionable retry and preserves context.</Text></Panel>
    </ContentSection>,
    organisms:<ContentSection id="organisms" title="Complete interactions"><Notice tone="neutral">Organisms coordinate a complete interaction. Keep the state local to the interaction and pass business information in as data.</Notice><ResponsiveArchive label="Example archive" headers={["Period","Role","Status"]} rows={[{key:"demo",cells:["Example",<Link href="/experience">Experience entry</Link>,"Illustrative"]}]} cards={[{period:"Example",title:"Experience entry",href:"/experience",description:"Illustrative"}]}/><CardSection id="collection-example" title="Card collection" headingLevel={3} items={[{period:"Example",title:"A reusable collection",description:"The same section composition used on the homepage.",href:"/work"}]} footer={{href:"/work",label:"Browse selected work"}}/><ArticleSection id="article-example" headingLevel={3} content={{heading:"Article content",paragraphs:["The same content composition used in position write-ups and case studies."],bullets:["Text and supporting evidence stay in a consistent reading order."]}}/><StepSimulation steps={[{title:"Understand",description:"Identify the problem."},{title:"Validate",description:"Test the solution."}]}/><RelatedLink label="Example related navigation" title="Browse experience" href="/experience"/></ContentSection>,
    templates:<ContentSection id="templates" title="Reusable page layouts"><Panel><Actions><Link href="/">Home</Link><Link href="/work">Work archive</Link><Link href="/experience">Experience archive</Link><Link href="/experience/levrx-full-stack-engineer">Experience detail</Link></Actions><Text>Reuse the archive and detail templates before creating a new layout. Verify real content, empty content, narrow viewports and keyboard operation.</Text></Panel></ContentSection>
  };
  return <ArchiveTemplate links={[{href:"/design-system",label:"← Design library"}]} title={chapter.label} intro={chapter.description} className="ds-library-chapter">
    {content[chapter.id]}
    <Link href="/design-system">All library sections</Link>
  </ArchiveTemplate>;
}
