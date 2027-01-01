import type { AnchorHTMLAttributes } from "react";
import "./Link.css";
type LinkKind = "auto" | "internal" | "external";
type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  kind?: LinkKind;
  showArrow?: boolean;
  variant?: "text" | "inline" | "bare" | "primary" | "secondary";
};
export default function Link({href,kind="auto",className="",showArrow=true,variant="text",children,...props}: Readonly<LinkProps>) {
  const external=kind==="external" || (kind==="auto" && /^(https?:)?\/\//.test(href));
  const styled=variant==="text" ? `app-link app-link--${external?"external":"internal"}` : variant==="primary" || variant==="secondary" ? `ds-button ds-button--${variant}` : variant==="inline" ? "ds-inline-link" : "";
  return <a {...props} href={href} className={`${styled} ${className}`.trim()} target={external?"_blank":undefined} rel={external?"noreferrer":undefined}>
    {variant==="text" ? <span>{children}</span> : children}
    {showArrow && <span className="app-link__arrow" aria-hidden="true">{external?"↗":"→"}</span>}
  </a>;
}
