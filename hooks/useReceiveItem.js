import { useReceiveItemStore } from "@/store/useReceiveItemStore";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export const useReceiveItemFetch = (id = null) => {
  const { receiveItems, receiveItemDetail, getAllReceiveItem, getReceiveItemDetail, isFetching, fetchError } = useReceiveItemStore();

  useEffect(() => {
    if (id) {
      getReceiveItemDetail(id);
    } else {
      getAllReceiveItem();
    }
  }, [id, getAllReceiveItem, getReceiveItemDetail]);

  return {
    isFetching,
    fetchError,
    receiveItems,
    receiveItemDetail,
    refetch: () => (id ? getReceiveItemDetail(id) : getAllReceiveItem()),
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
