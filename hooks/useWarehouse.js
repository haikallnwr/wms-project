import { useWarehouseStore } from "@/store/useWarehouseStore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export const useWarehouseFetch = (id = null) => {
  const { warehouses, warehouseDetail, getAllWarehouse, getWarehouseDetail, isFetching, fetchError } = useWarehouseStore();

  useEffect(() => {
    if (id) {
      getWarehouseDetail(id);
    } else {
      getAllWarehouse();
    }
  }, [id, getAllWarehouse, getWarehouseDetail]);

  return {
    isLoading: isFetching,
    errorMsg: fetchError,
    warehouses,
    warehouseDetail,
    refetch: () => (id ? getWarehouseDetail(id) : getAllWarehouse()),
  };
};

export const useWarehouse = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [selectedWarehouse, setSelectedWarehouse] = useState(null);
  const router = useRouter();

  const { createWarehouse, updateWarehouse } = useWarehouseStore();

  // Lock parent page scroll when form is open
  useEffect(() => {
    document.body.style.overflow = isFormOpen || isDetailOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isFormOpen, isDetailOpen]);

  const openForm = (warehouse = null) => {
    setSelectedWarehouse(warehouse);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setSelectedWarehouse(null);
    setIsFormOpen(false);
  };

  const openDetail = (warehouse) => {
    setSelectedWarehouse(warehouse);
    setIsDetailOpen(true);
  };

  const closeDetail = () => {
    setSelectedWarehouse(null);
    setIsDetailOpen(false);
  };

  const handleCreate = async (data) => {
    setIsLoading(true);

    const result = await createWarehouse(data);

    if (result.success) {
      toast.success("Successful", { description: "Warehouse successfuly created", position: "top-center" });
      router.refresh();
    } else {
      toast.error("Failed", { description: result.error || "Failed to create warehouse", position: "top-center" });
    }

    setIsLoading(false);

    return result.success;
  };

  const handleUpdate = async (id, data) => {
    setIsLoading(true);

    const result = await updateWarehouse(id, data);

    if (result.success) {
      toast.success("Successful", { description: "Warehouse successfuly updated", position: "top-center" });
      router.refresh();
    } else {
      toast.error("Failed", { description: result.error || "Failed to update warehouse", position: "top-center" });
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
    isDetailOpen,
    openDetail,
    closeDetail,
    isLoading,
    selectedWarehouse,
  };
};
