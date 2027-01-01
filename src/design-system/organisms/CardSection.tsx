import type {ReactNode} from "react";
import type {PortfolioCard} from "../../types/portfolio";
import Link from "../atoms/Link";
import {ContentSection} from "../molecules/Compositions";
import CardList,{type CardListLayout} from "./CardList";

export function CardSection({id,title,items,headingLevel=2,className="",before,action,layout="list"}:{id:string;title:string;items:readonly PortfolioCard[];headingLevel?:2|3;className?:string;before?:ReactNode;action?:{href:string;label:string};layout?:CardListLayout}) {
  return <ContentSection id={id} title={title} className={className} headingLevel={headingLevel} action={action&&<Link href={action.href}>{action.label}</Link>}>
    {before}
    <CardList items={items} layout={layout} headingLevel={headingLevel===3?4:3}/>
  </ContentSection>;
}
