import type {ReactNode} from "react";
import type {PortfolioCard} from "../../types/portfolio";
import {ContentSection} from "../molecules/Compositions";
import SectionFooterLink from "../molecules/SectionFooterLink";
import CardList from "./CardList";

export function CardSection({id,title,items,headingLevel=2,className="",before,footer}:{id:string;title:string;items:readonly PortfolioCard[];headingLevel?:2|3;className?:string;before?:ReactNode;footer?:{href:string;label:string}}) {
  return <ContentSection id={id} title={title} className={className} headingLevel={headingLevel}>
    {before}
    <CardList items={items}/>
    {footer&&<SectionFooterLink {...footer} external={false}/>}
  </ContentSection>;
}
