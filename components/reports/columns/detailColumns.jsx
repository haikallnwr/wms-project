import React from "react"
import { Package } from "lucide-react"

export const detailColumns = [
    {
        accessorKey: "code",
        header: "Code"
    },
    {
        accessorKey: "supplier_name",
        header: "Supplier"
    },
    {
        accessorKey: "warehouse_name",
        header: "Warehouse"
    },
    {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => {
            const status = row.original.status
            const config = {
                CLOSED: {
                    bg: 'bg-red-100',
                    text: 'text-red-700',
                    border: 'border-red-300',
                    dot: 'bg-red-400',
                    label: 'CLOSED'
                },
                CREATED: {
                    bg: 'bg-blue-100',
                    text: 'text-blue-700',
                    border: 'border-blue-300',
                    dot: 'bg-blue-400',
                    label: 'CREATED'
                },
                COMPLETED: {
                    bg: 'bg-teal-100',
                    text: 'text-teal-700',
                    border: 'border-teal-300',
                    dot: 'bg-teal-400',
                    label: 'COMPLETED'
                },
                PROCESSED: {
                    bg: 'bg-yellow-100',
                    text: 'text-yellow-700',
                    border: 'border-yellow-300',
                    dot: 'bg-yellow-400',
                    label: 'PROCESSED'
                },
                PARTIAL_RECEIVED: {
                    bg: 'bg-orange-100',
                    text: 'text-orange-700',
                    border: 'border-orange-300',
                    dot: 'bg-orange-400',
                    label: 'PARTIAL RECEIVED'
                },
            }

            const c = config[status?.toUpperCase()]

            return (
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium border ${c.bg} ${c.text} ${c.border}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
                    {c.label}
                </span>
            )
        }
    },
    {
        accessorKey: "items",
        header: "Items",
        cell: ({ row }) => {
            const items = row.original.items
            const [open, setOpen] = React.useState(false)

            return (
                <div>
                    <button
                        onClick={() => setOpen(!open)}
                        className="inline-flex items-center gap-1.5 text-[12px] text-gray-500 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-md px-2.5 py-1 transition-colors"
                    >
                        <Package size={13} />
                        <span>{open ? "Hide items" : `${items.length} item${items.length > 1 ? "s" : ""}`}</span>
                        <span className={`transition-transform duration-150 ${open ? "rotate-180" : ""}`}>▾</span>
                    </button>

                    {open && (
                        <div className="mt-2 border border-gray-200 rounded-lg overflow-hidden">
                            {items.map((item, i) => (
                                <div
                                    key={i}
                                    className={`flex items-center justify-between px-3 py-2 text-[12px] ${i < items.length - 1 ? "border-b border-gray-100" : ""}`}
                                >
                                    <div className="flex items-center gap-2">
                                        <span className="font-mono text-[11px] text-gray-400 bg-gray-50 border border-gray-200 px-1.5 py-0.5 rounded">
                                            {item.sku}
                                        </span>
                                        <span className="text-gray-700">{item.item_name}</span>
                                    </div>
                                    <span className="text-gray-600 bg-gray-50 px-2 py-0.5 rounded font-medium">
                                        {item.order_qty}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )
        }
    }
]