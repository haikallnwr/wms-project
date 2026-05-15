"use client";

import Link from "next/link";
import { IconPlus } from "@tabler/icons-react";
import { useItem } from "@/hooks/useItem";
import { useCategory, useCategoryFetch } from "@/hooks/useCategory";
import CreateItemForm from "@/components/form/CreateItemForm";
import ItemsTable from "@/components/table/itemsTable";

export default function Items() {
  const { openForm, isFormOpen } = useItem();
  const { handleCreate, handleUpdate } = useCategory();
  const { isLoading, errorMsg, category } = useCategoryFetch();

  const onClickCreate = () => {
    openForm();
  };

  return (
    <div className="relative">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-2 py-8">
        <h1 className="font-medium text-lg text-zinc-700 dark:text-zinc-200">Items</h1>
        <Link href="" onClick={onClickCreate} className="flex items-center justify-center gap-2 bg-sky-700 text-zinc-50 px-4 py-3 text-sm rounded-lg">
          <span>
            <IconPlus size={16} />
          </span>
          Create Item
        </Link>
      </div>

      <div className="flex items-center gap-2">
        {category.length > 0 ? (
          category.map((cat) => (
            <p className="p-2" key={cat.id}>
              {cat.category_name}
            </p>
          ))
        ) : (
          <p className="text-zinc-400">No category available</p>
        )}
      </div>

      <ItemsTable />

      {/* Form modal */}

      {isFormOpen && <div className="fixed top-0 left-0 right-0 bottom-0 bg-zinc-400/20 backdrop-blur-xs z-50" />}

      <div className={`absolute top-0 bottom-0 -right-16 w-full lg:w-1/2 z-50 transition-all duration-300 ease-in-out origin-right ${isFormOpen ? "opacity-100 scale-x-100 pointer-events-auto" : "opacity-0 scale-x-0  pointer-events-none"}`}>
        <CreateItemForm className="h-full overflow-y-auto" onClick={onClickCreate} />
      </div>
    </div>
  );
}
