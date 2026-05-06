"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { IconUser, IconEyeOff, IconEye, IconLock, IconLoader, IconKey } from "@tabler/icons-react";
import { signIn } from "next-auth/react";
import parsedError from "@/lib/parseZodError";
import { toast } from "sonner";

export default function LoginForm({ openModal }) {
  const [showPassword, setShowPassword] = useState(false);
  const [uname, setUname] = useState("");
  const [password, setPassword] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg(null);

    const result = await signIn("credentials", {
      uname,
      password,
      redirect: false,
    });

    if (result?.error) {
      setErrorMsg(parsedError(result.error));
      setIsLoading(false);
    } else {
      toast.success("Login successful", {
        description: "Welcome to the Warehouse Management System.",
        position: "top-center",
      });
      router.push("/home");
      router.refresh();
    }
  };

  const clearError = () => setErrorMsg(null);

  const errMsgPassword = errorMsg === "Password Not Matched" ? "Password not matched" : errorMsg === "Too small: expected string to have >=8 characters" ? "Password must be at least 8 characters" : "";
  const errMsgUname = errorMsg === "Uname not found" ? "Username not found" : "";

  return (
    <form onSubmit={handleSubmit} className="h-screen md:h-auto">
      <div className="mb-5">
        <label className="block text-sm font-medium tracking-[0.04em] text-zinc-500 dark:text-zinc-400 mb-2">Username</label>
        <div className="relative flex items-center">
          <p className={`${!errMsgUname && "hidden"} absolute -top-8 right-0 text-red-500 text-sm mt-1`}>{errMsgUname}</p>

          <span className={`absolute left-3.5 text-zinc-500 dark:text-zinc-400 pointer-events-none flex items-center`}>
            <IconUser size={18} />
          </span>
          <input
            type="text"
            className={`w-full text-sm py-3 pr-3.5 pl-11 bg-white dark:bg-zinc-800 border ${errorMsg === "Uname not found" ? "border-red-600" : "border-zinc-300 dark:border-zinc-600"} rounded-lg text-md text-zinc-700 dark:text-zinc-200 outline-none placeholder:text-zinc-500 dark:placeholder:text-zinc-500 transition-all duration-200 ease-in-out placeholder:opacity-60 focus:border-[#3498DB] focus:shadow-[0_0_0_3px_rgba(52,152,219,0.08)]`}
            placeholder="Enter your username"
            pattern="[a-zA-Z0-9]+"
            required
            value={uname}
            onChange={(e) => {
              setUname(e.target.value);
              if (errorMsg) clearError();
            }}
            disabled={isLoading}
          />
        </div>
      </div>

      <div className="mb-3">
        <label className="block text-sm font-medium tracking-[0.04em] text-zinc-500 dark:text-zinc-400 mb-2">Password</label>
        <div className="relative flex items-center">
          <p className={`${!errMsgPassword && "hidden"} absolute -top-8 right-0 text-red-500 text-sm mt-1`}>{errMsgPassword}</p>
          <span className="absolute left-3.5 text-zinc-500 dark:text-zinc-400 pointer-events-none flex items-center">
            <IconLock size={18} />
          </span>
          <input
            type={showPassword ? "text" : "password"}
            className={`w-full text-sm py-3 pr-3.5 pl-11 bg-white dark:bg-zinc-800 border ${errorMsg === "Password Not Matched" || errorMsg === "Too small: expected string to have >=8 characters" ? "border-red-600" : "border-zinc-300 dark:border-zinc-600"} rounded-lg text-md text-zinc-700 dark:text-zinc-200 outline-none placeholder:text-zinc-500 dark:placeholder:text-zinc-500 transition-all duration-200 ease-in-out placeholder:opacity-60 focus:border-[#3498DB] focus:shadow-[0_0_0_3px_rgba(52,152,219,0.08)]`}
            placeholder="Enter your password"
            required
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errorMsg) clearError();
            }}
            disabled={isLoading}
          />
          <button type="button" className="absolute right-3 bg-none border-none text-zinc-500 dark:text-zinc-400 cursor-pointer flex items-center p-1 transition-colors duration-200 hover:text-[#3498DB]" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password visibility">
            {showPassword ? <IconEyeOff size={17} /> : <IconEye size={17} />}
          </button>
        </div>
      </div>
      <div className="mb-5 px-2 text-end">
        <button type="button" className="bg-none border-none text-sm text-zinc-400 dark:text-zinc-500 cursor-pointer no-underline inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-blue-400" onClick={openModal}>
          <IconKey size={16} />
          Change Password
        </button>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3 bg-[#3498DB] border-none rounded-lg  text-md font-medium tracking-[0.06em] text-white cursor-pointer mt-4 transition-all duration-200 ease-in-out shadow-[0_2px_8px_rgba(52,152,219,0.3)] hover:bg-[#2471A3] hover:-translate-y-px hover:shadow-[0_4px_12px_rgba(52,152,219,0.4)] active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed  flex items-center justify-center"
      >
        {isLoading ? <IconLoader className="animate-spin [animation-duration:2s]" /> : "Login"}
      </button>
    </form>
  );
}
