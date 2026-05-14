"use client";

import Link from "next/link";
import { IconPlus } from "@tabler/icons-react";
import { useWarehouse } from "@/hooks/useWarehouse";
import RegisterWarehouseForm from "@/components/form/RegisterWarehouseForm";
export default function WarehouseManagement() {
  const { openForm, isFormOpen } = useWarehouse();

  const onClickCreate = () => {
    openForm();
  };

  return (
    <>
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-2 py-8">
        <h1 className="font-medium text-lg text-zinc-700 dark:text-zinc-200">Warehouse Management</h1>
        <Link href="" onClick={onClickCreate} className="flex items-center justify-center gap-2 bg-sky-700 text-zinc-50 px-4 py-3 text-sm rounded-lg">
          <span>
            <IconPlus size={16} />
          </span>
          Register Warehouse
        </Link>
      </div>

      <h1 className="text-center mt-24">table/card warehouse - soon</h1>

      {/* Form modal */}
      <div>
        {isFormOpen && <div className="fixed top-0 left-0 right-0 bottom-0 bg-zinc-400/20 backdrop-blur-xs z-40" />}

        <div className={`absolute top-13.5 md:top-35 xl:top-30 right-0 lg:w-1/2 z-50 transition-all duration-300 ease-in-out origin-top ${isFormOpen ? "opacity-100 scale-100 translate-x-0" : "opacity-0 scale-100 translate-x-full"}`}>
          <RegisterWarehouseForm className="h-screen overflow-y-auto" onClick={onClickCreate} />
        </div>
      </div>
    </>
  );
}
