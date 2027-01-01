import type {ReactNode} from "react";
import type {SocialLink} from "../../types/portfolio";
import Link from "../atoms/Link";
import {Text} from "../atoms/Primitives";

export function PortfolioFooter({socialLinks,utilityLinks,children}:{socialLinks:readonly SocialLink[];utilityLinks:ReactNode;children?:ReactNode}) {
  return <footer className="portfolio-footer">
    <div className="portfolio-footer__utilities">
      <ul className="portfolio-footer__socials" aria-label="Social links">{socialLinks.map(({name,href,icon})=><li key={name}><Link variant="bare" showArrow={false} href={href} aria-label={name} className="portfolio-footer__social">{icon}</Link></li>)}</ul>
      {utilityLinks}
    </div>
    {children&&<Text variant="meta" className="portfolio-footer__credits">{children}</Text>}
  </footer>;
}
