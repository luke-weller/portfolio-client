import type {ReactNode} from "react";
import Link from "../atoms/Link";
import {Text} from "../atoms/Primitives";

export type ReferenceEntry={key:string;label:ReactNode;value?:ReactNode;description:ReactNode};
export function ReferenceList({entries,label}:{entries:readonly ReferenceEntry[];label:string}) {
  return <dl className="ds-reference-list" aria-label={label}>{entries.map(entry=><div key={entry.key} className="ds-reference-row">
    <dt>{entry.label}</dt><dd>{entry.value&&<Text variant="meta" className="ds-reference-value">{entry.value}</Text>}<Text>{entry.description}</Text></dd>
  </div>)}</dl>;
}

export type DirectoryEntry={href:string;label:string;description:string};
export function DirectoryList({entries,label}:{entries:readonly DirectoryEntry[];label:string}) {
  return <ul className="ds-directory-list" aria-label={label}>{entries.map(entry=><li key={entry.href}>
    <Link href={entry.href} variant="bare" showArrow={false} className="ds-directory-link">
      <span><Text as="span" className="ds-directory-label">{entry.label}</Text><Text as="span" variant="meta">{entry.description}</Text></span>
      <span className="ds-directory-arrow" aria-hidden="true">→</span>
    </Link>
  </li>)}</ul>;
}

export function Disclosure({label,children}:{label:string;children:ReactNode}) {
  return <details className="ds-disclosure"><summary>{label}</summary><div className="ds-disclosure-content">{children}</div></details>;
}

export function ColourSwatches({tokens}:{tokens:readonly {name:string;label:string;value:string;usage:string}[]}) {
  return <div className="ds-swatch-grid">{tokens.map(token=><div key={token.name} className="ds-swatch"><span style={{background:`var(${token.name})`}} className="ds-swatch-colour" aria-hidden="true"/><Text>{token.label}</Text><Text variant="meta" className="ds-token-name">{token.name}</Text><Text variant="meta">{token.value}</Text><Text variant="meta">{token.usage}</Text></div>)}</div>;
}
