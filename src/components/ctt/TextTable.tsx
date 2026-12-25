import type { TextTable as Table } from "@/lib/symbol-page";

/** Small comparison table. On phones every row becomes a labelled block, so nothing has to be scrolled sideways. */
export function TextTable({ table, hideCaption = false, className = "" }: { table: Table; hideCaption?: boolean; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border bg-card ${className}`}>
      <table role="table" className="w-full text-left text-sm max-sm:block">
        <caption className={hideCaption ? "sr-only" : "px-4 pb-1 pt-4 text-left font-semibold max-sm:block max-sm:pb-3"}>{table.caption}</caption>
        <thead role="rowgroup" className="max-sm:sr-only">
          <tr role="row">{table.head.map((h, i) => <th key={i} role="columnheader" scope="col" className="px-4 py-3 align-bottom font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody role="rowgroup" className="max-sm:block">
          {table.rows.map((row) => (
            <tr key={row.join("|")} role="row" className={`border-t ${hideCaption ? "max-sm:first:border-t-0 " : ""}max-sm:block max-sm:px-4 max-sm:py-3`}>
              {row.map((cell, i) => i === 0
                ? <th key={i} role="rowheader" scope="row" className="px-4 py-3 align-top font-semibold max-sm:block max-sm:p-0">{cell}</th>
                : <td key={i} role="cell" data-label={table.head[i]} className="px-4 py-3 align-top text-muted-foreground max-sm:mt-1.5 max-sm:grid max-sm:grid-cols-[6.5rem_1fr] max-sm:gap-3 max-sm:p-0 max-sm:before:font-semibold max-sm:before:text-foreground max-sm:before:content-[attr(data-label)]">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
