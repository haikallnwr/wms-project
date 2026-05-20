import { useInventoryStore } from "@/store/useInventoryStore";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export const useInventoryFetch = () => {
  const { usedItems, getAllUsedItem, isFetching, fetchError } = useInventoryStore();

  useEffect(() => {
    getAllUsedItem();
  }, [getAllUsedItem]);

  return {
    isFetching,
    fetchError,
    usedItems,
    refetch: () => getAllUsedItem(),
  };
};

export const useInventory = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const router = useRouter();

  const { addUseItem } = useInventoryStore();

  // Lock parent page scroll when form is open
  useEffect(() => {
    document.body.style.overflow = isFormOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isFormOpen]);

  const openForm = () => {
    setIsFormOpen(!isFormOpen);
  };

  const handleCreate = async (data) => {
    setIsLoading(true);

    const result = await addUseItem(data);

    if (result.success) {
      toast.success("Successful", { description: result.message, position: "top-center" });
      router.refresh();
    } else {
      toast.error("Failed", { description: result.error, position: "top-center" });
    }

    setIsLoading(false);

    return result.success;
  };

  return {
    handleCreate,
    openForm,
    isFormOpen,
    isLoading,
  };
};
