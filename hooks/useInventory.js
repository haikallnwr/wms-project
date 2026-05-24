import { useInventoryStore } from "@/store/useInventoryStore";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { useDebouncedCallback } from "use-debounce";
import { toast } from "sonner";

export const useInventoryFetch = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { usedItems, getAllUsedItem, isFetching, fetchError, pagination } = useInventoryStore();

  const page = Number(searchParams.get("page")) || 1;
  const search = searchParams.get("search") || "";

  const [searchInput, setSearchInput] = useState(search);
  const [prevSearch, setPrevSearch] = useState(search);

  if (search !== prevSearch) {
    setPrevSearch(search);
    setSearchInput(search);
  }

  useEffect(() => {
    getAllUsedItem({ page, search });
  }, [getAllUsedItem, page, search]);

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

  const showSkeleton = usedItems.length === 0 && (isFetching || pagination === null);

  return {
    showSkeleton,
    isFetching,
    fetchError,
    usedItems,
    pagination,
    setSearch: handleSearch,
    search: searchInput,
    setPage,
    page,
    refetch: () => getAllUsedItem({ page, search }),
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
