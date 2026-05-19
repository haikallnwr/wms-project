import { flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { Package, Clock, Hash, Building2, Warehouse, Activity } from "lucide-react";

export default function TanstackTable({ data, columns, loading }) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const rows = table.getRowModel().rows;

  return (
    <div className="rounded-xl overflow-hidden  text-[13px]">
      <div style={{ overflowX: "auto" }}>
        <table className="w-full">
          <thead className="border-b border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="px-4 py-2.5 text-left text-sm font-medium text-zinc-700 dark:text-zinc-200 uppercase tracking-wider whitespace-nowrap">
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody>
            {loading ? (
              [...Array(5)].map((_, i) => (
                <tr key={i} className="bg-zinc-50 dark:bg-zinc-800">
                  {columns.map((_, j) => (
                    <td key={j} className="px-4 py-3.5">
                      <div className="h-3.5 rounded bg-zinc-200 dark:bg-zinc-700 animate-pulse" style={{ width: j === 0 ? "55%" : j === columns.length - 1 ? "40%" : "75%", animationDelay: `${i * 0.08}s` }} />
                    </td>
                  ))}
                </tr>
              ))
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-16 text-center text-zinc-400 dark:text-zinc-500">
                  <div className="flex flex-col items-center gap-2.5">
                    <Warehouse size={28} strokeWidth={1.2} className="opacity-40" />
                    <span className="text-[13px]">No data available</span>
                  </div>
                </td>
              </tr>
            ) : (
              rows.map((row, idx) => (
                <tr key={row.id} className={`bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100/50 dark:hover:bg-zinc-600/25 transition-colors border-b border-zinc-200 dark:border-zinc-700/50`}>
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-4 py-3 text-sm text-zinc-700 dark:text-zinc-300 align-top leading-relaxed">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
