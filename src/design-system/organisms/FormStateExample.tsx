import {useEffect,useId,useState,type FormEvent} from "react";
import {Button,Heading,Text} from "../atoms/Primitives";
import {Field,Choice} from "../molecules/FormFields";
import {Actions,Notice,Panel} from "../molecules/Compositions";

export function FormStateExample({headingLevel=3}:{headingLevel?:3|4}={}) {
  const id=useId();
  const [title,setTitle]=useState("");
  const [type,setType]=useState("personal");
  const [notes,setNotes]=useState("");
  const [simulateFailure,setSimulateFailure]=useState(false);
  const [state,setState]=useState<"idle"|"invalid"|"loading"|"success"|"error">("idle");
  const [attempt,setAttempt]=useState(0);
  const busy=state==="loading";
  const invalid=state==="invalid"&&!title.trim();
  useEffect(()=>{
    if(attempt && invalid) document.getElementById(id+"-title")?.focus();
  },[attempt,invalid,id]);
  useEffect(()=>{
    if(state!=="loading")return;
    const timer=window.setTimeout(()=>setState(simulateFailure?"error":"success"),650);
    return ()=>window.clearTimeout(timer);
  },[state,simulateFailure]);
  function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if(busy)return;
    setAttempt(n=>n+1);
    setState(title.trim()?"loading":"invalid");
  }
  function reset() {
    setTitle(""); setType("personal"); setNotes(""); setSimulateFailure(false); setState("idle"); setAttempt(0);
  }
  return <Panel><Heading level={headingLevel} variant="item">Try the form</Heading>
    <Text variant="meta">Local demonstration only. Nothing is saved or sent.</Text>
    <form className="ds-form" noValidate onSubmit={submit} aria-label="Example project form">
      <Field id={id+"-title"} label="Project title" required value={title} disabled={busy} onChange={value=>{setTitle(value);if(state==="success"||state==="error"||(state==="invalid"&&value.trim()))setState("idle");}} hint="Use a short descriptive title." feedback={invalid?{tone:"error",message:"Enter a project title."}:undefined}/>
      <fieldset className="ds-choice-group" disabled={busy}><legend>Project type</legend>
        <Choice type="radio" name={id+"-type"} checked={type==="personal"} onChange={()=>setType("personal")}>Personal</Choice>
        <Choice type="radio" name={id+"-type"} checked={type==="professional"} onChange={()=>setType("professional")}>Professional</Choice>
      </fieldset>
      <Field label="Notes" kind="textarea" value={notes} onChange={setNotes} disabled={busy} hint="Optional. Add context if useful."/>
      <Choice type="checkbox" checked={simulateFailure} disabled={busy} onChange={event=>setSimulateFailure(event.target.checked)}>Simulate a save error</Choice>
      <Actions><Button variant="primary" type="submit" busy={busy} busyLabel="Saving…">Save example</Button><Button onClick={reset} disabled={busy}>Reset example</Button></Actions>
      <div aria-live="polite" aria-atomic="true">
        {state==="invalid"&&<Notice tone="error">Enter a project title to continue.</Notice>}
        {busy&&<Notice>Saving the example…</Notice>}
        {state==="success"&&<Notice tone="success">Example saved locally. Nothing was sent.</Notice>}
        {state==="error"&&<Notice tone="error">The simulated save failed. Your input is preserved. Uncheck the simulation and try again.</Notice>}
      </div>
    </form>
  </Panel>;
}
