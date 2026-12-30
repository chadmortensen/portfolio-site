import type { ReactNode } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { SubsectionTitle } from "./SubsectionTitle";
import { cn } from "@/lib/utils";

export type DataTableProps = {
  /** Column headings, shown in the grey header bar. */
  headers?: ReactNode[];
  /** One array of cells per row. Cells can be text or any node (rich text, links). */
  rows: ReactNode[][];
  /** Column indexes to set in semibold primary text, e.g. [0] when the first column labels each row. */
  boldColumns?: number[];
  /** Optional light h3 above the table. */
  title?: ReactNode;
  className?: string;
};

/**
 * The site table. An outlined, rounded card with a cream header band (surface-secondary), quiet
 * caption-size headings and thin dividers between header columns. Body rows have horizontal
 * lines only, no vertical lines. Bold a column with boldColumns only when the table needs it.
 * The look lives in the primitives in src/components/ui/table.tsx, so a hand-built
 * <Table> gets the same style. Wide tables scroll sideways on small screens.
 */
export const DataTable = ({ headers, rows, title, boldColumns = [], className }: DataTableProps) => (
  <div className={cn("space-y-4 overflow-x-auto", className)}>
    {title && <SubsectionTitle>{title}</SubsectionTitle>}
    <Table>
      {headers && headers.length > 0 && (
        <TableHeader>
          <TableRow>
            {headers.map((header, index) => (
              <TableHead scope="col" key={index} className="px-6 py-2.5">
                {header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
      )}
      <TableBody>
        {rows.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            {row.map((cell, cellIndex) => (
              <TableCell
                key={cellIndex}
                className={cn(
                  "px-6 py-3.5",
                  boldColumns.includes(cellIndex) && "font-semibold text-text-primary [&_*]:font-semibold [&_*]:text-text-primary",
                )}
              >
                {cell}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </div>
);
