"use client";
import { useItemFetch, useItem } from "@/hooks/useItem";
import { useState, useRef, useEffect } from "react";
import { IconChevronDown, IconDotsVertical, IconEditCircle, IconEyeSearch, IconLicenseOff, IconTransitionTop } from "@tabler/icons-react";
import CreateItemForm from "../form/CreateItemForm";
import DeactivateConfirmation from "../ui/deactiveConfirmation";
import WarehouseCell from "../ui/warehouseCell";

export default function ItemsTable() {
  const { items, isFetching } = useItemFetch();
  const { handleUpdate, handledeactive, openForm, closeForm, isFormOpen, selectedItem, deactivateConfirm, CloseConfirm, isConfirmDeactive, isLoadingItem } = useItem();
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
      <div className="w-full rounded-xl border overflow-hidden border-zinc-300 mb-28">
        <table className="w-full text-sm ">
          <thead className="border-b border-zinc-300 bg-zinc-50 text-zinc-700">
            <tr className="text-left uppercase">
              <th className="py-4 px-4 font-medium text-center">ID</th>
              <th className="py-4 px-4 font-medium">Name</th>
              <th className="py-4 px-4 font-medium">Product Code</th>
              <th className="py-4 px-4 font-medium">Brand</th>
              <th className="py-4 px-4 font-medium">UOM</th>
              <th className="py-4 px-4 font-medium">Category</th>
              <th className="py-4 px-4 font-medium">Warehouse & Stock</th>
              <th className="py-4 px-4 font-medium">Action</th>
            </tr>
          </thead>

          <tbody>
            {items.map((i, index) => (
              <tr key={i.id} className={`bg-white hover:bg-zinc-100/50 transition-colors text-left border-b border-zinc-200 `}>
                <td className={`py-3 px-4 text-center`}>{i.id}</td>
                <td className="py-3 px-4">{i.item_name}</td>
                <td className="py-3 px-4 font-medium">
                  <span className="font-mono text-xs bg-zinc-100 border border-zinc-200 text-zinc-500 px-2 py-1 rounded">{i.sku}</span>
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
                <td className={`py-3 px-4 relative`} ref={activeAction === i.id ? dropdownRef : null}>
                  <button onClick={() => setActiveAction(activeAction === i.id ? null : i.id)} className=" py-1 px-2 text-sm text-zinc-500 bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 transition-colors rounded-lg flex items-center gap-2 cursor-pointer">
                    Action
                    <IconChevronDown size={12} />
                  </button>

                  <ul className={`absolute ${index === items.length - 1 ? "bottom-17 origin-bottom" : "origin-top"} right-7  w-max rounded-md mt-1 border border-zinc-400/25 bg-white overflow-hidden z-10 text-sm transition-all duration-200 ease-in-out ${activeAction === i.id ? "opacity-100 scale-100 translate-y-0 visible" : "opacity-0 scale-95 -translate-y-2 invisible"}`}>
                    <li className="px-4 py-2 hover:bg-zinc-200">
                      <button onClick={() => setActiveAction(null)} className="w-full text-left flex items-center gap-1 cursor-pointer">
                        <IconEyeSearch size={16} />
                        See Detail
                      </button>
                    </li>
                    <li className="px-4 py-2 hover:bg-zinc-200">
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
                    <li className="px-4 py-2 hover:bg-zinc-200">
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
            ))}
          </tbody>
        </table>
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
    </>
  );
}
