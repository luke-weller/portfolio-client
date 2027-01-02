import "./PortfolioFooter.css";
import type {ReactNode} from "react";
import type {ParagraphContent,SocialLink} from "../../types/portfolio";
import Link from "../atoms/Link";
import {LinkedParagraph} from "../molecules/Compositions";

export function PortfolioFooter({socialLinks,utilityLinks,credits}:{socialLinks:readonly SocialLink[];utilityLinks:ReactNode;credits?:ParagraphContent|undefined}) {
  return <footer className="portfolio-footer">
    <div className="portfolio-footer__utilities">
      <ul className="portfolio-footer__socials" aria-label="Social links">{socialLinks.map(({name,href,icon})=><li key={name}><Link variant="bare" showArrow={false} href={href} aria-label={name} className="portfolio-footer__social">{icon}</Link></li>)}</ul>
      {utilityLinks}
    </div>
    {credits&&<LinkedParagraph content={credits} variant="meta" className="portfolio-footer__credits"/>}
  </footer>;
}
