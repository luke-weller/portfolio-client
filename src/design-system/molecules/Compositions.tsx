import type {ReactNode} from "react";
import type {ParagraphContent} from "../../types/portfolio";
import {Button, Heading, Text} from "../atoms/Primitives";
import Link from "../atoms/Link";

/** A readable, noninteractive metadata list that keeps native list semantics. */
export function MetadataList({values, label}: {
  values: readonly string[];
  label: string;
}) {
  if (!values.length) return null;
  return (
    <ul className="ds-metadata-list" role="list" aria-label={label}>
      {values.map((value,index) => <li key={value}>
        {value}{index < values.length - 1 && <span aria-hidden="true"> · </span>}
      </li>)}
    </ul>
  );
}

export function Actions({children}: {children:ReactNode}) {
  return <div className="ds-actions">{children}</div>;
}

export function Panel({children}: {children:ReactNode}) {
  return <div className="ds-panel">{children}</div>;
}

export function Figure({src, alt, caption}: {src:string; alt:string; caption?:string}) {
  return (
    <figure className="ds-figure">
      <img src={src} alt={alt} loading="lazy"/>
      {caption && <figcaption><Text as="span" variant="meta">{caption}</Text></figcaption>}
    </figure>
  );
}

export function ContentSection({title, id, children, headingLevel=2}: {
  title: string;
  id?: string;
  children: ReactNode;
  headingLevel?: 2 | 3;
}) {
  const headingId = id ? id + "-heading" : undefined;
  return (
    <section id={id} className="ds-section" aria-labelledby={headingId}>
      <Heading level={headingLevel} id={headingId} tabIndex={id ? -1 : undefined}>{title}</Heading>
      {children}
    </section>
  );
}

export function FilterGroup<T extends string>({label, values, value, onChange}: {
  label: string;
  values: readonly T[];
  value: T;
  onChange: (value:T) => void;
}) {
  return (
    <div className="ds-actions" role="group" aria-label={label}>
      {values.map(option => (
        <Button key={option} aria-pressed={value===option} onClick={() => onChange(option)}>{option}</Button>
      ))}
    </div>
  );
}

export function RelatedLink({label, title, href}: {label:string; title:string; href:string}) {
  return (
    <Link href={href} variant="bare" showArrow={false} className="ds-related-link">
      <span>
        <Text as="span" variant="meta">{label}</Text>
        <Text as="span" className="ds-related-link__title">{title}</Text>
      </span>
      <span aria-hidden="true">→</span>
    </Link>
  );
}

/** Use the same actual Text and Link atoms for every structured paragraph. */
export function LinkedParagraph({content, variant="body", className}: {
  content: ParagraphContent;
  variant?: "body" | "meta";
  className?: string;
}) {
  return (
    <Text variant={variant} className={className}>
      {typeof content==="string" ? content : content.map((run,index) =>
        typeof run==="string" ? run : <Link key={index} href={run.href} variant="inline" showArrow={false}>{run.label}</Link>
      )}
    </Text>
  );
}
