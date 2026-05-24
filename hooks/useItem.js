import { useItemStore } from "@/store/useItemStore";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { useDebouncedCallback } from "use-debounce";
import { toast } from "sonner";

export const useItemFetch = (id = null) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { items, itemDetail, getAllItem, getItemDetail, pagination, isFetching, fetchError } = useItemStore();

  const page = Number(searchParams.get("page")) || 1;
  const search = searchParams.get("search") || "";
  const status = searchParams.get("status") || "";

  const [searchInput, setSearchInput] = useState(search);
  const [prevSearch, setPrevSearch] = useState(search);

  if (search !== prevSearch) {
    setPrevSearch(search);
    setSearchInput(search);
  }

  useEffect(() => {
    if (id) {
      getItemDetail(id);
    } else {
      getAllItem({
        page,
        search: searchParams.get("search") || "",
        status: searchParams.get("status") || undefined,
      });
    }
  }, [id, searchParams.toString()]);

  const setSearch = useDebouncedCallback((value) => {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set("search", value);
    } else {
      params.delete("search");
    }

    params.set("page", "1");
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }, 500);

  const handleSearch = (value) => {
    setSearchInput(value);
    setSearch(value);
  };

  const setStatus = (value) => {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set("status", value);
    } else {
      params.delete("status");
    }

    params.set("page", "1");
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const setPage = (newPage) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", String(newPage));
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const showSkeleton = items.length === 0 && (isFetching || pagination === null);

  return {
    showSkeleton,
    isFetching,
    fetchError,
    items,
    itemDetail,
    pagination,
    status,
    setStatus,
    search: searchInput,
    setSearch: handleSearch,
    page,
    setPage,
    refetch: () => (id ? getPurchaseOrderDetail(id) : getAllPurchaseOrder({ page, search: searchParams.get("search") || "" })),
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
