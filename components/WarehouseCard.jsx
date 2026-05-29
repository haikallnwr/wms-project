"use client";
import { useWarehouseFetch, useWarehouse } from "@/hooks/useWarehouse";
import { useState, useRef, useEffect } from "react";
import { IconBuildingWarehouse, IconMapPin, IconMailbox, IconEditCircle, IconEyeSearch, IconDotsVertical, IconLoader } from "@tabler/icons-react";
import RegisterWarehouseForm from "./form/RegisterWarehouseForm";
import WarehouseDetail from "./WarehouseDetail";

export default function WarehouseCard() {
  const { warehouses, isLoading } = useWarehouseFetch();
  const { handleUpdate, openForm, closeForm, isFormOpen, isDetailOpen, openDetail, closeDetail, selectedWarehouse, isLoading: isSubmitting } = useWarehouse();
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
      {isLoading ? (
        <div className="flex justify-center py-16 mb-16">
          <IconLoader className="animate-spin text-zinc-400" size={28} />
        </div>
      ) : !warehouses || warehouses.length === 0 ? (
        <div className="py-8 text-center text-zinc-500 mb-16">No warehouses found.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {warehouses.map((w) => (
          <div key={w.id} className="group rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100/50 dark:hover:bg-zinc-700/25 transition-all duration-200">
            <div className="flex items-start justify-between px-5 pt-5 pb-3">
              <div className="relative flex flex-col gap-2 w-full">
                <div className="">
                  <div className="absolute w-2 h-3 bg-sky-700 -mt-2 -ml-7 -z-10"></div>
                  <div className="absolute w-2 h-2 bg-sky-900 -mt-3 -ml-7 -z-10 rounded-l-lg"></div>
                  <h3 className="absolute font-medium -ml-7 px-4 py-2 -mt-1 bg-sky-700 text-white rounded-lg text-sm max-w-full min-w-45">{w.name}</h3>
                </div>
              </div>

              <div className="relative" ref={activeAction === w.id ? dropdownRef : null}>
                <button onClick={() => setActiveAction(activeAction === w.id ? null : w.id)} className="p-1.5 text-zinc-600 dark:text-zinc-500 hover:text-zinc-600 dark:hover:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-md transition-colors cursor-pointer">
                  <IconDotsVertical size={16} />
                </button>

                <ul className={`absolute right-0 top-9 w-max rounded-md border border-zinc-300 bg-white dark:bg-zinc-800 dark:border-zinc-600/25 overflow-hidden z-10 text-sm transition-all duration-200 ease-in-out origin-top-right ${activeAction === w.id ? "opacity-100 scale-100 translate-y-0 visible" : "opacity-0 scale-95 -translate-y-2 invisible"}`}>
                  <li className="px-4 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-700/25">
                    <button
                      onClick={() => {
                        setActiveAction(null);
                        openDetail(w);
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
                        openForm(w);
                      }}
                      className="w-full text-left flex items-center gap-1 cursor-pointer"
                    >
                      <IconEditCircle size={16} />
                      Update
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            <hr className="border-zinc-300 dark:border-zinc-700/50" />

            <div className="px-5 py-4 space-y-3">
              {w.description && <p className="text-sm text-zinc-600 dark:text-zinc-500 line-clamp-2">{w.description}</p>}

              <div className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-500">
                <IconMapPin size={15} className="mt-0.5 shrink-0 text-zinc-600 dark:text-zinc-500" />
                <span className="line-clamp-2">{w.address}</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                  <span>{w.city}</span>
                </div>
                <span className="font-mono text-xs bg-zinc-100 dark:bg-zinc-700/50 border border-zinc-200 dark:border-zinc-600 text-zinc-500 dark:text-zinc-300 px-2 py-0.5 rounded flex items-center gap-1">
                  <IconMailbox size={12} />
                  {w.postal_code}
                </span>
              </div>
            </div>
          </div>
        ))}
        </div>
      )}

      {isFormOpen && <div className="fixed top-0 left-0 right-0 bottom-0 bg-zinc-400/20 backdrop-blur-xs z-100" />}

      <div className={`fixed top-0 bottom-0 right-0 w-full lg:w-1/2 z-100 transition-all duration-300 ease-in-out origin-right ${isFormOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full"}`}>
        <RegisterWarehouseForm className="h-full overflow-y-auto" onClick={closeForm} mode={selectedWarehouse ? "update" : "create"} warehouse={selectedWarehouse} handleUpdate={handleUpdate} isLoading={isSubmitting} />
      </div>

      <div className={`fixed top-0 right-0 w-full overflow-x-hidden z-100 transition-all duration-300 ease-in-out origin-bottom ${isDetailOpen ? "scale-y-100 pointer-events-auto" : "scale-y-0 pointer-events-none"}`}>
        <WarehouseDetail className="h-screen overflow-y-auto" onClick={closeDetail} warehouse={selectedWarehouse} />
      </div>
    </>
  );
}
