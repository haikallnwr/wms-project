"use client";

import Input from "../ui/input";
import TextArea from "../ui/textarea";
import { IconX, IconLoader } from "@tabler/icons-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UseValidation } from "@/api/middleware/validation";
import { useCategory } from "@/hooks/useCategory";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RegisterCategoryForm({ className, onClick, mode = "create", category = null, handleCreate: externalCreate, handleUpdate: externalUpdate, isLoading: externalLoading }) {
  const { handleCreate: hookCreate, isLoading: hookLoading } = useCategory();
  const router = useRouter();

  const isUpdate = mode === "update";
  const handleCreate = externalCreate || hookCreate;
  const handleUpdate = externalUpdate;
  const isLoading = externalLoading !== undefined ? externalLoading : hookLoading;

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(isUpdate ? UseValidation.CATEGORY_UPDATE : UseValidation.CATEGORY_REGISTER),
    defaultValues: {
      category_name: "",
      description: "",
    },
    mode: "onChange",
  });

  useEffect(() => {
    if (isUpdate && category) {
      reset({
        category_name: category.category_name,
        description: category.description,
      });
    } else if (!isUpdate) {
      reset({
        category_name: "",
        description: "",
      });
    }
  }, [category, isUpdate, reset]);

  const onSubmit = async (data) => {
    const isSuccess = isUpdate ? await handleUpdate(category.id, data) : await handleCreate(data);

    if (isSuccess) {
      reset();
      router.refresh();
      if (onClick) onClick();
    }
  };

  return (
    <div className={`relative bg-white dark:bg-zinc-800 px-6 lg:px-16 py-12 rounded-lg ${className}`}>
      <button className="absolute top-8 right-8 cursor-pointer hover:text-zinc-800 dark:hover:text-zinc-300" onClick={onClick}>
        <IconX />
      </button>
      <h1 className="text-zinc-700 dark:text-zinc-200 font-medium">{isUpdate ? "Update Category" : "Register New Category"}</h1>
      <hr className="my-4 border-zinc-400/50" />
      <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
        <Input type="text" label="Category Name" placeholder="Input category name" required error={errors.category_name?.message} {...register("category_name")} />
        <TextArea type="text" label="Description" placeholder="Description about category" required error={errors.description?.message} {...register("description")} />

        <button type="submit" className="w-full py-3 bg-sky-700 border-none rounded-lg  text-sm font-medium  text-white cursor-pointer mt-4 transition-all duration-200 ease-in-out hover:bg-sky-800 disabled:opacity-60 disabled:cursor-not-allowed  flex items-center justify-center">
          {isLoading ? <IconLoader className="animate-spin [animation-duration:2s]" /> : isUpdate ? "Update" : "Create"}
        </button>
      </form>
    </div>
  );
}
