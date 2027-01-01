import type {ArticleContent} from "../../types/portfolio";
import {ResponsiveComparison} from "../molecules/ResponsiveComparison";
import {ContentSection, Figure, LinkedParagraph} from "../molecules/Compositions";

export function ArticleSection({id, content, headingLevel=2}: {
  id: string;
  content: ArticleContent;
  headingLevel?: 2 | 3;
}) {
  return (
    <ContentSection id={id} title={content.heading} headingLevel={headingLevel}>
      {content.paragraphs.map((paragraph, index) => <LinkedParagraph key={index} content={paragraph}/>)}
      {content.bullets?.length ? <ul>{content.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul> : null}
      {content.comparison && <ResponsiveComparison label={content.heading} {...content.comparison}/>}
      {content.images?.map(image => <Figure key={image.src} {...image}/>)}
    </ContentSection>
  );
}
