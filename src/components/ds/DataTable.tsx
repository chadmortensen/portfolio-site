import type { ReactNode } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { SubsectionTitle } from "./SubsectionTitle";
import { cn } from "@/lib/utils";

export type DataTableProps = {
  /** Column headings, shown in the cream header band. */
  headers?: ReactNode[];
  /** One array of cells per row. Cells can be text or any node (rich text, links). */
  rows: ReactNode[][];
  /**
   * Column indexes to set in semibold primary text, e.g. [0] when the first column labels each row.
   * A bold first column is also marked up as row headers, so screen readers announce it with each cell.
   */
  boldColumns?: number[];
  /** Column indexes to set on a flat, very light blue-grey, e.g. [2] for the column readers should notice. */
  highlightColumns?: number[];
  /**
   * On phones, stack each row's cells and repeat the column headings inside them, instead of scrolling
   * sideways. For tables with sentences in the cells. The first column is the row's title.
   */
  stackOnPhones?: boolean;
  /** Optional light h3 above the table. */
  title?: ReactNode;
  className?: string;
};

/**
 * The site table. An outlined, rounded card with a cream header band (surface-secondary), quiet
 * caption-size headings and thin dividers between header columns. Body rows have horizontal
 * lines only, no vertical lines. Bold a column with boldColumns only when the table needs it,
 * and highlight at most one with highlightColumns; the header band stays cream across every column.
 * The look lives in the primitives in src/components/ui/table.tsx, so a hand-built
 * <Table> gets the same style. Wide tables scroll sideways on small screens
 * unless stackOnPhones is set.
 */
export const DataTable = ({
  headers,
  rows,
  title,
  boldColumns = [],
  highlightColumns = [],
  stackOnPhones = false,
  className,
}: DataTableProps) => (
  <div className={cn("space-y-4 overflow-x-auto", className)}>
    {title && <SubsectionTitle>{title}</SubsectionTitle>}
    {/* Explicit roles keep the table readable to screen readers when the stacked layout changes display. */}
    <Table {...(stackOnPhones && { role: "table", className: "max-md:block" })}>
      {headers && headers.length > 0 && (
        <TableHeader {...(stackOnPhones && { role: "rowgroup", className: "max-md:hidden" })}>
          <TableRow role={stackOnPhones ? "row" : undefined}>
            {headers.map((header, index) => (
              <TableHead scope="col" role={stackOnPhones ? "columnheader" : undefined} key={index} className="px-6 py-2.5">
                {header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
      )}
      <TableBody {...(stackOnPhones && { role: "rowgroup", className: "max-md:block" })}>
        {rows.map((row, rowIndex) => (
          <TableRow
            key={rowIndex}
            {...(stackOnPhones && {
              role: "row",
              className: "max-md:block max-md:border-b max-md:border-emphasis max-md:last:border-b-0",
            })}
          >
            {row.map((cell, cellIndex) => {
              const isRowHeader = cellIndex === 0 && boldColumns.includes(0);
              const Cell = isRowHeader ? "th" : TableCell;
              return (
                <Cell
                  key={cellIndex}
                  scope={isRowHeader ? "row" : undefined}
                  role={stackOnPhones ? (isRowHeader ? "rowheader" : "cell") : undefined}
                  className={cn(
                    isRowHeader && "border-b border-emphasis text-left align-middle",
                    "px-6 py-3.5",
                    boldColumns.includes(cellIndex) && "font-semibold text-text-primary [&_*]:font-semibold [&_*]:text-text-primary",
                    highlightColumns.includes(cellIndex) && "bg-nav-track/60 text-text-primary",
                    stackOnPhones && "max-md:block max-md:border-b-0 max-md:py-3",
                  )}
                >
                  {stackOnPhones && cellIndex > 0 && headers?.[cellIndex] && (
                    <span className="block text-caption !font-semibold text-text-primary md:hidden">{headers[cellIndex]}</span>
                  )}
                  {cell}
                </Cell>
              );
            })}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </div>
);
