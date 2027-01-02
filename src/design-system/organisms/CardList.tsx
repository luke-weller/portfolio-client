import "./CardList.css";
import type {PortfolioCard} from "../../types/portfolio";
import Card from "../molecules/PortfolioCard";

export default function CardList({items,headingLevel=3,label}:Readonly<{items:readonly PortfolioCard[];headingLevel?:2|3|4;label?:string}>) {
  return <ul className="card-list" aria-label={label}>{items.map(item=><li key={`${item.href??item.period??""}-${item.title}`}><Card {...item} headingLevel={headingLevel}/></li>)}</ul>;
}
