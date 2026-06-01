import React from "react";
import { IconPackage } from "@tabler/icons-react";
import StatusBadge from "@/components/ui/statusBadge";
import { getStatusConfig } from "@/lib/statusConfig";

export const detailColumns = [
  {
    accessorKey: "code",
    header: "Code",
    cell: ({ row }) => {
      return (
        <span className="font-mono text-xs bg-zinc-100 dark:bg-zinc-700/50 border border-zinc-200 dark:border-zinc-600 text-zinc-500 dark:text-zinc-300 px-2 py-1 rounded">
          {row.original.code}
        </span>
      );
    },
  },
  {
    accessorKey: "supplier_name",
    header: "Supplier",
  },
  {
    accessorKey: "warehouse_name",
    header: "Warehouse",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.original.status;

      return <StatusBadge config={getStatusConfig("purchaseOrder", status?.toUpperCase())} />;
    },
  },
  {
    accessorKey: "items",
    header: "Items",
    cell: ({ row }) => {
      const items = row.original.items;
      const [open, setOpen] = React.useState(false);

      return (
        <div>
          <button onClick={() => setOpen(!open)} className="inline-flex items-center gap-1.5 text-[12px] text-zinc-500 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-700/50 hover:bg-zinc-100 dark:hover:bg-zinc-700 border border-zinc-200 dark:border-zinc-600 rounded-md px-2.5 py-1 transition-colors">
            <IconPackage size={13} stroke={1.5} />
            <span>{open ? "Hide items" : `${items.length} item${items.length > 1 ? "s" : ""}`}</span>
            <span className={`transition-transform duration-150 ${open ? "rotate-180" : ""}`}>▾</span>
          </button>

          {open && (
            <div className="mt-2 border border-zinc-200 dark:border-zinc-700 rounded-lg overflow-hidden w-max">
              {items.map((item, i) => (
                <div key={i} className={`flex items-center justify-between px-3 py-2 gap-2 text-[12px] ${i < items.length - 1 ? "border-b border-zinc-100 dark:border-zinc-700/50" : ""}`}>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs bg-zinc-100 dark:bg-zinc-700/50 border border-zinc-200 dark:border-zinc-600 text-zinc-500 dark:text-zinc-300 px-2 py-1 rounded">{item.sku}</span>
                    <span className="text-zinc-700 dark:text-zinc-300">{item.item_name}</span>
                  </div>
                  <span className="text-zinc-600 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-700/50 px-2 py-0.5 rounded font-medium">{item.order_qty}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    },
  },
];
