import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useCategoryStore } from "@/store/useCategoryStore";
import { toast } from "sonner";

export const useCategoryFetch = (id = null) => {
  const { category, categoryDetail, getAllCategory, getCategoryDetail, isFetching, fetchError } = useCategoryStore();

  useEffect(() => {
    if (id) {
      getCategoryDetail(id);
    } else {
      getAllCategory();
    }
  }, [id, getAllCategory, getCategoryDetail]);

  return {
    isLoading: isFetching,
    errorMsg: fetchError,
    category,
    categoryDetail,
    refetch: () => (id ? getCategoryDetail(id) : getAllCategory()),
  };
};

export const useCategory = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const router = useRouter();

  const { createCategory, updateCategory } = useCategoryStore();

  // Lock parent page scroll when form is open
  useEffect(() => {
    document.body.style.overflow = isFormOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isFormOpen]);

  const openForm = () => {
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
  };

  const handleCreate = async (data) => {
    setIsLoading(true);

    const result = await createCategory(data);

    if (result.success) {
      toast.success("Successful", { description: "Category successfuly created", position: "top-center" });
      router.refresh();
    } else {
      toast.error("Failed", { description: result.error || "Failed to create category", position: "top-center" });
    }

    setIsLoading(false);

    return result.success;
  };

  const handleUpdate = async (id, data) => {
    setIsLoading(true);

    const result = await updateCategory(id, data);

    if (result.success) {
      toast.success("Successful", { description: "Category successfuly updated", position: "top-center" });
      router.refresh();
    } else {
      toast.error("Failed", { description: result.error || "Failed to update category", position: "top-center" });
    }

    setIsLoading(false);

    return result.success;
  };

  return {
    handleCreate,
    handleUpdate,
    openForm,
    closeForm,
    isFormOpen,
    isLoading,
  };
};
