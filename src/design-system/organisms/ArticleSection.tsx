import type {ReactNode} from "react";
import type {ParagraphContent} from "../../types/portfolio";
import {ResponsiveComparison} from "../molecules/ResponsiveComparison";
import {ContentSection,Figure,Panel,LinkedParagraph,type TableRow} from "../molecules/Compositions";

export type ArticleContent={
  heading:string;
  paragraphs:readonly ParagraphContent[];
  bullets?:readonly string[];
  quote?:string;
  comparison?:{headers:readonly string[];rows:readonly TableRow[]};
  images?:readonly {src:string;alt:string;caption?:string}[];
};

export function ArticleSection({id,content,headingLevel=2,children}:{id:string;content:ArticleContent;headingLevel?:2|3;children?:ReactNode}) {
  return <ContentSection id={id} title={content.heading} headingLevel={headingLevel}>
    {content.paragraphs.map((paragraph,index)=><LinkedParagraph key={index} content={paragraph}/>)}
    {content.quote&&<Panel><blockquote>{content.quote}</blockquote></Panel>}
    {content.bullets?.length?<ul>{content.bullets.map(bullet=><li key={bullet}>{bullet}</li>)}</ul>:null}
    {content.comparison&&<ResponsiveComparison label={content.heading} headers={content.comparison.headers} rows={content.comparison.rows}/>}
    {content.images?.map(image=><Figure key={image.src} {...image}/>)}
    {children}
  </ContentSection>;
}
