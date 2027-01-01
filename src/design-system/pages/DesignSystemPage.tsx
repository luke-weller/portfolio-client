import {useState} from "react";
import registry from "../foundations/token-registry.json";
import {ArchiveTemplate,ContentSection,Heading,Text,Button,Link,TagList,Actions,Notice,Panel,FilterGroup,PortfolioCard,DataTable,StepSimulation,RelatedLink,SectionIndex} from "../index";

const choices=["All","Professional","Personal"] as const;
const swatches=registry.tokens.filter(token=>token.group==="colour");
const spacings=registry.tokens.filter(token=>token.group==="spacing");
const sections=[{href:"#foundations",label:"Foundations"},{href:"#typography",label:"Typography"},{href:"#atoms",label:"Atoms"},{href:"#molecules",label:"Molecules"},{href:"#organisms",label:"Organisms"},{href:"#templates",label:"Templates"}];
export function DesignSystemPage() {
  const [selection,setSelection]=useState<typeof choices[number]>("All");
  const [sampleAction,setSampleAction]=useState("Ready");
  return <ArchiveTemplate title="Design library" intro="Public style guide for the portfolio: foundations, typography, components, states and layouts. Every example uses the same React implementation as the rest of the site.">
    <SectionIndex links={sections}/>
    <Notice tone="neutral">Component examples use illustrative content; they are not claims about actual projects. Explore the buttons, filter and step-by-step demo to see real component behaviour.</Notice>
    <ContentSection id="foundations" title="Foundations">
      <Panel><Heading level={3} variant="item">Colour tokens</Heading><div className="ds-swatch-grid">{swatches.map(token=><div key={token.name} className="ds-swatch"><span style={{background:`var(${token.name})`}} className="ds-swatch-colour" aria-hidden="true"/><Text>{token.label}</Text><Text variant="meta" className="ds-token-name">{token.name}</Text><Text variant="meta">{token.value}</Text><Text variant="meta">{token.usage}</Text></div>)}</div></Panel>
      <Panel><Heading level={3} variant="item">Spacing · 4px base</Heading><div className="ds-spacing-grid">{spacings.map(token=><div key={token.name}><span className="ds-space-example" style={{width:`var(${token.name})`}} aria-hidden="true"/><Text variant="meta">{token.label}</Text><Text variant="meta" className="ds-token-name">{token.name}</Text></div>)}</div><Text>Use closely related values inside a component, larger values between groups. The scale assumes a default 16px root font size. Standalone interactive controls use a 44px target.</Text></Panel>
      <Panel><Heading level={3} variant="item">Layout, motion and sizing</Heading><DataTable label="Layout and motion tokens" headers={["Token","Value","Usage"]} rows={registry.tokens.filter(token=>token.group==="layout"||token.group==="motion").map(token=>({key:token.name,cells:[<Text className="ds-token-name">{token.name}</Text>,token.value,token.usage]}))}/></Panel>
      <Panel><Heading level={3} variant="item">Responsive breakpoints</Heading><DataTable label="Responsive breakpoints" headers={["Name","Width","Behaviour"]} rows={registry.breakpoints.map(bp=>({key:bp.name,cells:[bp.name,`${bp.maxWidth}px and below`,bp.usage]}))}/></Panel>
    </ContentSection>
    <ContentSection id="typography" title="Typography"><Panel>
      <Text variant="meta">Page title · --type-title</Text><Heading level={3} variant="title">Product-minded Software Engineer</Heading>
      <Text variant="meta">Section heading · --type-section</Text><Heading level={3}>Selected Work</Heading>
      <Text variant="meta">Item heading · --type-base</Text><Heading level={3} variant="item">A clearly defined problem</Heading>
      <Text variant="meta">Lead · --type-lead</Text><Text variant="lead">Introduce the problem and why it matters.</Text>
      <Text variant="meta">Body · --type-base / --line-copy</Text><Text>Readable, natural body copy using the global system font stack and a comfortable line length.</Text>
      <Text variant="meta">Supporting metadata · --type-sm</Text><Text variant="meta">2024–Present · Location</Text>
      <Text variant="meta">Small labels · --type-xs</Text><TagList values={["Product discovery", "UX design", "Engineering"]}/>
      <Text variant="meta">Inline link</Text><Text>See the <Link href="/experience" variant="inline" showArrow={false}>experience archive</Link> for an example.</Text>
      <Text variant="meta">Font and type token registry</Text><DataTable label="Typography tokens" headers={["Token","Value","Usage"]} rows={registry.tokens.filter(token=>token.group==="typography").map(token=>({key:token.name,cells:[<Text className="ds-token-name">{token.name}</Text>,token.value,token.usage]}))}/>
    </Panel></ContentSection>
    <ContentSection id="atoms" title="Atoms"><Panel><Heading level={3} variant="item">Actions and input states</Heading><Notice tone="neutral">Use a Button for an operation, a Link for navigation. One primary action per group is a useful default; reserve disabled and busy states for genuinely unavailable actions.</Notice>
      <Actions><Button variant="primary" onClick={()=>setSampleAction("Primary action selected")}>Primary action</Button><Button onClick={()=>setSampleAction("Ready")}>Secondary action</Button><Button disabled>Unavailable</Button><Button busy>Loading</Button><Link href="/" variant="secondary">Internal link</Link><Link href="https://github.com/luke-weller">External link</Link></Actions>
      <Text role="status" variant="meta">Sample interaction: {sampleAction}</Text><Text>Hover or focus a control, press Tab to see its focus indicator, or select an available button to change the example state.</Text>
    </Panel></ContentSection>
    <ContentSection id="molecules" title="Molecules"><Panel><Notice tone="neutral">Combine atoms to express one purpose. Use the same card for experience and work; use labelled notices for meaningful status, never colour alone.</Notice><TagList values={["Design","Engineering","Research"]}/><Actions><Link href="/experience" variant="primary">View experience</Link><Link href="/work" variant="secondary">View work</Link></Actions><FilterGroup label="Example filters" values={choices} value={selection} onChange={setSelection}/><Text role="status" variant="meta">Selected filter: {selection}</Text><Notice tone="neutral">Informational notice</Notice><Notice>Editorial preview notice</Notice><Notice tone="success">Success · changes saved</Notice><Notice tone="warning">Warning · review required</Notice><Notice tone="error">Error · check the input and try again</Notice></Panel>
      <PortfolioCard period="Example role" title="Product discovery workshop" description="An illustrative card, using the same layout as experience and selected work." href="/experience" tags={["UX","Engineering"]}/><PortfolioCard period="Non-interactive" title="Plain information" description="No action is available."/>
    </ContentSection>
    <ContentSection id="organisms" title="Organisms"><Notice tone="neutral">Organisms coordinate a complete interaction. Keep the state local to the interaction and pass business information in as data.</Notice><DataTable label="Example archive table" headers={["Period","Role","Status"]} rows={[{key:"demo",cells:["Example",<Link href="/experience">Experience entry</Link>,"Illustrative"]}]}/><StepSimulation steps={[{title:"Understand",description:"Identify the problem."},{title:"Validate",description:"Test the solution."}]}/><RelatedLink label="Example related navigation" title="Browse experience" href="/experience"/></ContentSection>
    <ContentSection id="templates" title="Templates and pages"><Panel><Actions><Link href="/">Home</Link><Link href="/work">Work archive</Link><Link href="/experience">Experience archive</Link><Link href="/experience/levrx-full-stack-engineer">Experience detail</Link></Actions><Text>Reuse the archive and detail templates before creating a new layout. Verify real content, empty content, narrow viewports and keyboard operation.</Text></Panel></ContentSection>
  </ArchiveTemplate>;
}
