import Link from "next/link";
import { IconPlus } from "@tabler/icons-react";

export default function WarehouseManagement() {
  return (
    <div className="h-screen pt-8">
      <div className="flex justify-between items-center">
        <h1 className="font-semibold text-lg text-zinc-700 dark:text-zinc-100">Warehouse Management</h1>
        <Link href="/warehouse/register-warehouse" className="flex items-center gap-2 bg-emerald-700 text-zinc-50 px-4 py-3 text-sm rounded-lg">
          <span>
            <IconPlus size={20} />
          </span>
          Register Warehouse
        </Link>
      </div>

      <h1 className="text-center mt-24">table warehous - soon</h1>
    </div>
  );
}
