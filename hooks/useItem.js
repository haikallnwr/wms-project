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
    isFetching,
    fetchError,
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
  const [isLoadingItem, setIsLoadingItem] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isConfirmDeactive, setIsConfirmDeactive] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [seeDetail, setSeeDetail] = useState(false);
  const router = useRouter();

  // Lock parent page scroll when item detail or form is open
  useEffect(() => {
    document.body.style.overflow = seeDetail || isFormOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [seeDetail, isFormOpen]);

  const { createItem, updateItem, deactiveItem } = useItemStore();

  const openDetailItem = (item) => {
    setSelectedItem(item);
    setSeeDetail(true);
  };

  const closeDetailItem = () => {
    setSelectedItem(null);
    setSeeDetail(false);
  };

  const deactivateConfirm = (item) => {
    setSelectedItem(item);
    setIsConfirmDeactive(true);
  };

  const CloseConfirm = (item) => {
    setSelectedItem(null);
    setIsConfirmDeactive(false);
  };

  const openForm = (item = null) => {
    setSelectedItem(item);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setSelectedItem();
    setIsFormOpen(false);
  };

  const handleCreate = async (data) => {
    setIsLoadingItem(true);

    const result = await createItem(data);

    if (result.success) {
      toast.success("Successful", { description: "Item successfuly created", position: "top-center" });
      router.refresh();
    } else {
      toast.error("Failed", { description: result.error || "Failed to create item", position: "top-center" });
    }

    setIsLoadingItem(false);

    return result.success;
  };

  const handleUpdate = async (id, data) => {
    setIsLoadingItem(true);

    const result = await updateItem(id, data);

    if (result.success) {
      toast.success("Successful", { description: "Item successfuly updated", position: "top-center" });
      router.refresh();
    } else {
      toast.error("Failed", { description: result.error || "Failed to update item", position: "top-center" });
    }

    setIsLoadingItem(false);

    return result.success;
  };

  const handledeactive = async (id) => {
    setIsLoadingItem(true);

    const result = await deactiveItem(id);

    if (result.success) {
      toast.success("Successful", { description: result.message, position: "top-center" });
    } else {
      toast.error("Failed", { description: result.error || "Failed to deactivate item", position: "top-center" });
    }

    setIsLoadingItem(false);
    setIsConfirmDeactive(false);
    setSelectedItem(null);
    return result.success;
  };

  return {
    handleCreate,
    handleUpdate,
    handledeactive,
    seeDetail,
    openDetailItem,
    closeDetailItem,
    deactivateConfirm,
    CloseConfirm,
    isConfirmDeactive,
    selectedItem,
    closeForm,
    openForm,
    isFormOpen,
    isLoadingItem,
  };
};
