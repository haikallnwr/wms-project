import { useState, useEffect, useCallback } from "react";
import { useCategoryStore } from "@/store/useItemStore";

export const useItemFetch = (id = null) => {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  const { category, categoryDetail, getAllCategory, getCategoryDetail } = useCategoryStore();

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setErrorMsg(null);

    try {
      const result = id ? await getCategoryDetail(id) : await getAllCategory();

      if (!result.success) {
        setErrorMsg(result.error);
      }
    } catch (err) {
      setErrorMsg(err.message || "Terjadi kesalahan");
    } finally {
      setIsLoading(false);
    }
  }, [id, getAllCategory, getCategoryDetail]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    isLoading,
    errorMsg,
    category,
    categoryDetail,
    refetch: fetchData,
  };
};
