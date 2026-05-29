"use client";

import Link from "next/link";
import { IconPlus } from "@tabler/icons-react";
import { useWarehouse } from "@/hooks/useWarehouse";
import RegisterWarehouseForm from "@/components/form/RegisterWarehouseForm";
import WarehouseCard from "@/components/WarehouseCard";

export default function WarehouseManagement() {
  const { isFormOpen, closeForm, openForm, handleCreate, isLoading } = useWarehouse();

  const onClickCreate = () => {
    openForm();
  };

  return (
    <div className="relative">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-2 py-8">
        <div className="flex flex-col">
          <h1 className="font-medium text-xl text-zinc-700 dark:text-zinc-200">Warehouse Management</h1>
          <p className="text-md">Manage all warehouses</p>
        </div>

        <Link href="" onClick={onClickCreate} className="flex items-center justify-center gap-2 bg-sky-700 text-zinc-50 px-4 py-3 text-sm font-medium rounded-lg hover:bg-sky-800 transition-colors duration-200">
          <span>
            <IconPlus size={16} />
          </span>
          Register Warehouse
        </Link>
      </div>

      <WarehouseCard />

      {/* Form modal */}

      {isFormOpen && <div className="fixed top-0 left-0 right-0 bottom-0 bg-zinc-400/20 backdrop-blur-xs z-100" />}

      <div className={`fixed top-0 bottom-0 right-0 w-full lg:w-1/2 z-100 transition-all duration-300 ease-in-out origin-right ${isFormOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full"}`}>
        <RegisterWarehouseForm className="h-full overflow-y-auto" onClick={closeForm} handleCreate={handleCreate} isLoading={isLoading} />
      </div>
    </div>
  );
}
