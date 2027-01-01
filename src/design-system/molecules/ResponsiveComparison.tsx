import {DataTable,type TableRow} from "./Compositions";
import {ReferenceList} from "./ReferenceList";
import {Text} from "../atoms/Primitives";

/** Paired evidence stays a table on larger screens and stacks by relationship on phones. */
export function ResponsiveComparison({label,headers,rows}:{label:string;headers:readonly string[];rows:readonly TableRow[]}) {
  if(headers.length!==2)return <DataTable label={label} headers={headers} rows={rows} rowHeaders/>;
  return <>
    <div className="ds-responsive-table"><DataTable label={label} headers={headers} rows={rows} rowHeaders/></div>
    <div className="ds-mobile-cards"><ReferenceList label={label} entries={rows.map(row=>({
      key:row.key,
      label:<><Text as="span" variant="meta">{headers[0]}</Text><span>{row.cells[0]}</span></>,
      value:<span>{headers[1]}</span>,description:row.cells[1]
    }))}/></div>
  </>;
}
