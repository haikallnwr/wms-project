"use client";

import Link from "next/link";
import { IconPlus } from "@tabler/icons-react";
import { usePurchaseOrder } from "@/hooks/usePurchaseOrder";
import CreatePurchaseOrderForm from "@/components/form/purchaseOrder/CreatePurchaseOrderForm";

export default function PurchaseOrder() {
  const { openForm, isFormOpen } = usePurchaseOrder();

  const onClickCreate = () => {
    openForm();
  };

  return (
    <>
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-2 py-8">
        <h1 className="font-medium text-lg text-zinc-700 dark:text-zinc-200">Purchase Order</h1>
        <Link href="" onClick={onClickCreate} className="flex items-center justify-center gap-2 bg-sky-700 text-zinc-50 px-4 py-3 text-sm rounded-lg">
          <span>
            <IconPlus size={16} />
          </span>
          Create Purchasae Order
        </Link>
      </div>

      {/* Form modal */}
      <div>
        {isFormOpen && <div className="fixed top-0 left-0 right-0 bottom-0 bg-transparent z-40" />}

        <div className={`absolute top-13.5 md:top-35 xl:top-30 right-0 w-full overflow-x-hidden z-50 transition-all duration-300 ease-in-out origin-top ${isFormOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-100 translate-y-full"}`}>
          <CreatePurchaseOrderForm className="h-screen overflow-y-auto" onClick={onClickCreate} />
        </div>
      </div>
    </>
  );
}
