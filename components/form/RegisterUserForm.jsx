"use client";

import Input from "../ui/input";
import SelectCustom from "../ui/select";
import { IconX, IconLoader } from "@tabler/icons-react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UseValidation } from "@/api/middleware/validation";
import { useUser } from "@/hooks/useUser";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RegisterUserForm({ className, onClick, mode = "create", user = null, handleUpdate, isLoading }) {
  const { handleCreate, isLoading: isCreateLoading } = useUser();
  const router = useRouter();
  
  const loadingState = isLoading || isCreateLoading;

  const {
    register,
    reset,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(UseValidation.USER_UPDATE),
    defaultValues: {
      full_name: "",
      uname: "",
      password: "",
      city: "",
      role: "",
    },
    mode: "onChange",
  });

  useEffect(() => {
    if (mode === "update" && user) {
      setValue("full_name", user.full_name || "");
      setValue("uname", user.uname || "");
      setValue("password", "");
      setValue("city", user.city || "");
      setValue("role", user.role || "");
    }
  }, [mode, user, setValue]);

  const onSubmit = async (data) => {
    let isSuccess;
    if (mode === "update") {
      isSuccess = await handleUpdate(user.id, data);
    } else {
      isSuccess = await handleCreate(data);
    }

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
      <h1 className="text-zinc-700 dark:text-zinc-200 font-medium">
        {mode === "create" ? "Register New User" : "Update User"}
      </h1>
      <hr className="my-4 border-zinc-400/50" />
      <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
        <Input 
          type="text" 
          label="Full Name" 
          placeholder="Input user full name" 
          required={mode === "create"} 
          error={errors.full_name?.message} 
          {...register("full_name")} 
        />
        
        <Input 
          type="text" 
          label="User Name" 
          placeholder="Input user name" 
          required={mode === "create"} 
          error={errors.uname?.message} 
          {...register("uname")} 
        />
        
        <Input 
          type="text" 
          label="Password" 
          placeholder={mode === "create" ? "Input password" : "Input password (leave empty to keep current)"} 
          required={mode === "create"} 
          error={errors.password?.message} 
          {...register("password")} 
        />
        
        <Input 
          type="text" 
          label="City" 
          placeholder="Input city" 
          required={mode === "create"} 
          error={errors.city?.message} 
          {...register("city")} 
        />
        
        <Controller
          control={control}
          name="role"
          render={({ field }) => (
            <SelectCustom
              label="Role"
              name="role"
              Placeholder="Select role for user"
              required={mode === "create"}
              options={[
                { label: "Administrator", value: "ADMINISTRATOR" },
                { label: "Logistic", value: "LOGISTIK" },
              ]}
              value={field.value}
              onChange={field.onChange}
              error={errors.role}
            />
          )}
        />

        <button 
          type="submit" 
          className="w-full py-3 bg-sky-700 border-none rounded-lg text-sm font-medium text-white cursor-pointer mt-4 transition-all duration-200 ease-in-out hover:bg-sky-800 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {loadingState ? <IconLoader className="animate-spin [animation-duration:2s]" /> : mode === "create" ? "Create" : "Update"}
        </button>
      </form>
    </div>
  );
}