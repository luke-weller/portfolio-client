import {useId} from "react";
import "./PortfolioCard.css";
import Link from "../atoms/Link";
import {Heading,Text} from "../atoms/Primitives";
import {TagList} from "./Compositions";
import type {PortfolioCard} from "../../types/portfolio";

function PortfolioCardComponent({period,title,location,description,href,tags=[],headingLevel=3}:Readonly<PortfolioCard & {headingLevel?:2|3|4}>) {
  const id=useId();
  const interactive=Boolean(href);
  const className=`portfolio-card${interactive?" portfolio-card--interactive":" portfolio-card--inactive"}`;
  return <article className={className} aria-labelledby={id+"-title"}>
    <div className="portfolio-card__heading">
      <Heading id={id+"-title"} level={headingLevel} variant="item" className="portfolio-card__title">
        {href?<Link href={href} kind={href.startsWith("/")&&!href.startsWith("//")?"internal":"external"} variant="bare" showArrow={false} className="portfolio-card__link">{title}</Link>:title}
      </Heading>
      {interactive&&<span aria-hidden="true" className="portfolio-card__arrow">{href?.startsWith("/")?"→":"↗"}</span>}
    </div>
    <div className="portfolio-card__meta">
      <Text variant="meta" className="portfolio-card__period">{period}</Text>
      {location&&<Text variant="meta">{location}</Text>}
    </div>
    {description&&<Text className="portfolio-card__description">{description}</Text>}
    <TagList values={tags} className="portfolio-card__tags"/>
  </article>;
}
export default PortfolioCardComponent;
