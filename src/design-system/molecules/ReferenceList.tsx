import "./ReferenceList.css";
import type {ReactNode} from "react";
import {Text} from "../atoms/Primitives";

type ReferenceEntry={key:string;label:ReactNode;value?:ReactNode;description:ReactNode};
export function ReferenceList({entries,label}:{entries:readonly ReferenceEntry[];label:string}) {
  return <dl className="ds-reference-list" aria-label={label}>{entries.map(entry=><div key={entry.key} className="ds-reference-row">
    <dt>{entry.label}</dt><dd>{entry.value&&<Text variant="meta" className="ds-reference-value">{entry.value}</Text>}{typeof entry.description==="string"?<Text>{entry.description}</Text>:entry.description}</dd>
  </div>)}</dl>;
}

export function Disclosure({label,children}:{label:string;children:ReactNode}) {
  return <details className="ds-disclosure"><summary>{label}</summary><div className="ds-disclosure-content">{children}</div></details>;
}

export function ColourSwatches({tokens,label}:{tokens:readonly {name:string;label:string;value:string;usage:string}[];label:string}) {
  return <ReferenceList label={label} entries={tokens.map(token=>({
    key:token.name,
    label:<span className="ds-swatch-label"><span style={{background:`var(${token.name})`}} className="ds-swatch-colour" aria-hidden="true"/><span>{token.label}</span></span>,
    value:<span><span className="ds-token-name">{token.name}</span> · {token.value}</span>,
    description:token.usage
  }))}/>;
}
