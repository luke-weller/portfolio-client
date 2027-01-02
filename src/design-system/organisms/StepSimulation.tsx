import {useState} from "react";
import {Button,Heading,Text} from "../atoms/Primitives";
import {Actions,Panel} from "../molecules/Compositions";
export function StepSimulation({steps,headingLevel=2}: Readonly<{steps:readonly {title:string;description:string}[];headingLevel?:2|3}>) {
  const [index,setIndex]=useState(0);
  const step=steps[index];
  if(!step)return null;
  return <section aria-label="Interactive simulation"><Panel><Heading level={headingLevel}>Try the workflow</Heading><Text variant="meta">Simulation · synthetic data · no live system changes</Text><div aria-live="polite"><Text variant="meta">Step {index+1} of {steps.length}</Text><Heading level={headingLevel===3?4:3} variant="item">{step.title}</Heading><Text>{step.description}</Text></div><Actions><Button disabled={index===0} onClick={()=>setIndex(i=>i-1)}>Back</Button><Button variant="primary" disabled={index===steps.length-1} onClick={()=>setIndex(i=>i+1)}>Next</Button><Button onClick={()=>setIndex(0)}>Reset</Button></Actions></Panel></section>;
}
