import { useItemStore } from "@/store/useItemStore";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export const useItemFetch = (id = null) => {
  const { items, itemDetail, getAllItem, getItemDetail, isFetching, fetchError } = useItemStore();

  useEffect(() => {
    if (id) {
      getItemDetail(id);
    } else {
      getAllItem();
    }
  }, [id, getAllItem, getItemDetail]);

  return {
    isLoading: isFetching,
    errorMsg: fetchError,
    items,
    itemDetail,
    refetch: () => (id ? getItemDetail(id) : getAllItem()),
  };
};

export const useItemByWarehouse = (warehouseId = null) => {
  const { itemByWarehouse, getItemByWarehouse, isFetching, fetchError } = useItemStore();

  useEffect(() => {
    if (warehouseId) {
      getItemByWarehouse(warehouseId);
    }
  }, [warehouseId, getItemByWarehouse]);

  return {
    isLoading: isFetching,
    errorMsg: fetchError,
    itemByWarehouse,
    refetch: () => getItemByWarehouse(warehouseId),
  };
};

export const useItem = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const router = useRouter();

  const { createItem, updateItem } = useItemStore();

  const openForm = () => {
    setIsFormOpen(!isFormOpen);
  };

  const handleCreate = async (data) => {
    setIsLoading(true);

    const result = await createItem(data);

    if (result.success) {
      toast.success("Successful", { description: "Item successfuly created", position: "top-center" });
      router.refresh();
    } else {
      toast.error("Failed", { description: result.error || "Failed to create item", position: "top-center" });
    }

    setIsLoading(false);

    return result.success;
  };

  const handleUpdate = async (id, data) => {
    setIsLoading(true);

    const result = await updateItem(id, data);

    if (result.success) {
      toast.success("Successful", { description: "Item successfuly updated", position: "top-center" });
      router.refresh();
    } else {
      toast.error("Failed", { description: result.error || "Failed to update item", position: "top-center" });
    }

    setIsLoading(false);

    return result.success;
  };

  return {
    handleCreate,
    handleUpdate,
    openForm,
    isFormOpen,
    isLoading,
  };
};
