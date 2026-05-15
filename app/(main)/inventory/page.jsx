"use client";

import Link from "next/link";
import { IconPlus } from "@tabler/icons-react";
import { useItem } from "@/hooks/useItem";
import AddUsedItemForm from "@/components/form/AddUsedItemForm";

export default function Items() {
  const { openForm, isFormOpen } = useItem();

  const onClickCreate = () => {
    openForm();
  };

  return (
    <div className="">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-2 py-8">
        <h1 className="font-medium text-lg text-zinc-700 dark:text-zinc-200">Inventory Adjustment</h1>
        <Link href="" onClick={onClickCreate} className="flex items-center justify-center gap-2 bg-sky-700 text-zinc-50 px-4 py-3 text-sm rounded-lg">
          <span>
            <IconPlus size={16} />
          </span>
          Add Used Item
        </Link>
      </div>

      {/* Form modal */}
      <div className="">
        {isFormOpen && <div className="fixed top-0 left-0 right-0 bottom-0 bg-zinc-400/20 backdrop-blur-xs z-40" />}

        {/* <div className={`absolute top-17.5 md:top-39 xl:top-34 right-0 w-full lg:w-1/2 z-50 transition-all duration-300 ease-in-out origin-right ${isFormOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full"}`}> */}
        <div className={`absolute top-17.5 md:top-39 xl:top-34 right-0 w-full lg:w-1/2 z-50 transition-all duration-300 ease-in-out origin-right ${isFormOpen ? "opacity-100 scale-x-100 pointer-events-auto" : "opacity-0 scale-x-0  pointer-events-none"}`}>
          <AddUsedItemForm className="h-screen overflow-y-auto" onClick={onClickCreate} />
        </div>
      </div>
    </div>
  );
}
