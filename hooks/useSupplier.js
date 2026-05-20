import { useSupplierStore } from "@/store/useSupplierStore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export const useSupplierFetch = (id = null) => {
  const { suppliers, supplierDetail, getAllSupplier, getSupplierDetail, isFetching, fetchError } = useSupplierStore();

  useEffect(() => {
    if (id) {
      getSupplierDetail(id);
    } else {
      getAllSupplier();
    }
  }, [id, getAllSupplier, getSupplierDetail]);

  return {
    isLoading: isFetching,
    errorMsg: fetchError,
    suppliers,
    supplierDetail,
    refetch: () => (id ? getSupplierDetail(id) : getAllSupplier()),
  };
};

export const useSupplier = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [seeDetail, setSeeDetail] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const router = useRouter();

  const { createSupplier, updateSupplier } = useSupplierStore();

  useEffect(() => {
    document.body.style.overflow = isFormOpen || seeDetail ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isFormOpen, seeDetail]);

  const openForm = (supplier = null) => {
    setSelectedSupplier(supplier);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setSelectedSupplier(null);
    setIsFormOpen(false);
  };

  const openDetailSupplier = (supplier) => {
    setSelectedSupplier(supplier);
    setSeeDetail(true);
  };

  const closeDetailSupplier = () => {
    setSelectedSupplier(null);
    setSeeDetail(false);
  };

  const handleCreate = async (data) => {
    setIsLoading(true);

    const result = await createSupplier(data);

    if (result.success) {
      toast.success("Successful", { description: "Supplier successfuly created", position: "top-center" });
      router.refresh();
    } else {
      toast.error("Failed", { description: result.error || "Failed to create supplier", position: "top-center" });
    }

    setIsLoading(false);

    return result.success;
  };

  const handleUpdate = async (id, data) => {
    setIsLoading(true);

    const result = await updateSupplier(id, data);

    if (result.success) {
      toast.success("Successful", { description: "Supplier successfuly updated", position: "top-center" });
      router.refresh();
    } else {
      toast.error("Failed", { description: result.error || "Failed to update supplier", position: "top-center" });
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
    selectedSupplier,
    seeDetail,
    openDetailSupplier,
    closeDetailSupplier,
  };
};
