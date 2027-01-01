import {useState} from "react";
import {ArchiveTemplate,ContentSection,Heading,Text,Button,Link,TagList,Actions,Notice,Panel,FilterGroup,PortfolioCard,DataTable,StepSimulation,RelatedLink} from "../index";

const choices=["All","Professional","Personal"] as const;
const swatches=[["Canvas","--bg-primary"],["Primary text","--text-primary"],["Secondary text","--text-secondary"],["Muted text","--text-muted"],["Accent","--accent"],["Accent surface","--accent-soft"]] as const;
const spacings=[1,2,3,4,5,6,8,12,16,24];
export function DesignSystemPage() {
  const [selection,setSelection]=useState<typeof choices[number]>("All");
  return <ArchiveTemplate title="Design library" intro="Preview reference for the portfolio. Components below are the same React implementations used across the site.">
    <Notice>Design review only · synthetic examples, not portfolio claims.</Notice>
    <ContentSection id="foundations" title="Foundations">
      <Panel><Heading level={3} variant="item">Colour tokens</Heading><div className="ds-swatch-grid">{swatches.map(([label,token])=><div key={token} className="ds-swatch"><span style={{background:`var(${token})`}} className="ds-swatch-colour" aria-hidden="true"/><Text>{label}</Text><Text variant="meta">{token}</Text></div>)}</div></Panel>
      <Panel><Heading level={3} variant="item">Spacing · 4px base</Heading><div className="ds-spacing-grid">{spacings.map(value=><div key={value}><span className="ds-space-example" style={{width:`var(--space-${value})`}} aria-hidden="true"/><Text variant="meta">{value*4}px</Text></div>)}</div><Text>Use closely related values inside a component, larger values between groups. Interactive controls use a 44px minimum target.</Text></Panel>
    </ContentSection>
    <ContentSection id="atoms" title="Atoms"><Panel><Heading level={3} variant="item">Typography and controls</Heading><Heading level={3} variant="title">Page title</Heading><Heading level={3}>Section heading</Heading><Text variant="lead">Introductory text</Text><Text>Body copy with a comfortable reading width.</Text><Text variant="meta">Supporting metadata</Text><Actions><Button variant="primary">Primary action</Button><Button>Secondary action</Button><Button disabled>Unavailable</Button><Button busy>Loading</Button><Link href="/" variant="secondary">Internal link</Link></Actions></Panel></ContentSection>
    <ContentSection id="molecules" title="Molecules"><Panel><TagList values={["Design","Engineering","Research"]}/><Actions><Link href="/experience" variant="primary">View experience</Link><Link href="/work" variant="secondary">View work</Link></Actions><FilterGroup label="Example filters" values={choices} value={selection} onChange={setSelection}/><Text role="status" variant="meta">Selected filter: {selection}</Text><Notice tone="neutral">Informational notice</Notice><Notice>Editorial preview notice</Notice><Notice tone="success">Success · changes saved</Notice><Notice tone="warning">Warning · review required</Notice><Notice tone="error">Error · check the input and try again</Notice></Panel>
      <PortfolioCard period="Example role" title="Product discovery workshop" description="An illustrative card, using the same layout as experience and selected work." href="/experience" tags={["UX","Engineering"]}/><PortfolioCard period="Non-interactive" title="Plain information" description="No action is available."/>
    </ContentSection>
    <ContentSection id="organisms" title="Organisms"><DataTable label="Example archive table" headers={["Period","Role","Status"]} rows={[{key:"demo",cells:["Example",<Link href="/experience">Experience entry</Link>,"Illustrative"]}]}/><StepSimulation steps={[{title:"Understand",description:"Identify the problem."},{title:"Validate",description:"Test the solution."}]}/><RelatedLink label="Example related navigation" title="Browse experience" href="/experience"/></ContentSection>
    <ContentSection id="templates" title="Templates and pages"><Panel><Actions><Link href="/">Home</Link><Link href="/work">Work archive</Link><Link href="/experience">Experience archive</Link><Link href="/experience/levrx-full-stack-engineer">Experience detail</Link></Actions><Text>All pages are content populated into reusable home, archive and detail templates.</Text></Panel></ContentSection>
  </ArchiveTemplate>;
}
