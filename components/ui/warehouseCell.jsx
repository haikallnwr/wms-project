"use client";

import { useState } from "react";
import { IconBuildingWarehouse } from "@tabler/icons-react";

export default function WarehouseCell({ warehouses }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setOpen(!open)} className="inline-flex items-center gap-1.5 text-sm text-zinc-500 bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 rounded-md px-2.5 py-1 transition-colors">
        <IconBuildingWarehouse size={13} />
        <span>
          {warehouses.length} warehouse{warehouses.length > 1 ? "" : ""}
        </span>
        <span className={`transition-transform duration-150 ${open ? "rotate-180" : ""}`}>▾</span>
      </button>

      {open && (
        <div className="mt-2 border border-zinc-200 rounded-lg overflow-hidden w-max">
          {warehouses.map((w, idx) => (
            <div key={w.warehouse_id} className={`flex items-center justify-between gap-6 px-3 py-2 text-xs ${idx < warehouses.length - 1 ? "border-b border-zinc-100" : ""}`}>
              <span className="text-zinc-700">{w.warehouse_name}</span>
              <span className="font-medium text-zinc-600 bg-zinc-50 border border-zinc-200 px-2 py-0.5 rounded">{w.current_stock}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
