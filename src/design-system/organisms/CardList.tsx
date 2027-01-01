import Card from "../molecules/PortfolioCard";

function CardList({ items }: Readonly<{items:readonly import("../../types/portfolio").PortfolioCard[]}>) {
  return (
    <div className="card-list">
      {items.map((item) => (
        <Card key={`${item.period}-${item.title}`} {...item} />
      ))}
    </div>
  );
}

export default CardList;
