import type {PortfolioCard} from "../../types/portfolio";
import Card from "../molecules/PortfolioCard";

export type CardListLayout="list"|"grid";
export default function CardList({items,layout="list",headingLevel=3}:Readonly<{items:readonly PortfolioCard[];layout?:CardListLayout;headingLevel?:2|3|4}>) {
  return <ul className={`card-list card-list--${layout}`}>{items.map(item=><li key={`${item.period}-${item.title}`}><Card {...item} headingLevel={headingLevel}/></li>)}</ul>;
}
