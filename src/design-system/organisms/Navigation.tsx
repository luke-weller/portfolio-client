import type { ReactNode } from "react";
import Link from "../atoms/Link";
import { RelatedLink } from "../molecules/Compositions";
export function Breadcrumbs({links}:{links:readonly {href:string;label:string}[]}) {
  return <nav className="ds-nav" aria-label="Page navigation">{links.map(link=><Link href={link.href} showArrow={false} key={link.href}>{link.label}</Link>)}</nav>;
}
export function RelatedNavigation({children}:{children:ReactNode}) {return <nav className="ds-related-nav" aria-label="Related experience">{children}</nav>;}
export {RelatedLink};
