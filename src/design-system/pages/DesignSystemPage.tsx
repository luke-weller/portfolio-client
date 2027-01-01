import {useState} from "react";
import {ArchiveTemplate,ContentSection,Heading,Text,Button,Link,TagList,Actions,Notice,Panel,FilterGroup,PortfolioCard,DataTable,StepSimulation,RelatedLink} from "../index";

const choices=["All","Professional","Personal"] as const;
const swatches=[["Canvas","--bg-primary"],["Primary text","--text-primary"],["Secondary text","--text-secondary"],["Muted text","--text-muted"],["Accent","--accent"],["Accent surface","--accent-soft"],["Success","--status-success"],["Warning","--status-warning"],["Error","--status-error"],["Border","--surface-border"]] as const;
const spacings=[1,2,3,4,5,6,8,12,16,24];
export function DesignSystemPage() {
  const [selection,setSelection]=useState<typeof choices[number]>("All");
  const [sampleAction,setSampleAction]=useState("Ready");
  return <ArchiveTemplate title="Design library" intro="Public style guide for the portfolio: foundations, typography, components, states and layouts. Every example uses the same React implementation as the rest of the site.">
    <Notice tone="neutral">Component examples use illustrative content; they are not claims about actual projects. Explore the buttons, filter and step-by-step demo to see real component behaviour.</Notice>
    <ContentSection id="foundations" title="Foundations">
      <Panel><Heading level={3} variant="item">Colour tokens</Heading><div className="ds-swatch-grid">{swatches.map(([label,token])=><div key={token} className="ds-swatch"><span style={{background:`var(${token})`}} className="ds-swatch-colour" aria-hidden="true"/><Text>{label}</Text><Text variant="meta">{token}</Text></div>)}</div></Panel>
      <Panel><Heading level={3} variant="item">Spacing · 4px base</Heading><div className="ds-spacing-grid">{spacings.map(value=><div key={value}><span className="ds-space-example" style={{width:`var(--space-${value})`}} aria-hidden="true"/><Text variant="meta">{value*4}px</Text></div>)}</div><Text>Use closely related values inside a component, larger values between groups. The scale assumes a default 16px root font size. Standalone interactive controls use a 44px target.</Text></Panel>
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
    </Panel></ContentSection>
    <ContentSection id="atoms" title="Atoms"><Panel><Heading level={3} variant="item">Actions and input states</Heading>
      <Actions><Button variant="primary" onClick={()=>setSampleAction("Primary action selected")}>Primary action</Button><Button onClick={()=>setSampleAction("Ready")}>Secondary action</Button><Button disabled>Unavailable</Button><Button busy>Loading</Button><Link href="/" variant="secondary">Internal link</Link><Link href="https://github.com/luke-weller">External link</Link></Actions>
      <Text role="status" variant="meta">Sample interaction: {sampleAction}</Text><Text>Hover or focus a control, press Tab to see its focus indicator, or select an available button to change the example state.</Text>
    </Panel></ContentSection>
    <ContentSection id="molecules" title="Molecules"><Panel><TagList values={["Design","Engineering","Research"]}/><Actions><Link href="/experience" variant="primary">View experience</Link><Link href="/work" variant="secondary">View work</Link></Actions><FilterGroup label="Example filters" values={choices} value={selection} onChange={setSelection}/><Text role="status" variant="meta">Selected filter: {selection}</Text><Notice tone="neutral">Informational notice</Notice><Notice>Editorial preview notice</Notice><Notice tone="success">Success · changes saved</Notice><Notice tone="warning">Warning · review required</Notice><Notice tone="error">Error · check the input and try again</Notice></Panel>
      <PortfolioCard period="Example role" title="Product discovery workshop" description="An illustrative card, using the same layout as experience and selected work." href="/experience" tags={["UX","Engineering"]}/><PortfolioCard period="Non-interactive" title="Plain information" description="No action is available."/>
    </ContentSection>
    <ContentSection id="organisms" title="Organisms"><DataTable label="Example archive table" headers={["Period","Role","Status"]} rows={[{key:"demo",cells:["Example",<Link href="/experience">Experience entry</Link>,"Illustrative"]}]}/><StepSimulation steps={[{title:"Understand",description:"Identify the problem."},{title:"Validate",description:"Test the solution."}]}/><RelatedLink label="Example related navigation" title="Browse experience" href="/experience"/></ContentSection>
    <ContentSection id="templates" title="Templates and pages"><Panel><Actions><Link href="/">Home</Link><Link href="/work">Work archive</Link><Link href="/experience">Experience archive</Link><Link href="/experience/levrx-full-stack-engineer">Experience detail</Link></Actions><Text>All pages are content populated into reusable home, archive and detail templates.</Text></Panel></ContentSection>
  </ArchiveTemplate>;
}
