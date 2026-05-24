import { useReceiveItemStore } from "@/store/useReceiveItemStore";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { useDebouncedCallback } from "use-debounce";
import { toast } from "sonner";

export const useReceiveItemFetch = (id = null) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { receiveItems, receiveItemDetail, getAllReceiveItem, getReceiveItemDetail, isFetching, fetchError, pagination } = useReceiveItemStore();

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
      getReceiveItemDetail(id);
    } else {
      getAllReceiveItem({ page, search });
    }
  }, [id, getAllReceiveItem, getReceiveItemDetail, page, search]);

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

  const showSkeleton = receiveItems.length === 0 && (isFetching || pagination === null);

  return {
    showSkeleton,
    isFetching,
    fetchError,
    receiveItems,
    receiveItemDetail,
    pagination,
    setSearch: handleSearch,
    search: searchInput,
    setPage,
    page,
    refetch: () => (id ? getReceiveItemDetail(id) : getAllReceiveItem({ page, search })),
  };
};

export const useReceiveItem = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [seeDetail, setSeeDetail] = useState(false);
  const [selectedReceiveItem, setSelectedReceiveItem] = useState(null);
  const router = useRouter();

  const { createReceiveItem } = useReceiveItemStore();


  useEffect(() => {
    document.body.style.overflow = isFormOpen || seeDetail ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isFormOpen, seeDetail]);

  const openForm = () => {
    setIsFormOpen(!isFormOpen);
  };

  const openDetailItem = (item) => {
    setSelectedReceiveItem(item);
    setSeeDetail(true);
  };

  const closeDetailItem = () => {
    setSelectedReceiveItem(null);
    setSeeDetail(false);
  };

  const handleCreate = async (data) => {
    setIsLoading(true);

    const result = await createReceiveItem(data);

    if (result.success) {
      toast.success("Successful", { description: result.message || "Receive Item successfuly created", position: "top-center" });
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
    seeDetail,
    selectedReceiveItem,
    openDetailItem,
    closeDetailItem,
  };
};
