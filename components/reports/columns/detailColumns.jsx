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
        header: "Status"
    },
    {
        accessorKey: "items",
        header: "Items",
        cell: ({ row }) => {
            const items = row.original.items

            return (
                <div className="space-y-3">
                    {items.map((item, index) => (
                        <div key={index} className="border rounded-lg p-3">
                            <div className="font-semibold">
                                {item.item_name}
                            </div>
                            <div className="text-sm text-gray-500">
                                SKU: {item.sku}
                            </div>
                            <div className="text-sm">
                                Brand: {item.item_brand}
                            </div>
                            <div className="text-sm">
                                Order Qty: {item.order_qty}
                            </div>
                        </div>
                    ))}
                </div>
            )
        }
    }
]