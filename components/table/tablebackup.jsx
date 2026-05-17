"use client";
import { useItemFetch, useItem } from "@/hooks/useItem";
import { useState, useRef, useEffect } from "react";
import { IconEditCircle, IconEyeSearch, IconLicenseOff } from "@tabler/icons-react";
import CreateItemForm from "../form/CreateItemForm";
import DeactivateConfirmation from "../ui/deactiveConfirmation";

export default function ItemsTable() {
  const { items, isFetching } = useItemFetch();
  const { handleUpdate, handledeactive, openForm, closeForm, isFormOpen, selectedItem, deactivateConfirm, CloseConfirm, isConfirmDeactive, isLoadingItem } = useItem();

  const dropdownRef = useRef(null);

  return (
    <>
      <div className="w-full rounded-xl border overflow-hidden border-zinc-200 mb-28">
        <table className="w-full text-sm ">
          <thead className="border-b border-zinc-200/75 bg-zinc-50 text-zinc-700">
            <tr className="text-left uppercase">
              <th className="py-4 px-4 font-medium text-center">ID</th>
              <th className="py-4 px-4 font-medium">Name</th>
              <th className="py-4 px-4 font-medium">Product Code</th>
              <th className="py-4 px-4 font-medium">Brand</th>
              <th className="py-4 px-4 font-medium">UOM</th>
              <th className="py-4 px-4 font-medium">Category</th>
              <th className="py-4 px-4 font-medium">Warehouse</th>
              <th className="py-4 px-4 font-medium ">Action</th>
            </tr>
          </thead>

          <tbody>
            {items.map((i, index) => (
              <tr key={i.id} className={`bg-white hover:bg-zinc-50 transition-colors text-left border-b border-zinc-200/75 `}>
                <td className={`py-3 px-4 text-center text-zinc-500`}>{i.id}</td>
                <td className="py-3 px-4 font-medium text-zinc-800">{i.item_name}</td>
                <td className="py-3 px-4">
                  <span className="font-mono text-xs bg-zinc-100 border border-zinc-200 text-zinc-500 px-2 py-1 rounded">{i.sku}</span>
                </td>
                <td className="py-3 px-4 text-zinc-600">{i.item_brand}</td>
                <td className="py-3 px-4 text-zinc-600">{i.uom}</td>
                <td className="py-3 px-4 text-zinc-600">{i.category_name}</td>
                <td className="py-3 px-4 text-start space-y-1">
                  {i.warehouses.map((w, index) => (
                    <p key={index} className="p-2 bg-sky-50 text-sky-800 border border-sky-100 w-max rounded-lg text-xs">
                      {w.warehouse_name}
                    </p>
                  ))}
                </td>

                {/* Action */}
                <td className={`py-3 px-4 `}>
                  <div className="flex items-center gap-1">
                    {/* See Detail */}
                    <div className="relative group">
                      <button onClick={() => {}} className="p-2 rounded-lg text-zinc-500 bg-zinc-100 hover:bg-sky-700 hover:text-white  transition-colors">
                        <IconEyeSearch size={16} />
                      </button>
                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-1 text-xs bg-zinc-800 text-white rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">See Detail</span>
                    </div>

                    {/* Update */}
                    <div className="relative group">
                      <button onClick={() => openForm(i)} className="p-2 rounded-lg text-zinc-500 bg-zinc-100 hover:bg-emerald-700 hover:text-white  transition-colors">
                        <IconEditCircle size={16} />
                      </button>
                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-1 text-xs bg-zinc-800 text-white rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">Update</span>
                    </div>

                    {/* Deactivate */}
                    <div className="relative group">
                      <button onClick={() => deactivateConfirm(i)} className="p-2 rounded-lg text-zinc-500 bg-zinc-100 hover:bg-red-700 hover:text-white transition-colors">
                        <IconLicenseOff size={16} />
                      </button>
                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-1 text-xs bg-zinc-800 text-white rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">Deactivate</span>
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isConfirmDeactive && (
        <div className="fixed inset-0 bg-zinc-400/20 z-50 flex items-center justify-center">
          <DeactivateConfirmation title="Deactivate Item" message={`Are you sure want to deactivate "${selectedItem?.item_name}"?`} onCancel={CloseConfirm} onDeactivate={() => handledeactive(selectedItem?.id)} />
        </div>
      )}

      {isFormOpen && <div className="fixed inset-0 bg-zinc-400/20 backdrop-blur-xs z-40" />}

      <div className={`fixed top-0 bottom-0 right-0 w-full lg:w-1/2 z-50 transition-all duration-300 ease-in-out ${isFormOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full"}`}>
        <CreateItemForm className="h-full overflow-y-auto" onClick={closeForm} mode={selectedItem ? "update" : "create"} item={selectedItem} handleUpdate={handleUpdate} isLoading={isLoadingItem} />
      </div>
    </>
  );
}
