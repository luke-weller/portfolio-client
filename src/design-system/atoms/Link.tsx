import type { AnchorHTMLAttributes } from "react";
import "./Primitives.css";
import "./Link.css";
type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  showArrow?: boolean;
  variant?: "text" | "inline" | "bare" | "secondary";
};
const isExternalLink=(href:string)=>/^(https?:)?\/\//.test(href);

export function LinkArrow({href,className=""}:{href:string;className?:string}) {
  return <span className={`ds-link-arrow ${className}`.trim()} aria-hidden="true">{isExternalLink(href)?"↗":"→"}</span>;
}

export default function Link({href,className="",showArrow=true,variant="text",children,...props}: Readonly<LinkProps>) {
  const external=isExternalLink(href);
  const styled=variant==="text" ? "app-link" : variant==="secondary" ? `ds-button ds-button--${variant}` : variant==="inline" ? "ds-inline-link" : "";
  return <a {...props} href={href} className={`${styled} ${className}`.trim()} target={external?"_blank":undefined} rel={external?"noreferrer":undefined}>
    {variant==="text" ? <span>{children}</span> : children}
    {showArrow && <LinkArrow href={href}/>}
  </a>;
}
