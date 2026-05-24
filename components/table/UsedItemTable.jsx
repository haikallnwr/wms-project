"use client";
import { useItemFetch, useItem } from "@/hooks/useItem";
import { usePurchaseOrderFetch } from "@/hooks/usePurchaseOrder";
import { useState, useRef, useEffect } from "react";
import { IconChevronDown, IconDotsVertical, IconEditCircle, IconEyeSearch, IconLicenseOff, IconTransitionTop } from "@tabler/icons-react";
import CreateItemForm from "../form/CreateItemForm";
import DeactivateConfirmation from "../ui/deactiveConfirmation";
import WarehouseCell from "../ui/warehouseCell";
import { useInventoryFetch } from "@/hooks/useInventory";
import StatusBadge from "@/components/ui/statusBadge";
import { getStatusConfig } from "@/lib/statusConfig";
import { formatDate } from "@/lib/helper";
import UsedItemTableSkeleton from "../skeleton/UsedItemTableSkeleton";

export default function UsedItemTable() {
  const { usedItems, isFetching, showSkeleton } = useInventoryFetch();
  const [activeAction, setActiveAction] = useState(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setActiveAction(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const deactivItem = (id) => {
    handledeactive(selectedItem);
  };

  return (
    <>
      <div className="w-full rounded-xl border overflow-hidden border-zinc-300 dark:border-zinc-700">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-250">
            <thead className="border-b border-zinc-300 dark:border-zinc-700 bg-zinc-50 text-zinc-700 dark:text-zinc-200 dark:bg-zinc-800">
              <tr className="text-left uppercase">
                <th className="py-6 px-8 font-medium">Item Name</th>
                <th className="py-6 px-4 font-medium">Warehouse Name</th>
                <th className="py-6 px-4 font-medium">Quantity</th>
                <th className="py-6 px-4 font-medium">Reason</th>
                <th className="py-6 px-4 font-medium">Date</th>
                <th className="py-6 px-4 font-medium">Remarks</th>
              </tr>
            </thead>

            <tbody>
              {showSkeleton ? (
                <UsedItemTableSkeleton />
              ) : usedItems.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-zinc-500">
                    No used item found.
                  </td>
                </tr>
              ) : (
                usedItems.map((ui) => (
                  <tr key={ui.id} className={`bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100/50 dark:hover:bg-zinc-600/25 transition-colors text-left border-b border-zinc-200 dark:border-zinc-700/50 `}>
                    <td className="py-3 px-8">{ui.item_name}</td>
                    <td className="py-3 px-4">{ui.warehouse_name}</td>
                    <td className="py-3 px-4">{ui.qty}</td>
                    <td className="py-3 px-4">
                      <StatusBadge config={getStatusConfig("usedItem", ui.reason)} />
                    </td>
                    <td className="py-3 px-4">{formatDate(ui.created_at)}</td>
                    <td className="py-3 px-4">{ui.remarks}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
