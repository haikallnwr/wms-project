"use client";
import { useItemStore } from "@/store/useItemStore";
import { useItem, useItemFetch } from "@/hooks/useItem";
import { useState, useRef, useEffect } from "react";
import { IconChevronDown, IconDotsVertical, IconEditCircle, IconEyeSearch, IconLicenseOff, IconTransitionTop } from "@tabler/icons-react";
import CreateItemForm from "../form/CreateItemForm";
import DeactivateConfirmation from "../ui/deactiveConfirmation";
import WarehouseCell from "../ui/warehouseCell";
import ItemDetail from "../ItemDetail";
import ItemsTableSkeleton from "../skeleton/ItemsTableSkeleton";
import StatusBadge from "../ui/statusBadge";

export default function ItemsTable() {
  const { items } = useItemFetch();
  const { showSkeleton } = useItemFetch();

  const { handleUpdate, handledeactive, openForm, closeForm, isFormOpen, selectedItem, deactivateConfirm, CloseConfirm, isConfirmDeactive, isLoadingItem, seeDetail, openDetailItem, closeDetailItem } = useItem();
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
                <th className="py-6 px-8 font-medium">Name</th>
                <th className="py-6 px-4 font-medium">Product Code</th>
                <th className="py-6 px-4 font-medium">Brand</th>
                <th className="py-6 px-4 font-medium">UOM</th>
                <th className="py-6 px-4 font-medium">Category</th>
                <th className="py-6 px-4 font-medium">Warehouse & Stock</th>
                <th className="py-6 px-4 font-medium">Status</th>
                <th className="py-6 px-4 font-medium">Action</th>
              </tr>
            </thead>

            <tbody>
              {showSkeleton ? (
                <ItemsTableSkeleton />
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-zinc-500">
                    No items found.
                  </td>
                </tr>
              ) : (
                items.map((i, index) => (
                  <tr key={i.id} className={`bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100/50 dark:hover:bg-zinc-600/25 transition-colors text-left border-b border-zinc-200 dark:border-zinc-700/50 `}>
                    <td className="py-3 px-8">{i.item_name}</td>
                    <td className="py-3 px-4 font-medium">
                      <span className="font-mono text-xs bg-zinc-100 dark:bg-zinc-700/50 border border-zinc-200 dark:border-zinc-600 text-zinc-500 dark:text-zinc-300 px-2 py-1 rounded">{i.sku}</span>
                    </td>
                    <td className="py-3 px-4">{i.item_brand}</td>
                    <td className="py-3 px-4">{i.uom}</td>
                    <td className="py-3 px-4">{i.category_name}</td>
                    <td className="py-3 px-4 text-start space-y-1">
                      {/* {i.warehouses.map((w, index) => (
                      <p key={index} className="p-2 bg-sky-50 text-sky-800 border border-sky-100 w-max rounded-lg ">
                        {w.warehouse_name}
                      </p>
                    ))} */}
                      <WarehouseCell warehouses={i.warehouses} />
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge
                        config={{
                          color: i.isActive ? "emerald" : "rose",
                          label: i.isActive ? "Active" : "Deactive",
                        }}
                      />
                    </td>
                    <td className={`py-3 px-4 relative`} ref={activeAction === i.id ? dropdownRef : null}>
                      <button onClick={() => setActiveAction(activeAction === i.id ? null : i.id)} className=" py-1 px-2 text-sm text-zinc-500 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-700/50 dark:text-zinc-300  dark:hover:bg-zinc-700 border border-zinc-300 dark:border-zinc-600 transition-colors rounded-lg flex items-center gap-2 cursor-pointer">
                        Action
                        <IconChevronDown size={12} />
                      </button>

                      <ul
                        className={`absolute ${index === items.length - 1 || index === items.length - 2 ? "bottom-11 origin-bottom" : "origin-top"} right-7  w-max rounded-md mt-1 border border-zinc-400/25 bg-white dark:bg-zinc-800 dark:border-zinc-600/25 overflow-hidden z-10 text-sm transition-all duration-200 ease-in-out ${activeAction === i.id ? "opacity-100 scale-100 translate-y-0 visible" : "opacity-0 scale-95 -translate-y-2 invisible"}`}
                      >
                        <li className="px-4 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-700/25">
                          <button
                            onClick={() => {
                              setActiveAction(null);
                              openDetailItem(i);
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
                              openForm(i);
                            }}
                            className="w-full text-left flex items-center gap-1 cursor-pointer"
                          >
                            <IconEditCircle size={16} />
                            Update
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
                            Deactive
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

      {isConfirmDeactive && (
        <div className="fixed inset-0 bg-zinc-400/20  z-50 flex items-center justify-center">
          <DeactivateConfirmation title="Deactivate Item" message={`Are you sure want to deactivate "${selectedItem?.item_name}"?`} onCancel={CloseConfirm} onDeactivate={() => handledeactive(selectedItem?.id)} />
        </div>
      )}

      {isFormOpen && <div className="fixed top-0 left-0 right-0 bottom-0 bg-zinc-400/20 backdrop-blur-xs z-100" />}

      <div className={`fixed top-0 bottom-0 right-0 w-full lg:w-1/2 z-100 transition-all duration-300 ease-in-out origin-right ${isFormOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full"}`}>
        <CreateItemForm className="h-full overflow-y-auto" onClick={closeForm} mode={selectedItem ? "update" : "create"} item={selectedItem} handleUpdate={handleUpdate} isLoading={isLoadingItem} />
      </div>

      <div className={`fixed top-0 right-0 w-full overflow-x-hidden z-100 transition-all duration-300 ease-in-out origin-bottom ${seeDetail ? "scale-y-100 pointer-events-auto" : "scale-y-0 pointer-events-none"}`}>
        <ItemDetail className="h-screen overflow-y-auto" onClick={closeDetailItem} item={selectedItem} />
      </div>
    </>
  );
}
