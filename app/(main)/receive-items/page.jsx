"use client";

import Link from "next/link";
import { IconPlus } from "@tabler/icons-react";
import { useReceiveItem } from "@/hooks/useReceiveItem";
import ReceiveItemTable from "@/components/table/ReceiveItemTable";

import CreateReceiveItemForm from "@/components/form/receiveItem/CreateReceiveItemForm";

export default function PurchaseOrder() {
  const { openForm, isFormOpen } = useReceiveItem();

  const onClickCreate = () => {
    openForm();
  };

  return (
    <>
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-2 py-8">
        <div className="flex flex-col">
          <h1 className="font-medium text-lg text-zinc-700 dark:text-zinc-200">Receive Items</h1>
          <p className="text-sm">Manage all receive items from purchase order</p>
        </div>
        <Link href="" onClick={onClickCreate} className="flex items-center justify-center gap-2 bg-sky-700 text-zinc-50 px-4 py-3 text-sm font-medium hover:bg-sky-800 rounded-lg">
          <span>
            <IconPlus size={16} />
          </span>
          Create Receive Item
        </Link>
      </div>

      <ReceiveItemTable />

      {/* Form modal */}

      <div className={`fixed top-0 right-0 w-full z-100 transition-all duration-300 ease-in-out origin-bottom ${isFormOpen ? "opacity-100 scale-100 scale-y-100 pointer-events-auto" : "opacity-0 scale-y-0 pointer-events-none"}`}>
        <CreateReceiveItemForm className="h-screen overflow-y-auto" onClick={onClickCreate} />
      </div>
    </>
  );
}
