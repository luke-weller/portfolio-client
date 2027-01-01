import type {PortfolioCard} from "../../types/portfolio";
import Card from "../molecules/PortfolioCard";

function CardList({ items }: Readonly<{items:readonly PortfolioCard[]}>) {
  return (
    <div className="card-list">
      {items.map((item) => (
        <Card key={`${item.period}-${item.title}`} {...item} />
      ))}
    </div>
  );
}

export default CardList;
