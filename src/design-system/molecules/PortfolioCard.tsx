import "./PortfolioCard.css";
import Link from "../atoms/Link";
import { Heading, Text } from "../atoms/Primitives";
import { TagList } from "./Compositions";
import type { PortfolioCard } from "../../types/portfolio";

function PortfolioCardComponent({
  period,
  title,
  location,
  description,
  href,
  tags = [],
}: Readonly<PortfolioCard>) {
  const isInteractive = Boolean(href);
  const cardClassName = `portfolio-card${isInteractive ? "" : " portfolio-card--inactive"}`;
  const titleParts = title.trim().split(/\s+/);
  const trailingWord = titleParts.pop() ?? "";
  const titlePrefix = titleParts.join(" ");

  const content = (
    <>
      <Text variant="meta" className="portfolio-card__meta">{period}</Text>
      <div className="portfolio-card__body">
        <Heading level={3} variant="item" className="portfolio-card__title">
          {titlePrefix ? <span>{`${titlePrefix} `}</span> : null}
          <span className="portfolio-card__title-tail">
            <span>{trailingWord}</span>
            {isInteractive && (
              <span className="portfolio-card__arrow" aria-hidden="true">
                {href?.startsWith("/") ? "→" : "↗"}
              </span>
            )}
          </span>
        </Heading>
        {location && <Text variant="meta" className="portfolio-card__location">{location}</Text>}
        {description && <Text className="portfolio-card__description">{description}</Text>}
        <TagList values={tags} className="portfolio-card__tags" />
      </div>
    </>
  );

  if (isInteractive) {
    const isInternal = href?.startsWith("/") && !href.startsWith("//");
    return (
      <Link className={cardClassName} href={href!} kind={isInternal ? "internal" : "external"} variant="bare" showArrow={false}>
        {content}
      </Link>
    );
  }

  return <article className={cardClassName}>{content}</article>;
}

export default PortfolioCardComponent;
