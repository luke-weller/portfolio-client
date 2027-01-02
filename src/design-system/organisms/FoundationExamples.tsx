import {useState} from "react";
import registry from "../foundations/token-registry.json";
import {Button,Heading,Text} from "../atoms/Primitives";
import Link from "../atoms/Link";
import {Actions,ContentSection,FilterGroup,Panel} from "../molecules/Compositions";
import {ProportionBars} from "../molecules/ProportionBars";
import {ResponsiveComparison} from "../molecules/ResponsiveComparison";
import "./FoundationExamples.css";

const values=Object.fromEntries(registry.tokens.map(token=>[token.name,token.value]));
const number=(name:string)=>{
  const value=values[name];
  if(!value)throw Error("Missing foundation token: "+name);
  return Number.parseFloat(value);
};
const recordRule=registry.containers.find(rule=>rule.name==="records")!;
const comparisonRule=registry.containers.find(rule=>rule.name==="comparison")!;
const widths=[
  {label:"Site and home",value:number("--max-width"),unit:"px"},
  {label:"Collections",value:number("--archive-width"),unit:"px"},
  {label:"Detail and library",value:number("--content-width"),unit:"px"}
];
const comparisonModes=["Compact","Available width"] as const;
const readingModes=["Standard","200% text","Text spacing"] as const;

export function PageLayoutExample() {
  return <Panel>
    <Heading level={3} variant="item">Widths in proportion</Heading>
    <ProportionBars items={widths} caption="Relative maximum widths, not actual screen dimensions. All three shrink to the available space."/>
    <Heading level={3} variant="item">Gutters and section rhythm</Heading>
    <figure className="ds-foundation-figure">
      <div className="ds-rhythm-frame" aria-hidden="true">
        <div className="ds-rhythm-group"><Text variant="meta">First content group</Text></div>
        <div className="ds-rhythm-group"><Text variant="meta">Next content group</Text></div>
      </div>
      <figcaption><Text variant="meta">Dashed edge to content: fluid page gutter. Gap between groups: shared section spacing; the 2px section boundary is stronger than a 1px record separator. On narrow portfolio pages, dividers extend to the viewport edges.</Text></figcaption>
    </figure>
  </Panel>;
}

export function ResponsiveExamples() {
  const [mode,setMode]=useState<typeof comparisonModes[number]>("Available width");
  return <Panel>
    <Heading level={3} variant="item">One record, two compositions</Heading>
    <div className="ds-demo-grid">
      {(["stacked","columns"] as const).map(layout=><figure key={layout} className="ds-foundation-figure">
        <div className={`ds-record-diagram ds-record-diagram--${layout}`} aria-hidden="true">
          <Text as="span" variant="meta" className="ds-diagram-title">Title</Text>
          <Text as="span" variant="meta" className="ds-diagram-meta">Metadata</Text>
          <Text as="span" variant="meta" className="ds-diagram-description">Description</Text>
        </div>
        <figcaption><Text variant="meta">{layout==="stacked"?`Stacked below ${recordRule.minRem}rem: title and metadata above the description.`:`Two columns at ${recordRule.minRem}rem: title and metadata beside the description.`}</Text></figcaption>
      </figure>)}
    </div>
    <Heading level={3} variant="item">Try a real responsive comparison</Heading>
    <FilterGroup label="Comparison preview width" values={comparisonModes} value={mode} onChange={setMode}/>
    <div className="ds-live-comparison" style={{maxWidth:mode==="Compact"?"320px":"100%"}}>
      <ResponsiveComparison label="Sample responsive comparison" headers={["Condition","Result"]} rows={[["Narrow content","Stack related values"],["Enough space","Show a semantic table"]]}/>
    </div>
    <Text variant="meta">The actual comparison switches at {comparisonRule.minRem}rem of available content width. On a narrow screen both settings remain stacked; widen the browser to see the table.</Text>
  </Panel>;
}

export function MotionExamples() {
  const [pressed,setPressed]=useState(false);
  return <Panel>
    <Heading level={3} variant="item">Target and focus</Heading>
    <figure className="ds-target-figure">
      <div className="ds-target-diagram" aria-hidden="true">{number("--target-size")}</div>
      <figcaption><Text variant="meta">{values["--target-size"]} square, {values["--focus-ring-width"]} focus outline and {values["--focus-ring-offset"]} offset. Static sizing diagram.</Text></figcaption>
    </figure>
    <Heading level={3} variant="item">Motion timings</Heading>
    <ProportionBars items={[
      {label:"State feedback",value:number("--motion-fast"),unit:"ms"},
      {label:"Destination cue",value:number("--motion-destination"),unit:"ms"}
    ]} caption="Normal motion durations shown proportionally; reduced motion makes the actual feedback immediate."/>
    <Actions>
      <Button aria-pressed={pressed} onClick={()=>setPressed(current=>!current)}>Toggle example</Button>
      <Link href="#destination-example">Try destination cue</Link>
    </Actions>
    <Text role="status" variant="meta">Example state: {pressed?"Selected":"Not selected"}. Use Tab to see the persistent keyboard outline.</Text>
    <ContentSection id="destination-example" headingLevel={3} title="Destination example">
      <Text variant="meta">The link moves focus here. The heading cue fades without changing the keyboard focus on interactive controls.</Text>
    </ContentSection>
  </Panel>;
}

export function ReadingExample() {
  const [mode,setMode]=useState<typeof readingModes[number]>("Standard");
  return <Panel>
    <Heading level={3} variant="item">Try text reflow</Heading>
    <FilterGroup label="Reading preview" values={readingModes} value={mode} onChange={setMode}/>
    <div className={`ds-reading-preview${mode==="200% text"?" ds-reading-preview--large":mode==="Text spacing"?" ds-reading-preview--spacing":""}`}>
      <Text>Good content stays readable as text grows.</Text>
      <Text>Keep every word and let lines wrap naturally.</Text>
    </div>
    <Text variant="meta">Illustrative text enlargement and spacing. Real browser reflow, text enlargement and user-spacing overrides are checked separately.</Text>
  </Panel>;
}
