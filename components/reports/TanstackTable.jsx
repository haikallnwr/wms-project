"use client"

import {
    flexRender,
    getCoreRowModel,
    useReactTable
} from "@tanstack/react-table"

export default function TanstackTable({ data, columns, loading }) {
    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel()
    })

    const rows = table.getRowModel().rows

    return (
        <div style={{
            background: "var(--color-background-primary)",
            border: "0.5px solid var(--color-border-tertiary)",
            borderRadius: "var(--border-radius-lg)",
            overflow: "hidden"
        }}>
            <div style={{ overflowX: "auto" }}>
                <table style={{
                    width: "100%",
                    fontSize: "13px",
                    borderCollapse: "collapse",
                    tableLayout: "auto"
                }}>
                    <thead>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <tr key={headerGroup.id} style={{
                                borderBottom: "0.5px solid var(--color-border-tertiary)"
                            }}>
                                {headerGroup.headers.map((header) => (
                                    <th
                                        key={header.id}
                                        style={{
                                            padding: "12px 16px",
                                            textAlign: "left",
                                            fontWeight: 500,
                                            fontSize: "12px",
                                            color: "var(--color-text-secondary)",
                                            textTransform: "uppercase",
                                            letterSpacing: "0.05em",
                                            background: "var(--color-background-secondary)",
                                            whiteSpace: "nowrap"
                                        }}
                                    >
                                        {header.isPlaceholder
                                            ? null
                                            : flexRender(
                                                header.column.columnDef.header,
                                                header.getContext()
                                            )}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>

                    <tbody>
                        {loading ? (
                            <>
                                {[...Array(5)].map((_, i) => (
                                    <tr key={i} style={{ borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
                                        {columns.map((_, j) => (
                                            <td key={j} style={{ padding: "14px 16px" }}>
                                                <div style={{
                                                    height: "14px",
                                                    borderRadius: "4px",
                                                    background: "var(--color-border-tertiary)",
                                                    width: j === 0 ? "60%" : j === columns.length - 1 ? "40%" : "80%",
                                                    animation: "pulse 1.5s ease-in-out infinite",
                                                    animationDelay: `${i * 0.08}s`
                                                }} />
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </>
                        ) : rows.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={columns.length}
                                    style={{
                                        padding: "48px 16px",
                                        textAlign: "center",
                                        color: "var(--color-text-secondary)"
                                    }}
                                >
                                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
                                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" style={{ color: "var(--color-text-secondary)", opacity: 0.5 }} aria-hidden="true">
                                            <rect x="3" y="3" width="18" height="18" rx="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="9" y1="21" x2="9" y2="9" />
                                        </svg>
                                        <span style={{ fontSize: "13px" }}>No data available</span>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            rows.map((row, idx) => (
                                <tr
                                    key={row.id}
                                    style={{
                                        borderBottom: idx < rows.length - 1 ? "0.5px solid var(--color-border-tertiary)" : "none",
                                        transition: "background 0.1s"
                                    }}
                                    onMouseEnter={e => e.currentTarget.style.background = "var(--color-background-secondary)"}
                                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <td
                                            key={cell.id}
                                            style={{
                                                padding: "13px 16px",
                                                color: "var(--color-text-primary)",
                                                verticalAlign: "top",
                                                lineHeight: 1.5
                                            }}
                                        >
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext()
                                            )}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Footer row count */}
            {!loading && rows.length > 0 && (
                <div style={{
                    padding: "10px 16px",
                    borderTop: "0.5px solid var(--color-border-tertiary)",
                    fontSize: "12px",
                    color: "var(--color-text-secondary)",
                    background: "var(--color-background-secondary)"
                }}>
                    {rows.length} {rows.length === 1 ? "row" : "rows"}
                </div>
            )}

            <style>{`
                @keyframes pulse {
                    0%, 100% { opacity: 1 }
                    50% { opacity: 0.4 }
                }
            `}</style>
        </div>
    )
}
