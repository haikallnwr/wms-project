import React from "react"

export const detailColumnsReceiveItem = [
    {
        accessorKey: "receive_code",
        header: "Receive Code",
        cell: ({ row }) => {
            const receive_code = row.original.receive_code
            return (
                <p className="font-semibold  text-blue-600">
                    {receive_code}
                </p >
            )
        }
    },
    {
        accessorKey: "purchase_code",
        header: "Purchase Code",
        cell: ({ row }) => {
            const purchase_code = row.original.purchase_code
            return (
                <p className="font-semibold text-blue-600" >
                    {purchase_code}
                </p>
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
            if (!raw) return <span className="text-gray-400">-</span>

            const date = new Date(raw)
            const formatted = new Intl.DateTimeFormat("id-ID", {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }).format(date)

            return (
                <span className="text-gray-700">
                    {formatted}
                </span>
            )
        }
    }
]