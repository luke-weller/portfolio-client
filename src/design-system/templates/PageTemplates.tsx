import type {ReactNode} from "react";
import {Heading,Text} from "../atoms/Primitives";
import {Breadcrumbs} from "../organisms/Navigation";
import {DataTable,TableRow} from "../molecules/Compositions";
import CardList from "../organisms/CardList";
import type {PortfolioCard} from "../../types/portfolio";
export function ArchiveTemplate({title,intro,children}: {title:string;intro?:string;children:ReactNode}) {
  return <main className="ds-archive"><Breadcrumbs links={[{href:"/",label:"← Luke Weller"}]}/><header><Heading level={1} variant="title">{title}</Heading>{intro&&<Text>{intro}</Text>}</header>{children}</main>;
}
export function ResponsiveArchive({label,headers,rows,cards}:{label:string;headers:readonly string[];rows:readonly TableRow[];cards:readonly PortfolioCard[]}) {
  return <><div className="ds-responsive-table"><DataTable label={label} headers={headers} rows={rows}/></div><div className="ds-mobile-cards"><CardList items={cards}/></div></>;
}
export function DetailTemplate({links,title,meta,intro,headerExtra,children}:{links:readonly {href:string;label:string}[];title:string;meta?:string;intro?:string;headerExtra?:ReactNode;children:ReactNode}) {
  return <main className="ds-archive"><Breadcrumbs links={links}/><article className="ds-detail"><header>{meta&&<Text variant="meta">{meta}</Text>}<Heading level={1} variant="title">{title}</Heading>{intro&&<Text variant="lead">{intro}</Text>}{headerExtra}</header>{children}</article></main>;
}
