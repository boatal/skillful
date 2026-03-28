import { cn } from "@/lib/utils";

export interface Column<T> {
  key: keyof T | string;
  label: string;
  render?: (row: T) => React.ReactNode;
  className?: string;
}

interface AdminTableProps<T> {
  columns: Column<T>[];
  data: T[];
  emptyMessage?: string;
  loading?: boolean;
}

export function AdminTable<T extends { id?: string }>({
  columns,
  data,
  emptyMessage = "No records found.",
  loading = false,
}: AdminTableProps<T>) {
  if (loading) {
    return (
      <div className="bg-card border border-border rounded-r12 overflow-hidden">
        <div className="px-4 py-12 flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin" />
            <p className="text-xs text-ink3">Loading…</p>
          </div>
        </div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="bg-card border border-border rounded-r12 overflow-hidden">
        <div className="px-4 py-12 flex items-center justify-center">
          <div className="flex flex-col items-center gap-2 text-center">
            <div className="w-8 h-8 rounded-full bg-surface flex items-center justify-center text-ink3 text-base">
              &#9634;
            </div>
            <p className="text-sm text-ink3">{emptyMessage}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-r12 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-max border-collapse">
          <thead>
            <tr className="bg-surface">
              {columns.map((col) => (
                <th
                  key={String(col.key)}
                  className={cn(
                    "px-4 py-3 text-left text-[10px] uppercase tracking-wider text-ink3 font-semibold whitespace-nowrap",
                    col.className
                  )}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, rowIdx) => (
              <tr
                key={(row as { id?: string }).id ?? rowIdx}
                className="hover:bg-surface/50 transition-colors duration-100"
              >
                {columns.map((col) => (
                  <td
                    key={String(col.key)}
                    className={cn(
                      "px-4 py-3 border-t border-border text-sm text-ink2 whitespace-nowrap",
                      col.className
                    )}
                  >
                    {col.render
                      ? col.render(row)
                      : String((row as Record<string, unknown>)[String(col.key)] ?? "")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
