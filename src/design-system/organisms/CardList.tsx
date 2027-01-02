import "./CardList.css";
import type {PortfolioCard} from "../../types/portfolio";
import Card from "../molecules/PortfolioCard";

export default function CardList({items,headingLevel=3}:Readonly<{items:readonly PortfolioCard[];headingLevel?:2|3|4}>) {
  return <ul className="card-list">{items.map(item=><li key={`${item.period}-${item.title}`}><Card {...item} headingLevel={headingLevel}/></li>)}</ul>;
}
