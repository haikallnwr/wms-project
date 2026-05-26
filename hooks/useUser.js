import { useUserStore } from "@/store/useUserStore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export const useUserFetch = (id = null) => {
  const {
    isFetching,
    fetchError,
    getUsers,
    getUserDetail,
    users,
    userDetail,
  } = useUserStore();

  useEffect(() => {
    if (id) {
      getUserDetail(id);
    } else {
      getUsers();
    }
  }, [id, getUsers, getUserDetail]);

  return {
    users,
    userDetail,
    isFetching,
    fetchError,
  };
};

export const useUser = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [seeDetail, setSeeDetail] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const router = useRouter();

  const { registerUser, updateUser } = useUserStore();

  // Lock scroll when form/detail open
  useEffect(() => {
    document.body.style.overflow =
      isFormOpen || seeDetail ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isFormOpen, seeDetail]);

  const openForm = (user = null) => {
    setSelectedUser(user);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setSelectedUser(null);
    setIsFormOpen(false);
  };

  const openDetailUser = (user) => {
    setSelectedUser(user);
    setSeeDetail(true);
  };

  const closeDetailUser = () => {
    setSelectedUser(null);
    setSeeDetail(false);
  };

  const handleCreate = async (data) => {
    setIsLoading(true);

    const result = await registerUser(data);

    if (result.success) {
      toast.success("Successful", {
        description: "User successfully registered",
        position: "top-center",
      });

      router.refresh();
      closeForm();
    } else {
      toast.error("Failed", {
        description: result.error || "Failed to register user",
        position: "top-center",
      });
    }

    setIsLoading(false);

    return result.success;
  };

  const handleUpdate = async (id, data) => {
    setIsLoading(true);

    // Remove empty password on update
    const payload = { ...data };

    if (!payload.password || payload.password.trim() === "") {
      delete payload.password;
    }

    const result = await updateUser(id, payload);

    if (result.success) {
      toast.success("Successful", {
        description: "User successfully updated",
        position: "top-center",
      });

      closeForm();
    } else {
      toast.error("Failed", {
        description: result.error || "Failed to update user",
        position: "top-center",
      });
    }

    setIsLoading(false);

    return result.success;
  };

  return {
    handleCreate,
    handleUpdate,

    openForm,
    closeForm,

    openDetailUser,
    closeDetailUser,

    isFormOpen,
    isLoading,
    seeDetail,

    selectedUser,
  };
};