"use client";

import { useState, useEffect } from "react";
import { IconUser, IconEyeOff, IconEye, IconLock, IconLoader, IconKey } from "@tabler/icons-react";
import { useLogin } from "@/hooks/useAuth";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UseValidation } from "@/api/middleware/validation";
import LoginInput from "../ui/loginInput";

export default function LoginForm({ openModal }) {
  const [showPassword, setShowPassword] = useState(false);
  const { loginUser, isLoading, errorMsg, clearError } = useLogin();

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(UseValidation.USER_LOGIN),
    defaultValues: {
      uname: "",
      password: "",
    },
    mode: "onChange",
  });

  useEffect(() => {
    if (errorMsg) {
      if (errorMsg === "Uname not found") {
        setError("uname", { type: "manual", message: "Username not found" });
      } else if (errorMsg === "Password Not Matched") {
        setError("password", { type: "manual", message: "Password not matched" });
      } else if (errorMsg === "Too small: expected string to have >=8 characters" || errorMsg.includes("at least 8 characters")) {
        setError("password", { type: "manual", message: "Password must be at least 8 characters" });
      } else {
        setError("uname", { type: "manual", message: errorMsg });
      }
    }
  }, [errorMsg, setError]);

  const onSubmit = async (data) => {
    await loginUser(data.uname, data.password);
  };

  const passwordAdornment = (
    <button type="button" className="absolute right-3 bg-none border-none text-zinc-500 dark:text-zinc-400 cursor-pointer flex items-center p-1 transition-colors duration-200 hover:text-[#3498DB]" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password visibility">
      {showPassword ? <IconEyeOff size={17} /> : <IconEye size={17} />}
    </button>
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="h-screen md:h-auto">
      <LoginInput
        label="Username"
        icon={IconUser}
        placeholder="Enter your username"
        error={errors.uname?.message}
        disabled={isLoading}
        {...register("uname", {
          onChange: () => {
            if (errorMsg) clearError();
            clearErrors("uname");
          }
        })}
      />

      <LoginInput
        label="Password"
        icon={IconLock}
        type={showPassword ? "text" : "password"}
        placeholder="Enter your password"
        error={errors.password?.message}
        disabled={isLoading}
        endAdornment={passwordAdornment}
        {...register("password", {
          onChange: () => {
            if (errorMsg) clearError();
            clearErrors("password");
          }
        })}
      />

      <div className="mb-5 px-2 text-end mt-[-10px]">
        <button type="button" className="bg-none border-none text-sm text-zinc-400 dark:text-zinc-500 cursor-pointer no-underline inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-blue-400" onClick={openModal}>
          <IconKey size={16} />
          Change Password
        </button>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3 bg-sky-700 border-none rounded-lg text-sm font-medium tracking-[0.06em] text-white cursor-pointer mt-4 transition-all duration-200 ease-in-out shadow-[0_2px_8px_rgba(52,152,219,0.3)] hover:bg-[#2471A3] hover:-translate-y-px hover:shadow-[0_4px_12px_rgba(52,152,219,0.4)] active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center"
      >
        {isLoading ? <IconLoader className="animate-spin [animation-duration:2s]" /> : "Login"}
      </button>
    </form>
  );
}
