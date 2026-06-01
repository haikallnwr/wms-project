"use client";

import Link from "next/link";
import { IconPlus } from "@tabler/icons-react";
import { useItem, useItemFetch } from "@/hooks/useItem";
import CreateItemForm from "@/components/form/CreateItemForm";
import ItemsTable from "@/components/table/ItemsTable";
import SearchInput from "@/components/ui/searchInput";
import Pagination from "@/components/ui/pagination";
import SelectFilter from "@/components/ui/selectFilter";

const statusOptions = [
  { value: "", label: "All Status" },
  { value: "true", label: "Active" },
  { value: "false", label: "Deactive" },
];
export default function ItemsPage() {
  const { pagination, search, setSearch, setPage, status, setStatus } = useItemFetch();
  const { openForm, closeForm, isFormOpen, handleCreate, isLoadingItem } = useItem();

  const onClickCreate = () => {
    openForm();
  };

  return (
    <div className="relative">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-2 py-8">
        <div className="flex flex-col">
          <h1 className="font-medium text-xl text-zinc-700 dark:text-zinc-200">Items</h1>
          <p className="text-md">Manage all item in warehouse</p>
        </div>

        <button onClick={onClickCreate} className="flex items-center justify-center gap-2 bg-sky-700 text-zinc-50 px-4 py-3 text-sm font-medium hover:bg-sky-800 transition-colors duration-200 rounded-lg cursor-pointer">
          <span>
            <IconPlus size={16} />
          </span>
          Create Item
        </button>
      </div>

      <div className="flex gap-4 mb-4 items-start">
        <SearchInput placeholder="Search item..." className="w-full md:w-1/3" value={search} onChange={setSearch} onClear={() => setSearch("")} />

        <SelectFilter name="status-filter" options={statusOptions} value={status} onChange={setStatus} placeholder="Filter Status" />
      </div>

      <ItemsTable />

      {pagination?.total_page > 0 && (
        <div className="flex flex-col md:flex-row items-center md:justify-between gap-3 mt-4 mb-12">
          <div className="text-sm text-zinc-700 dark:text-zinc-200">
            Showing {(pagination.current_page - 1) * (pagination.per_page || 10) + 1}-{Math.min(pagination.current_page * (pagination.per_page || 10), pagination.total_data)} of {pagination.total_data} results
          </div>
          <Pagination totalPage={pagination.total_page} currentPage={pagination.current_page} onPageChange={setPage} />
        </div>
      )}

      {/* Form modal */}

      {isFormOpen && <div className="fixed top-0 left-0 right-0 bottom-0 bg-zinc-400/20 backdrop-blur-xs z-100" />}

      <div className={`fixed top-0 bottom-0 right-0 w-full lg:w-1/2 z-100 transition-all duration-300 ease-in-out origin-right ${isFormOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full"}`}>
        <CreateItemForm className="h-full overflow-y-auto" onClick={closeForm} handleCreate={handleCreate} isLoading={isLoadingItem} />
      </div>
    </div>
  );
}
