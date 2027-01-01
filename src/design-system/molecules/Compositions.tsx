import type {ParagraphContent} from "../../types/portfolio";
import type { ReactNode } from "react";
import { Button, Heading, Text, Tag } from "../atoms/Primitives";
import Link from "../atoms/Link";
export function TagList({values,label="Skills and technologies",className=""}: {values:readonly string[];label?:string;className?:string}) {
  return values.length ? <ul className={`ds-tag-list ${className}`} aria-label={label}>{values.map(value=><li key={value}><Tag>{value}</Tag></li>)}</ul> : null;
}
export function Actions({children,className=""}: {children:ReactNode;className?:string}) {return <div className={`ds-actions ${className}`}>{children}</div>;}
export function Notice({children,tone="info"}:{children:ReactNode;tone?:"info"|"neutral"|"success"|"warning"|"error"}) {return <p className={`ds-notice ds-notice--${tone}`}>{children}</p>;}
export function Panel({children,className=""}:{children:ReactNode;className?:string}) {return <div className={`ds-panel ${className}`}>{children}</div>;}
export function Figure({src,alt,caption}:{src:string;alt:string;caption?:string}) {return <figure className="ds-figure"><img src={src} alt={alt} loading="lazy"/>{caption&&<figcaption><Text as="span" variant="meta">{caption}</Text></figcaption>}</figure>;}
export function ContentSection({title,id,children,className="",headingLevel=2,action}:{title:string;id?:string;children:ReactNode;className?:string;headingLevel?:2|3;action?:ReactNode}) {
  const heading=<Heading level={headingLevel} id={id?`${id}-heading`:undefined}>{title}</Heading>;
  return <section id={id} tabIndex={id ? -1 : undefined} className={`ds-section ${className}`} aria-labelledby={id?`${id}-heading`:undefined}>{action?<div className="ds-section-heading">{heading}{action}</div>:heading}{children}</section>;
}
export function FilterGroup<T extends string>({label,values,value,onChange}:{label:string;values:readonly T[];value:T;onChange:(value:T)=>void}) {return <div className="ds-actions" role="group" aria-label={label}>{values.map(option=><Button key={option} aria-pressed={value===option} onClick={()=>onChange(option)}>{option}</Button>)}</div>;}
export type TableRow={key:string;cells:readonly ReactNode[]};
export function DataTable({label,headers,rows,rowHeaders=false}:{label:string;headers:readonly string[];rows:readonly TableRow[];rowHeaders?:boolean}) {
  return <div className="ds-table-wrap" tabIndex={0} role="region" aria-label={label+" scroll area"}><table className="ds-table" aria-label={label}><thead><tr>{headers.map(header=><th key={header} scope="col">{header}</th>)}</tr></thead><tbody>{rows.map(row=><tr key={row.key}>{row.cells.map((cell,i)=>rowHeaders&&i===0?<th scope="row" key={i}>{cell}</th>:<td key={i}>{cell}</td>)}</tr>)}</tbody></table></div>;
}
export function RelatedLink({label,title,href}:{label:string;title:string;href:string}) {return <Link href={href} variant="bare" showArrow={false} className="ds-related-link"><span><Text as="span" variant="meta">{label}</Text><Text as="span" className="ds-related-link__title">{title}</Text></span><span aria-hidden="true">→</span></Link>;}

/** Structured prose uses the same Text and Link atoms throughout the site. */
export function LinkedParagraph({content}:{content:ParagraphContent}) {
  return <Text>{typeof content==="string"?content:content.map((run,index)=>
    typeof run==="string"?run:<Link key={index} href={run.href} variant="inline" showArrow={false}>{run.label}</Link>
  )}</Text>;
}
