import type { ButtonHTMLAttributes, ReactNode, HTMLAttributes } from "react";
export type HeadingLevel = 1 | 2 | 3 | 4;
export function Heading({level=2,variant="section",className="",children,...props}: HTMLAttributes<HTMLHeadingElement> & {level?:HeadingLevel; variant?:"title"|"section"|"item"}) {
  const Tag = `h${level}` as const;
  return <Tag {...props} className={`ds-heading ds-heading--${variant} ${className}`}>{children}</Tag>;
}
export function Text({as="p",variant="body",className="",children,...props}: HTMLAttributes<HTMLElement> & {as?:"p"|"span"|"div";variant?:"body"|"meta"|"lead"}) {
  const Tag=as;
  return <Tag {...props} className={`ds-text ds-text--${variant} ${className}`}>{children}</Tag>;
}
export function Button({variant="secondary",className="",type="button",children,busy=false,busyLabel="Loading…",disabled,...props}: ButtonHTMLAttributes<HTMLButtonElement> & {variant?:"primary"|"secondary";busy?:boolean;busyLabel?:string}) {
  return <button {...props} type={type} disabled={disabled||busy} aria-busy={busy||undefined} className={`ds-button ds-button--${variant} ${className}`}>{busy?busyLabel:children}</button>;
}
export function Tag({children}: {children:ReactNode}) {
  return <span className="ds-tag">{children}</span>;
}
