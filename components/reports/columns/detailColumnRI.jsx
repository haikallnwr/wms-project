import React from "react"

export const detailColumnsReceiveItem = [
    {
        accessorKey: "receive_code",
        header: "Receive Code",
        cell: ({ row }) => {
            const receive_code = row.original.receive_code
            return (
                <span className="font-mono text-xs bg-zinc-100 dark:bg-zinc-700/50 border border-zinc-200 dark:border-zinc-600 text-zinc-500 dark:text-zinc-300 px-2 py-1 rounded">
                    {receive_code}
                </span>
            )
        }
    },
    {
        accessorKey: "purchase_code",
        header: "Purchase Code",
        cell: ({ row }) => {
            const purchase_code = row.original.purchase_code
            return (
                <span className="font-mono text-xs bg-zinc-100 dark:bg-zinc-700/50 border border-zinc-200 dark:border-zinc-600 text-zinc-500 dark:text-zinc-300 px-2 py-1 rounded">
                    {purchase_code}
                </span>
            )
        }
    },
    {
        accessorKey: "item_name",
        header: "Item Name"
    },
    {
        accessorKey: "warehouse_name",
        header: "Warehouse"
    },
    {
        accessorKey: "supplier_name",
        header: "Supplier"
    },
    {
        accessorKey: "order_qty",
        header: "Order Qty"
    },
    {
        accessorKey: "receive_qty",
        header: "Receive Qty"
    },
    {
        accessorKey: "oustanding_qty",
        header: "Outstanding Qty"
    },
    {
        accessorKey: "receive_date",
        header: "Date Receive",
        cell: ({ row }) => {
            const raw = row.original.receive_date
            if (!raw) return <span className="text-zinc-400 dark:text-zinc-500">-</span>

            const date = new Date(raw)
            const formatted = new Intl.DateTimeFormat("id-ID", {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }).format(date)

            return (
                <span className="text-zinc-700 dark:text-zinc-300">
                    {formatted}
                </span>
            )
        }
    }
]