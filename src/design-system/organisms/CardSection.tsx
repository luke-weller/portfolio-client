import type {PortfolioCard} from "../../types/portfolio";
import Link from "../atoms/Link";
import {ContentSection} from "../molecules/Compositions";
import CardList from "./CardList";

export function CardSection({id,title,items,headingLevel=2,action}:{id:string;title:string;items:readonly PortfolioCard[];headingLevel?:2|3;action?:{href:string;label:string}}) {
  return <ContentSection id={id} title={title} headingLevel={headingLevel}>
    <CardList items={items} headingLevel={headingLevel===3?4:3}/>
    {action&&<Link href={action.href} className="ds-section-end-link">{action.label}</Link>}
  </ContentSection>;
}
