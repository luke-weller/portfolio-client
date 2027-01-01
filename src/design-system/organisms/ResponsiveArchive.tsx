import {DataTable,ResponsivePresentation,type TableRow} from "../molecules/Compositions";
import CardList from "./CardList";
import type {PortfolioCard} from "../../types/portfolio";
export function ResponsiveArchive({label,headers,rows,cards}:{label:string;headers:readonly string[];rows:readonly TableRow[];cards:readonly PortfolioCard[]}) {
  return <ResponsivePresentation desktop={<DataTable label={label} headers={headers} rows={rows}/>} mobile={<CardList items={cards} headingLevel={2}/>}/>;
}
