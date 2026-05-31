"use client";

import Link from "next/link";
import { IconPlus } from "@tabler/icons-react";
import { useInventory, useInventoryFetch } from "@/hooks/useInventory";
import AddUsedItemForm from "@/components/form/AddUsedItemForm";
import UsedItemTable from "@/components/table/UsedItemTable";
import SearchInput from "@/components/ui/searchInput";
import Pagination from "@/components/ui/pagination";

export default function InventoryAdjustmentPage() {
  const { openForm, isFormOpen } = useInventory();
  const { pagination, search, setSearch, setPage } = useInventoryFetch();

  const onClickCreate = () => {
    openForm();
  };

  return (
    <div className="">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-2 py-8">
        <div className="flex flex-col">
          <h1 className="font-medium text-xl text-zinc-700 dark:text-zinc-200">Inventory Adjustment</h1>
          <p className="text-md">Manage all used item from stock</p>
        </div>
        <Link href="" onClick={onClickCreate} className="flex items-center justify-center gap-2 bg-sky-700 text-zinc-50 px-4 py-3 text-sm font-medium hover:bg-sky-800 transition-colors duration-200 rounded-lg">
          <span>
            <IconPlus size={16} />
          </span>
          Add Used Item
        </Link>
      </div>

      <div className="flex gap-4 mb-4 items-start">
        <SearchInput placeholder="Search Used Item..." className="w-full md:w-1/3" value={search} onChange={setSearch} onClear={() => setSearch("")} />
      </div>

      <UsedItemTable />

      {pagination?.total_page > 0 && (
        <div className="flex flex-col md:flex-row items-center md:justify-between gap-3 mt-4 mb-12">
          <div className="text-sm text-zinc-700 dark:text-zinc-200">
            Showing {(pagination.current_page - 1) * (pagination.per_page || 10) + 1}-{Math.min(pagination.current_page * (pagination.per_page || 10), pagination.total_data)} of {pagination.total_data} results
          </div>
          <Pagination totalPage={pagination.total_page} currentPage={pagination.current_page} onPageChange={setPage} />
        </div>
      )}

      {/* Form modal */}
      <div className="">
        {isFormOpen && <div className="fixed top-0 left-0 right-0 bottom-0 bg-zinc-400/20 backdrop-blur-xs z-100" />}

        <div className={`fixed top-0 right-0 w-full lg:w-1/2 z-100 transition-all duration-300 ease-in-out origin-right ${isFormOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full"}`}>
          <AddUsedItemForm className="h-screen overflow-y-auto" onClick={onClickCreate} />
        </div>
      </div>
    </div>
  );
}
