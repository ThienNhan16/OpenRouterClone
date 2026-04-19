import type { ReactNode } from "react";

import { cn } from "@openroute/utils";

type Column<T> = {
  id: string;
  header: string;
  className?: string;
  render: (item: T) => ReactNode;
};

type DataTableProps<T> = {
  data: T[];
  columns: Column<T>[];
  caption?: string;
  emptyState?: ReactNode;
};

export function DataTable<T>({ data, columns, caption, emptyState }: DataTableProps<T>) {
  if (!data.length && emptyState) {
    return <>{emptyState}</>;
  }

  return (
    <div className="overflow-x-auto rounded-[24px] border border-[color:var(--border-soft)]">
      <table className="min-w-[720px] w-full divide-y divide-[color:var(--border-soft)] text-left text-sm">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead className="bg-[color:var(--panel-muted)]">
          <tr>
            {columns.map((column) => (
              <th
                key={column.id}
                className={cn(
                  "px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--muted-foreground)]",
                  column.className
                )}
                scope="col"
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[color:var(--border-soft)] bg-[color:var(--panel)]">
          {data.map((item, index) => (
            <tr key={index} className="align-top">
              {columns.map((column) => (
                <td key={column.id} className={cn("px-4 py-4 text-[color:var(--foreground)]", column.className)}>
                  {column.render(item)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
