"use client";

import Link from "next/link";
import { IconPlus } from "@tabler/icons-react";
import { usePurchaseOrder } from "@/hooks/usePurchaseOrder";
import CreatePurchaseOrderForm from "@/components/form/purchaseOrder/CreatePurchaseOrderForm";
import PurchaseOrderTable from "@/components/table/PurchaseOrderTable";

export default function PurchaseOrder() {
  const { openForm, isFormOpen, closeForm } = usePurchaseOrder();

  const onClickCreate = () => {
    openForm();
  };

  return (
    <>
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-2 py-8">
        <div className="flex flex-col">
          <h1 className="font-medium text-lg text-zinc-700 dark:text-zinc-200">Purchase Order</h1>
          <p className="text-sm">Manage all purchase orders to suppliers</p>
        </div>
        <Link href="" onClick={onClickCreate} className="flex items-center justify-center gap-2 bg-sky-700 text-zinc-50 px-4 py-3 text-sm rounded-lg">
          <span>
            <IconPlus size={16} />
          </span>
          Create Purchasae Order
        </Link>
      </div>

      <PurchaseOrderTable />

      {/* Form modal */}
      <div>
        <div className={`fixed top-0 right-0 w-full overflow-x-hidden z-100 transition-all duration-300 ease-in-out origin-bottom ${isFormOpen ? "scale-y-100 pointer-events-auto" : "scale-y-0 pointer-events-none"}`}>
          <CreatePurchaseOrderForm className="h-screen overflow-y-auto" onClick={onClickCreate} />
        </div>
      </div>
    </>
  );
}
