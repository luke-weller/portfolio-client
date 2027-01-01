import type {ArticleContent} from "../../types/portfolio";
import {ReferenceList} from "./ReferenceList";
import {Text} from "../atoms/Primitives";

/** One paired-evidence pattern: a semantic table when the container has room, stacked relationships otherwise. */
export function ResponsiveComparison({label, headers, rows}: {
  label: string;
} & NonNullable<ArticleContent["comparison"]>) {
  return (
    <div className="ds-comparison">
      <div className="ds-responsive-table">
        <div className="ds-table-wrap" tabIndex={0} role="region" aria-label={label + " scroll area"}>
          <table className="ds-table" aria-label={label}>
            <thead><tr>{headers.map(header => <th key={header} scope="col">{header}</th>)}</tr></thead>
            <tbody>{rows.map(([scenario, outcome], index) => (
              <tr key={index}><th scope="row">{scenario}</th><td>{outcome}</td></tr>
            ))}</tbody>
          </table>
        </div>
      </div>
      <div className="ds-mobile-cards">
        <ReferenceList label={label} entries={rows.map(([scenario, outcome], index) => ({
          key: String(index),
          label: <><Text as="span" variant="meta">{headers[0]}</Text><span>{scenario}</span></>,
          value: <span>{headers[1]}</span>,
          description: outcome
        }))}/>
      </div>
    </div>
  );
}
