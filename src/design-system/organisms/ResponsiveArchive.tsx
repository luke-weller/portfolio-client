import {DataTable,type TableRow} from "../molecules/Compositions";
import CardList from "./CardList";
import type {PortfolioCard} from "../../types/portfolio";
export function ResponsiveArchive({label,headers,rows,cards}:{label:string;headers:readonly string[];rows:readonly TableRow[];cards:readonly PortfolioCard[]}) {
  return <><div className="ds-responsive-table"><DataTable label={label} headers={headers} rows={rows}/></div><div className="ds-mobile-cards"><CardList items={cards} headingLevel={2}/></div></>;
}
