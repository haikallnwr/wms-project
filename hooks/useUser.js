import { useUserStore } from "@/store/useUserStore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export const useUserFetch = (id = null) => {
  const { isFetching, fetchError } = useUserStore();

  //soon
};

export const useUser = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const router = useRouter();

  const { registerUser } = useUserStore();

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

    const result = await registerUser(data);

    if (result.success) {
      toast.success("Successful", { description: "User successfuly registered", position: "top-center" });
      router.refresh();
    } else {
      toast.error("Failed", { description: result.error || "Failed to register user", position: "top-center" });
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
