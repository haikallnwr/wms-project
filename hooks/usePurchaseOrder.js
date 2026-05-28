import { usePurchaseOrderStore } from "@/store/usePurchaseOrderStore";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { useDebouncedCallback } from "use-debounce";
import { toast } from "sonner";

export const usePurchaseOrderFetch = (id = null) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { purchaseOrders, purchaseOrderDetail, getAllPurchaseOrder, getPurchaseOrderDetail, pagination, isFetching, fetchError } = usePurchaseOrderStore();

  const page = Number(searchParams.get("page")) || 1;
  const search = searchParams.get("search") || "";

  const [searchInput, setSearchInput] = useState(search);
  const [prevSearch, setPrevSearch] = useState(search);

  if (search !== prevSearch) {
    setPrevSearch(search);
    setSearchInput(search);
  }

  useEffect(() => {
    if (id) {
      getPurchaseOrderDetail(id);
    } else {
      getAllPurchaseOrder({
        page,
        search,
      });
    }
  }, [id, getAllPurchaseOrder, getPurchaseOrderDetail, search, page]);

  const setSearch = useDebouncedCallback((value) => {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set("search", value);
    } else {
      params.delete("search");
    }

    params.set("page", "1");
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }, 300);

  const handleSearch = (value) => {
    setSearchInput(value);
    setSearch(value);
  };

  const setPage = (newPage) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", String(newPage));
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const showSkeleton = purchaseOrders.length === 0 && (isFetching || pagination === null);

  return {
    showSkeleton,
    isFetching,
    fetchError,
    purchaseOrders,
    purchaseOrderDetail,
    pagination,
    setSearch: handleSearch,
    search: searchInput,
    setPage,
    page,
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

export const usePurchaseOrderActiveFetch = () => {
  const { activePurchaseOrders, getAllActivePurchaseOrder, isFetching, fetchError } = usePurchaseOrderStore();

  useEffect(() => {
    getAllActivePurchaseOrder();
  }, [getAllActivePurchaseOrder]);

  return {
    activePurchaseOrders,
    isFetching,
    fetchError,
    refetch: getAllActivePurchaseOrder,
  };
};
