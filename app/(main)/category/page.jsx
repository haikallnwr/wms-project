"use client";

import Link from "next/link";
import { IconPlus } from "@tabler/icons-react";
import { useCategory } from "@/hooks/useCategory";
import RegisterCategoryForm from "@/components/form/RegisterCategoryForm";
import CategoryTable from "@/components/table/CategoryTable";

export default function CategoryManagement() {
  const { isFormOpen, closeForm, openForm, handleCreate, isLoading } = useCategory();

  const onClickCreate = () => {
    openForm();
  };

  return (
    <div className="relative">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-2 py-8">
        <div className="flex flex-col">
          <h1 className="font-medium text-xl text-zinc-700 dark:text-zinc-200">Category Management</h1>
          <p className="text-md">Manage all item categories</p>
        </div>

        <Link 
          href="" 
          onClick={(e) => { e.preventDefault(); onClickCreate(); }} 
          className="flex items-center justify-center gap-2 bg-sky-700 text-zinc-50 px-4 py-3 text-sm rounded-lg"
        >
          <IconPlus size={16} />
          Register Category
        </Link>
      </div>

      <CategoryTable />
      {isFormOpen && (
        <>
          <div className="fixed top-0 left-0 right-0 bottom-0 bg-zinc-400/20 backdrop-blur-xs z-100" />
          <div className={`fixed top-0 bottom-0 right-0 w-full lg:w-1/2 z-100 transition-all duration-300 ease-in-out origin-right ${isFormOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full"}`}>
            <RegisterCategoryForm 
              className="h-full overflow-y-auto" 
              onClick={closeForm} 
              mode="create" 
              handleCreate={handleCreate} 
              isLoading={isLoading} 
            />
          </div>
        </>
      )}
    </div>
  );
}