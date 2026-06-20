"use client";
import { useItemFetch, useItem } from "@/hooks/useItem";
import { useState, useRef, useEffect } from "react";
import { IconChevronDown, IconEyeSearch } from "@tabler/icons-react";
import CreateItemForm from "../form/CreateItemForm";
import DeactivateConfirmation from "../ui/deactiveConfirmation";
import WarehouseCell from "../ui/warehouseCell";
import { useReceiveItemFetch, useReceiveItem } from "@/hooks/useReceiveItem";
import { formatDate } from "@/lib/helper";
import ReceiveItemDetail from "../ReceiveItemDetail";
import ReceiveItemTableSkeleton from "../skeleton/ReceiveItemTableSkeleton";

export default function ReceiveItemTable() {
  const { receiveItems, isFetching, showSkeleton } = useReceiveItemFetch();
  const { seeDetail, openDetailItem, closeDetailItem, selectedReceiveItem } = useReceiveItem();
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
      <div className="w-full rounded-xl overflow-hidden border border-zinc-300 dark:border-zinc-700">
        <div>
          <table className="w-full text-sm min-w-250">
            <thead className="border-b border-zinc-300 dark:border-zinc-700 bg-zinc-50 text-zinc-700 dark:text-zinc-200 dark:bg-zinc-800">
              <tr className="text-left uppercase">
                <th className="py-6 px-8 font-medium">Receive Code</th>
                <th className="py-6 px-4 font-medium">Purchase Code</th>
                <th className="py-6 px-4 font-medium">Remarks</th>
                <th className="py-6 px-4 font-medium">Receive Date</th>
                <th className="py-6 px-4 font-medium">Receiver</th>
                <th className="py-6 px-4 font-medium">Action</th>
              </tr>
            </thead>

            <tbody>
              {showSkeleton ? (
                <ReceiveItemTableSkeleton />
              ) : receiveItems.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-zinc-500">
                    No receive item found.
                  </td>
                </tr>
              ) : (
                receiveItems.map((ri, index) => (
                  <tr key={ri.id} className={`bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100/50 dark:hover:bg-zinc-600/25 transition-colors text-left border-b border-zinc-200 dark:border-zinc-700/50 `}>
                    <td className="py-3 px-8 font-medium">
                      <span className="font-mono text-xs bg-zinc-100 dark:bg-zinc-700/50 border border-zinc-200 dark:border-zinc-600 text-zinc-500 dark:text-zinc-300 px-2 py-1 rounded">{ri.code}</span>
                    </td>
                    <td className="py-3 px-4 font-medium">
                      <span className="font-mono text-xs bg-zinc-100 dark:bg-zinc-700/50 border border-zinc-200 dark:border-zinc-600 text-zinc-500 dark:text-zinc-300 px-2 py-1 rounded">{ri.purchase_order_code}</span>
                    </td>

                    <td className="py-3 px-4">{ri.remarks}</td>
                    <td className="py-3 px-4">{formatDate(ri.receive_date)}</td>
                    <td className="py-3 px-4">{ri.receive_name}</td>

                    <td className="py-3 px-4 relative" ref={activeAction === ri.id ? dropdownRef : null}>
                      <button onClick={() => setActiveAction(activeAction === ri.id ? null : ri.id)} className="py-1 px-2 text-sm text-zinc-500 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-700/50 dark:text-zinc-300 dark:hover:bg-zinc-700 border border-zinc-300 dark:border-zinc-600 transition-colors rounded-lg flex items-center gap-2 cursor-pointer">
                        Action
                        <IconChevronDown size={12} />
                      </button>

                      <ul
                        className={`absolute ${index >= receiveItems.length - 2 ? "bottom-11 origin-bottom" : "origin-top"} right-15 w-max rounded-md mt-1 border border-zinc-400/25 bg-white dark:bg-zinc-800 dark:border-zinc-600/25 overflow-hidden z-10 text-sm transition-all duration-200 ease-in-out ${activeAction === ri.id ? "opacity-100 scale-100 translate-y-0 visible" : "opacity-0 scale-95 -translate-y-2 invisible"}`}
                      >
                        <li className="px-4 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-700/25">
                          <button
                            onClick={() => {
                              setActiveAction(null);
                              openDetailItem(ri);
                            }}
                            className="w-full text-left flex items-center gap-1 cursor-pointer"
                          >
                            <IconEyeSearch size={16} />
                            See Detail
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

      <div className={`fixed top-0 right-0 w-full overflow-x-hidden z-100 transition-all duration-300 ease-in-out origin-bottom ${seeDetail ? "scale-y-100 pointer-events-auto" : "scale-y-0 pointer-events-none"}`}>
        <ReceiveItemDetail className="h-screen overflow-y-auto" onClick={closeDetailItem} receiveItem={selectedReceiveItem} />
      </div>
    </>
  );
}
