import "./ReferenceList.css";
import type {ReactNode} from "react";
import Link, {LinkArrow} from "../atoms/Link";
import {Text} from "../atoms/Primitives";

type ReferenceEntry={key:string;label:ReactNode;value?:ReactNode;description:ReactNode};
export function ReferenceList({entries,label}:{entries:readonly ReferenceEntry[];label:string}) {
  return <dl className="ds-reference-list" aria-label={label}>{entries.map(entry=><div key={entry.key} className="ds-reference-row">
    <dt>{entry.label}</dt><dd>{entry.value&&<Text variant="meta" className="ds-reference-value">{entry.value}</Text>}{typeof entry.description==="string"?<Text>{entry.description}</Text>:entry.description}</dd>
  </div>)}</dl>;
}

type DirectoryEntry={href:string;label:string;description:string};
export function DirectoryList({entries,label}:{entries:readonly DirectoryEntry[];label:string}) {
  return <ul className="ds-directory-list" aria-label={label}>{entries.map(entry=><li key={entry.href}>
    <Link href={entry.href} variant="bare" showArrow={false} className="ds-directory-link">
      <span><Text as="span" className="ds-directory-label">{entry.label}</Text><Text as="span" variant="meta">{entry.description}</Text></span>
      <LinkArrow href={entry.href} className="ds-directory-arrow"/>
    </Link>
  </li>)}</ul>;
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
