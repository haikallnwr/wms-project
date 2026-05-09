import { useItemStore } from "@/store/useItemStore";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export const useItem = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const router = useRouter();

  const { createItem, updateItem } = useItemStore();

  const openForm = () => {
    setIsFormOpen(!isFormOpen);
  };

  const handleCreate = async (data) => {
    setIsLoading(true);

    const result = await createItem(data);

    if (result.success) {
      toast.success("Successful", { description: "Item successfuly created", position: "top-center" });
      router.refresh();
    } else {
      toast.error("Failed", { description: result.error || "Failed to create item", position: "top-center" });
    }

    setIsLoading(false);

    return result.success;
  };

  const handleUpdate = async (id, data) => {
    setIsLoading(true);

    const result = await updateItem(id, data);

    if (result.success) {
      toast.success("Successful", { description: "Item successfuly updated", position: "top-center" });
      router.refresh();
    } else {
      toast.error("Failed", { description: result.error || "Failed to update item", position: "top-center" });
    }

    setIsLoading(false);

    return result.success;
  };

  return {
    handleCreate,
    handleUpdate,
    openForm,
    isFormOpen,
    isLoading,
  };
};
