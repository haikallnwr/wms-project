"use client";
import { useCategoryFetch, useCategory } from "@/hooks/useCategory";
import { useState } from "react";
import { IconEditCircle } from "@tabler/icons-react";
import RegisterCategoryForm from "../form/RegisterCategoryForm";

export default function CategoryTable() {
  const { category, isLoading: isFetching } = useCategoryFetch();
  const { handleUpdate, openForm, closeForm, isFormOpen, isLoading: isSubmitting, selectedCategory, setSelectedCategory } = useCategory();
  const [selectedCat, setSelectedCat] = useState(null);

  const handleOpenUpdateForm = (cat) => {
    setSelectedCat(cat);
    openForm();
  };

  const handleCloseForm = () => {
    setSelectedCat(null);
    closeForm();
  };

  return (
    <>
      <div className="w-full rounded-xl border overflow-hidden border-zinc-300 dark:border-zinc-700 mb-16">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[500px]">
            <thead className="border-b border-zinc-300 dark:border-zinc-700 bg-zinc-50 text-zinc-700 dark:text-zinc-200 dark:bg-zinc-800">
              <tr className="text-left uppercase">
                <th className="py-6 px-6 font-medium">Category Name</th>
                <th className="py-6 px-4 font-medium">Description</th>
                <th className="py-6 px-4 font-medium">Action</th>
              </tr>
            </thead>

            <tbody>
              {isFetching ? (
                <tr>
                  <td colSpan="3" className="text-center py-8 text-zinc-500">
                    Loading categories...
                  </td>
                </tr>
              ) : category?.length === 0 ? (
                <tr>
                  <td colSpan="3" className="text-center py-8 text-zinc-500">
                    No categories found.
                  </td>
                </tr>
              ) : (
                category?.map((c) => (
                  <tr key={c.id} className="bg-zinc-50 dark:bg-zinc-800 hover:bg-zinc-100/50 dark:hover:bg-zinc-600/25 transition-colors text-left border-b border-zinc-200 dark:border-zinc-700/50">
                    <td className="py-3 px-6 font-medium text-zinc-800 dark:text-zinc-200">
                      {c.category_name}
                    </td>
                    <td className="py-3 px-4 text-zinc-600 dark:text-zinc-400 max-w-xs truncate">
                      {c.description || "-"}
                    </td>
                    <td className="py-3 px-4">
                      <button 
                        onClick={() => handleOpenUpdateForm(c)} 
                        className="py-1 px-2 text-sm text-zinc-500 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-700/50 dark:text-zinc-300 dark:hover:bg-zinc-700 border border-zinc-300 dark:border-zinc-600 transition-colors rounded-lg flex items-center gap-2 cursor-pointer w-max"
                      >
                        <IconEditCircle size={16} />
                        Update
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Form Update */}
      {isFormOpen && selectedCat && (
        <>
          <div className="fixed top-0 left-0 right-0 bottom-0 bg-zinc-400/20 backdrop-blur-xs z-100" />
          <div className={`fixed top-0 bottom-0 right-0 w-full lg:w-1/2 z-100 transition-all duration-300 ease-in-out origin-right ${isFormOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full"}`}>
            <RegisterCategoryForm 
              className="h-full overflow-y-auto" 
              onClick={handleCloseForm} 
              mode="update" 
              category={selectedCat} 
              handleUpdate={handleUpdate} 
              isLoading={isSubmitting} 
            />
          </div>
        </>
      )}
    </>
  );
}