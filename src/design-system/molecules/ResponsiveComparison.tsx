import {DataTable,ResponsivePresentation,type TableRow} from "./Compositions";
import {ReferenceList} from "./ReferenceList";
import {Text} from "../atoms/Primitives";

/** Paired evidence stays a table on larger screens and stacks by relationship on phones. */
export function ResponsiveComparison({label,headers,rows}:{label:string;headers:readonly string[];rows:readonly TableRow[]}) {
  if(headers.length!==2)return <DataTable label={label} headers={headers} rows={rows} rowHeaders/>;
  return <ResponsivePresentation
    desktop={<DataTable label={label} headers={headers} rows={rows} rowHeaders/>}
    mobile={<ReferenceList label={label} entries={rows.map(row=>({
      key:row.key,
      label:<><Text as="span" variant="meta">{headers[0]}</Text><span>{row.cells[0]}</span></>,
      value:<span>{headers[1]}</span>,description:row.cells[1]
    }))}/>}
  />;
}
