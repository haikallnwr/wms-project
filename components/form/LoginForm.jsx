"use client";

import { useState, useEffect } from "react";
import { IconUser, IconEyeOff, IconEye, IconLock, IconLoader, IconKey, IconInfoCircle, IconX } from "@tabler/icons-react";
import { useLogin } from "@/hooks/useAuth";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UseValidation } from "@/api/middleware/validation";
import LoginInput from "../ui/loginInput";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const { loginUser, isLoading, errorMsg, clearError } = useLogin();
  const [showModal, setShowModal] = useState(false);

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
    mode: "onSubmit",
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
    <button type="button" className="absolute right-3 bg-none border-none text-zinc-500 dark:text-zinc-400 cursor-pointer flex items-center p-1 transition-colors duration-200 hover:text-sky-700" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password visibility">
      {showPassword ? <IconEyeOff size={17} /> : <IconEye size={17} />}
    </button>
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="h-screen md:h-auto">
      <LoginInput
        label="Username"
        icon={IconUser}
        required
        placeholder="Enter your username"
        error={errors.uname?.message}
        disabled={isLoading}
        {...register("uname", {
          onChange: () => {
            if (errorMsg) clearErrors();
            clearErrors();
          }
        })}
      />

      <LoginInput
        label="Password"
        icon={IconLock}
        required
        type={showPassword ? "text" : "password"}
        placeholder="Enter your password"
        error={errors.password?.message}
        disabled={isLoading}
        endAdornment={passwordAdornment}
        {...register("password", {
          onChange: () => {
            if (errorMsg) clearError();
            clearErrors();
          }
        })}
      />

      <div className="mb-5 px-2 text-end mt-[-10px] relative">
        <button type="button" className="bg-none border-none text-sm text-zinc-400 dark:text-zinc-500 cursor-pointer no-underline inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-sky-700" onClick={() => setShowModal(!showModal)}>
          Forgot password?
        </button>
        <div className={`absolute top-8 right-0 w-full rounded-lg mt-1 border border-zinc-300 dark:border-zinc-600/25 bg-white dark:bg-zinc-800 overflow-hidden z-10 text-sm transition-all duration-300 ease-in-out origin-top shadow-lg dark:shadow-zinc-950/30 ${showModal ? "opacity-100 scale-100 translate-y-0 visible" : "opacity-0 scale-95 -translate-y-2 invisible pointer-events-none"}`}>
          <div className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <IconInfoCircle size={20}/>
                <span className="font-medium text-sm">Forgot Password</span>
              </div>
              <button type="button" onClick={() => setShowModal(false)} className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 cursor-pointer transition-colors duration-200">
                <IconX size={16} />
              </button>
            </div>
            <div className="h-px bg-zinc-200 dark:bg-zinc-700 mb-3" />
            <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed text-start ml-6">
              Contact your system administrator to reset your password.
            </p>
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3 bg-sky-700 border-none rounded-lg text-sm tracking-[0.06em] text-white cursor-pointer mt-4 transition-all duration-200 ease-in-out shadow-[0_2px_8px_rgba(52,152,219,0.3)] hover:bg-sky-800 hover:-translate-y-px hover:shadow-[0_4px_12px_rgba(52,152,219,0.4)] active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center"
      >
        {isLoading ? <IconLoader className="animate-spin [animation-duration:2s]" /> : "Login"}
      </button>
    </form>
  );
}
