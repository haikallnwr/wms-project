import { usePurchaseOrderStore } from "@/store/usePurchaseOrderStore";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export const usePurchaseOrderFetch = (id = null) => {
  const { purchaseOrders, purchaseOrderDetail, getAllPurchaseOrder, getPurchaseOrderDetail, isFetching, fetchError } = usePurchaseOrderStore();

  useEffect(() => {
    if (id) {
      getPurchaseOrderDetail(id);
    } else {
      getAllPurchaseOrder();
    }
  }, [id, getAllPurchaseOrder, getPurchaseOrderDetail]);

  return {
    isFetching,
    fetchError,
    purchaseOrders,
    purchaseOrderDetail,
    refetch: () => (id ? getPurchaseOrderDetail(id) : getAllPurchaseOrder()),
  };
};

export const usePurchaseOrder = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedPO, setSelectedPO] = useState(null);
  const [seeDetail, setSeeDetail] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null); 
  const router = useRouter();

  const { createPurchaseOrder, markAsClosed, markAsProcessed } = usePurchaseOrderStore();


  useEffect(() => {
    document.body.style.overflow = isFormOpen || seeDetail || confirmAction ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isFormOpen, seeDetail, confirmAction]);

  const openForm = () => {
    setIsFormOpen(!isFormOpen);
  };

  const closeForm = () => {
    setIsFormOpen(false);
  };

  const openDetailPO = (po) => {
    setSelectedPO(po);
    setSeeDetail(true);
  };

  const closeDetailPO = () => {
    setSelectedPO(null);
    setSeeDetail(false);
  };

  const openConfirm = (po, action) => {
    setSelectedPO(po);
    setConfirmAction(action);
  };

  const closeConfirm = () => {
    setSelectedPO(null);
    setConfirmAction(null);
  };

  const handleCreate = async (data) => {
    setIsLoading(true);

    const result = await createPurchaseOrder(data);

    if (result.success) {
      toast.success("Successful", { description: result.message, position: "top-center" });
      router.refresh();
    } else {
      toast.error("Failed", { description: result.error, position: "top-center" });
    }

    setIsLoading(false);

    return result.success;
  };

  const handleMarkAsClosed = async (id) => {
    setIsLoading(true);

    const result = await markAsClosed(id);

    if (result.success) {
      toast.success("Successful", { description: "Purchase order successfuly mark to closed", position: "top-center" });
      router.refresh();
    } else {
      toast.error("Failed", { description: result.error || "Failed to change purchase order status", position: "top-center" });
    }

    setIsLoading(false);
    closeConfirm();

    return result.success;
  };

  const handleMarkAsProcessed = async (id) => {
    setIsLoading(true);

    const result = await markAsProcessed(id);

    if (result.success) {
      toast.success("Successful", { description: "Purchase order successfuly mark to processed", position: "top-center" });
      router.refresh();
    } else {
      toast.error("Failed", { description: result.error || "Failed to change purchase order status", position: "top-center" });
    }

    setIsLoading(false);
    closeConfirm();

    return result.success;
  };

  return {
    handleCreate,
    handleMarkAsClosed,
    handleMarkAsProcessed,
    openForm,
    closeForm,
    isFormOpen,
    isLoading,
    selectedPO,
    confirmAction,
    openConfirm,
    closeConfirm,
    seeDetail,
    openDetailPO,
    closeDetailPO,
  };
};

