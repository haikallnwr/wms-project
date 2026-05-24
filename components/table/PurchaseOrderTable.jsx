"use client";
import { usePurchaseOrderFetch, usePurchaseOrder } from "@/hooks/usePurchaseOrder";
import { useState, useRef, useEffect } from "react";
import { IconChevronDown, IconEyeSearch, IconProgressCheck, IconSquareRoundedX } from "@tabler/icons-react";
import MarkStatusConfirmation from "../ui/markStatusConfirmation";
import StatusBadge from "@/components/ui/statusBadge";
import { getStatusConfig } from "@/lib/statusConfig";
import PurchaseTableSkeleton from "../skeleton/PurchaseTableSkeleton";
import PurchaseOrderDetail from "../PurchaseOrderDetail";

export default function PurchaseOrderTable() {
  const { purchaseOrders, showSkeleton } = usePurchaseOrderFetch();
  const { handleMarkAsClosed, handleMarkAsProcessed, selectedPO, confirmAction, openConfirm, closeConfirm, seeDetail, openDetailPO, closeDetailPO } = usePurchaseOrder();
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

  return (
    <>
      <div className="w-full rounded-xl border overflow-hidden border-zinc-300 dark:border-zinc-700 ">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-250">
            <thead className="border-b border-zinc-300 dark:border-zinc-700 bg-zinc-50 text-zinc-700 dark:text-zinc-200 dark:bg-zinc-800">
              <tr className="text-left uppercase">
                <th className="py-6 px-6 font-medium">Purchase Code</th>
                <th className="py-6 px-4 font-medium">Warehouse Name</th>
                <th className="py-6 px-4 font-medium">Supplier Name</th>
                <th className="py-6 px-4 font-medium">Status</th>
                <th className="py-6 px-4 font-medium">Action</th>
              </tr>
            </thead>

            <tbody>
              {showSkeleton ? (
                <PurchaseTableSkeleton />
              ) : purchaseOrders.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-zinc-500">
                    No purchase order found.
                  </td>
                </tr>
              ) : (
                purchaseOrders.map((po, index) => (
                  <tr key={po.id} className={`bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100/50 dark:hover:bg-zinc-600/25 transition-colors text-left border-b border-zinc-200 dark:border-zinc-700/50 `}>
                    <td className="py-3 px-4 font-medium">
                      <span className="font-mono text-xs bg-zinc-100 dark:bg-zinc-700/50 border border-zinc-200 dark:border-zinc-600 text-zinc-500 dark:text-zinc-300 px-2 py-1 rounded">{po.code}</span>
                    </td>
                    <td className="py-3 px-6">{po.warehouse_name}</td>
                    <td className="py-3 px-4">{po.supplier_name}</td>
                    <td className="py-3 px-4">
                      <StatusBadge config={getStatusConfig("purchaseOrder", po.status)} />
                    </td>

                    <td className={`py-3 px-4 relative`} ref={activeAction === po.id ? dropdownRef : null}>
                      <button onClick={() => setActiveAction(activeAction === po.id ? null : po.id)} className=" py-1 px-2 text-sm text-zinc-500 bg-zinc-100 dark:bg-zinc-700/50 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 border border-zinc-300 dark:border-zinc-600 transition-colors rounded-lg flex items-center gap-2 cursor-pointer">
                        Action
                        <IconChevronDown size={12} />
                      </button>

                      <ul
                        className={`absolute ${index === purchaseOrders.length - 1 || index === purchaseOrders.length - 2 ? "bottom-11 origin-bottom" : "origin-top"} right-7  w-max rounded-md mt-1 border border-zinc-400/25 bg-white dark:bg-zinc-800 dark:border-zinc-600/25 overflow-hidden z-10 text-sm transition-all duration-200 ease-in-out ${activeAction === po.id ? "opacity-100 scale-100 translate-y-0 visible" : "opacity-0 scale-95 -translate-y-2 invisible"}`}
                      >
                        <li className="px-4 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-700/25">
                          <button
                            onClick={() => {
                              setActiveAction(null);
                              openDetailPO(po);
                            }}
                            className="w-full text-left flex items-center gap-1 cursor-pointer"
                          >
                            <IconEyeSearch size={16} />
                            See Detail
                          </button>
                        </li>
                        <li className="px-4 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-700/25">
                          <button
                            onClick={() => {
                              setActiveAction(null);
                              openConfirm(po, "processed");
                            }}
                            className="w-full text-left flex items-center gap-1 cursor-pointer"
                          >
                            <IconProgressCheck size={16} />
                            Mark as Processed
                          </button>
                        </li>
                        <li className="px-4 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-700/25">
                          <button
                            onClick={() => {
                              setActiveAction(null);
                              openConfirm(po, "closed");
                            }}
                            className="w-full text-left flex items-center gap-1 text-red-500 cursor-pointer"
                          >
                            <IconSquareRoundedX size={16} />
                            Mark as Closed
                          </button>
                        </li>
                      </ul>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {confirmAction && (
        <div className="fixed inset-0 bg-zinc-400/20  z-50 flex items-center justify-center">
          <MarkStatusConfirmation
            title={confirmAction === "processed" ? "Mark as Processed" : "Mark as Closed"}
            message={`Are you sure you want to mark "${selectedPO?.code}" as ${confirmAction}?`}
            onCancel={closeConfirm}
            onConfirm={() => (confirmAction === "processed" ? handleMarkAsProcessed(selectedPO?.id) : handleMarkAsClosed(selectedPO?.id))}
            confirmLabel={confirmAction === "processed" ? "Mark Processed" : "Mark Closed"}
            variant={confirmAction === "processed" ? "amber" : "rose"}
          />
        </div>
      )}

      <div className={`fixed top-0 right-0 w-full overflow-x-hidden z-100 transition-all duration-300 ease-in-out origin-bottom ${seeDetail ? "scale-y-100 pointer-events-auto" : "scale-y-0 pointer-events-none"}`}>
        <PurchaseOrderDetail className="h-screen overflow-y-auto" onClick={closeDetailPO} po={selectedPO} />
      </div>
    </>
  );
}
