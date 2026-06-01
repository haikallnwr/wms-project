"use client";

import Link from "next/link";
import { IconPlus } from "@tabler/icons-react";
import { useReceiveItem, useReceiveItemFetch } from "@/hooks/useReceiveItem";
import ReceiveItemTable from "@/components/table/ReceiveItemTable";
import SearchInput from "@/components/ui/searchInput";
import Pagination from "@/components/ui/pagination";

import CreateReceiveItemForm from "@/components/form/receiveItem/CreateReceiveItemForm";

export default function ReceiveItemPage() {
  const { openForm, isFormOpen } = useReceiveItem();
  const { pagination, search, setSearch, setPage } = useReceiveItemFetch();

  const onClickCreate = () => {
    openForm();
  };

  return (
    <>
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-2 py-8">
        <div className="flex flex-col">
          <h1 className="font-medium text-xl text-zinc-700 dark:text-zinc-200">Receive Items</h1>
          <p className="text-md">Manage all receive items from purchase order</p>
        </div>
        <Link href="" onClick={onClickCreate} className="flex items-center justify-center gap-2 bg-sky-700 text-zinc-50 px-4 py-3 text-sm font-medium hover:bg-sky-800 transition-colors duration-200 rounded-lg">
          <span>
            <IconPlus size={16} />
          </span>
          Create Receive Item
        </Link>
      </div>

      <div className="flex gap-4 mb-4 items-start">
        <SearchInput placeholder="Search Receive Item..." className="w-full md:w-1/3" value={search} onChange={setSearch} onClear={() => setSearch("")} />
      </div>

      <ReceiveItemTable />

      {pagination?.total_page > 0 && (
        <div className="flex flex-col md:flex-row items-center md:justify-between gap-3 mt-4 mb-12">
          <div className="text-sm text-zinc-700 dark:text-zinc-200">
            Showing {(pagination.current_page - 1) * (pagination.per_page || 10) + 1}-{Math.min(pagination.current_page * (pagination.per_page || 10), pagination.total_data)} of {pagination.total_data} results
          </div>
          <Pagination totalPage={pagination.total_page} currentPage={pagination.current_page} onPageChange={setPage} />
        </div>
      )}

      {/* Form modal */}

      <div className={`fixed top-0 right-0 w-full z-100 transition-all duration-300 ease-in-out origin-bottom ${isFormOpen ? "opacity-100 scale-100 scale-y-100 pointer-events-auto" : "opacity-0 scale-y-0 pointer-events-none"}`}>
        <CreateReceiveItemForm className="h-screen overflow-y-auto" onClick={onClickCreate} />
      </div>
    </>
  );
}
