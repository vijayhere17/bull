import { ReactNode } from "react";

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">{title}</h1>
        {subtitle && <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-3xl border border-border/60 bg-card p-5 shadow-soft md:p-6 ${className}`}>
      {children}
    </div>
  );
}

export function DataTable<T extends Record<string, any>>({
  columns, rows, getKey,
}: {
  columns: { key: keyof T | string; label: string; align?: "left" | "right" | "center"; render?: (row: T) => ReactNode }[];
  rows: T[];
  getKey: (row: T) => string | number;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border/60">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-secondary/60 text-[11px] uppercase tracking-widest text-muted-foreground">
            <tr>
              {columns.map(c => (
                <th key={String(c.key)} className={`px-4 py-3 font-semibold ${c.align === "right" ? "text-right" : c.align === "center" ? "text-center" : "text-left"}`}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {rows.map(row => (
              <tr key={getKey(row)} className="bg-card transition-colors hover:bg-accent/40">
                {columns.map(c => (
                  <td key={String(c.key)} className={`px-4 py-3.5 tabular-nums ${c.align === "right" ? "text-right" : c.align === "center" ? "text-center" : "text-left"}`}>
                    {c.render ? c.render(row) : (row as any)[c.key]}
                  </td>
                ))}
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td colSpan={columns.length} className="bg-card px-4 py-10 text-center text-muted-foreground">No records.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
