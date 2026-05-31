"use client";

import Link from "next/link";
import { IconPlus } from "@tabler/icons-react";
import { usePurchaseOrder, usePurchaseOrderFetch } from "@/hooks/usePurchaseOrder";
import CreatePurchaseOrderForm from "@/components/form/purchaseOrder/CreatePurchaseOrderForm";
import PurchaseOrderTable from "@/components/table/PurchaseOrderTable";
import SearchInput from "@/components/ui/searchInput";
import Pagination from "@/components/ui/pagination";

export default function PurchaseOrderPage() {
  const { openForm, isFormOpen } = usePurchaseOrder();
  const { pagination, search, setSearch, setPage } = usePurchaseOrderFetch();

  const onClickCreate = () => {
    openForm();
  };

  return (
    <>
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-2 py-8">
        <div className="flex flex-col">
          <h1 className="font-medium text-xl text-zinc-700 dark:text-zinc-200">Purchase Order</h1>
          <p className="text-md">Manage all purchase orders to suppliers</p>
        </div>
        <Link href="" onClick={onClickCreate} className="flex items-center justify-center gap-2 bg-sky-700 text-zinc-50 px-4 py-3 text-sm font-medium hover:bg-sky-800 transition-colors duration-200 rounded-lg">
          <span>
            <IconPlus size={16} />
          </span>
          Create Purchasae Order
        </Link>
      </div>

      <div className="flex gap-4 mb-4 items-start">
        <SearchInput placeholder="Search Purchase Order..." className="w-full md:w-1/3" value={search} onChange={setSearch} onClear={() => setSearch("")} />
      </div>

      <PurchaseOrderTable />

      {pagination?.total_page > 0 && (
        <div className="flex flex-col md:flex-row items-center md:justify-between gap-3 mt-4 mb-12">
          <div className="text-sm text-zinc-700 dark:text-zinc-200">
            Showing {(pagination.current_page - 1) * (pagination.per_page || 10) + 1}-{Math.min(pagination.current_page * (pagination.per_page || 10), pagination.total_data)} of {pagination.total_data} results
          </div>
          <Pagination totalPage={pagination.total_page} currentPage={pagination.current_page} onPageChange={setPage} />
        </div>
      )}

      {/* Form modal */}
      <div>
        <div className={`fixed top-0 right-0 w-full overflow-x-hidden z-100 transition-all duration-300 ease-in-out origin-bottom ${isFormOpen ? "scale-y-100 pointer-events-auto" : "scale-y-0 pointer-events-none"}`}>
          <CreatePurchaseOrderForm className="h-screen overflow-y-auto" onClick={onClickCreate} />
        </div>
      </div>
    </>
  );
}
