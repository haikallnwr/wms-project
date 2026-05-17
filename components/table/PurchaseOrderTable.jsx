"use client";
import { useItemFetch, useItem } from "@/hooks/useItem";
import { usePurchaseOrderFetch } from "@/hooks/usePurchaseOrder";
import { useState, useRef, useEffect } from "react";
import { IconChevronDown, IconDotsVertical, IconEditCircle, IconEyeSearch, IconLicenseOff, IconTransitionTop } from "@tabler/icons-react";
import CreateItemForm from "../form/CreateItemForm";
import DeactivateConfirmation from "../ui/deactiveConfirmation";
import WarehouseCell from "../ui/warehouseCell";

export default function PurchaseOrderTable() {
  const { purchaseOrders, isFetching } = usePurchaseOrderFetch();
  //   const { handleUpdate, handledeactive, openForm, closeForm, isFormOpen, selectedItem, deactivateConfirm, CloseConfirm, isConfirmDeactive, isLoadingItem } = useItem();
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
      <div className="w-full rounded-xl border overflow-hidden border-zinc-300 dark:border-zinc-700 mb-16">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-250">
            <thead className="border-b border-zinc-300 dark:border-zinc-700 bg-zinc-50 text-zinc-700 dark:text-zinc-200 dark:bg-zinc-800">
              <tr className="text-left uppercase">
                <th className="py-6 px-6 font-medium">Code</th>
                <th className="py-6 px-4 font-medium">Warehouse Name</th>
                <th className="py-6 px-4 font-medium">Supplier Name</th>
                <th className="py-6 px-4 font-medium">Status</th>
                <th className="py-6 px-4 font-medium">Action</th>
              </tr>
            </thead>

            <tbody>
              {purchaseOrders.map((po, index) => (
                <tr key={po.id} className={`bg-white dark:bg-zinc-800 hover:bg-zinc-100/50 dark:hover:bg-zinc-600/25 transition-colors text-left border-b border-zinc-200 dark:border-zinc-700/50 `}>
                  <td className="py-3 px-4 font-medium">
                    <span className="font-mono text-xs bg-zinc-100 dark:bg-zinc-700/50 border border-zinc-200 dark:border-zinc-600 text-zinc-500 dark:text-zinc-300 px-2 py-1 rounded">{po.code}</span>
                  </td>
                  <td className="py-3 px-6">{po.warehouse_name}</td>
                  <td className="py-3 px-4">{po.supplier_name}</td>
                  <td className="py-3 px-4">{po.status}</td>

                  <td className={`py-3 px-4 relative`} ref={activeAction === po.id ? dropdownRef : null}>
                    <button onClick={() => setActiveAction(activeAction === po.id ? null : po.id)} className=" py-1 px-2 text-sm text-zinc-500 bg-zinc-50 dark:bg-zinc-700/50 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-700 border border-zinc-200 dark:border-zinc-600 transition-colors rounded-lg flex items-center gap-2 cursor-pointer">
                      Action
                      <IconChevronDown size={12} />
                    </button>

                    <ul
                      className={`absolute ${index === purchaseOrders.length - 1 || index === purchaseOrders.length - 2 ? "bottom-11 origin-bottom" : "origin-top"} right-7  w-max rounded-md mt-1 border border-zinc-400/25 bg-white dark:bg-zinc-800 dark:border-zinc-600/25 overflow-hidden z-10 text-sm transition-all duration-200 ease-in-out ${activeAction === po.id ? "opacity-100 scale-100 translate-y-0 visible" : "opacity-0 scale-95 -translate-y-2 invisible"}`}
                    >
                      <li className="px-4 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-700/25">
                        <button onClick={() => setActiveAction(null)} className="w-full text-left flex items-center gap-1 cursor-pointer">
                          <IconEyeSearch size={16} />
                          See Detail
                        </button>
                      </li>
                      <li className="px-4 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-700/25">
                        <button
                          onClick={() => {
                            setActiveAction(null);
                            openForm(i);
                          }}
                          className="w-full text-left flex items-center gap-1 cursor-pointer"
                        >
                          <IconEditCircle size={16} />
                          Marked Processed
                        </button>
                      </li>
                      <li className="px-4 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-700/25">
                        <button
                          onClick={() => {
                            setActiveAction(null);
                            deactivateConfirm(i);
                          }}
                          className="w-full text-left flex items-center gap-1 text-red-500 cursor-pointer"
                        >
                          <IconLicenseOff size={16} />
                          Marked Closed
                        </button>
                      </li>
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
