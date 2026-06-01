"use client";

import { useState } from "react";
import LoginForm from "@/components/form/LoginForm";
import Image from "next/image";
import { IconKey, IconX, IconCheck, IconShield, IconEye, IconEyeOff, IconLock } from "@tabler/icons-react";

export default function LoginPage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="flex w-full h-screen overflow-hidden max-lg:flex-col">
     
        <div className="flex-5 flex lg:items-center justify-center relative overflow-y-auto max-lg:flex-none max-lg:order-2 max-lg:min-h-[50vh] bg-zinc-50 dark:bg-zinc-900/75">
          <div className="hidden xl:block absolute top-8 left-8 w-14 h-14 border-t-3 border-l-3 border-sky-700 rounded-tl-md opacity-40 pointer-events-none" />

          <div className="w-full py-8 px-6 md:px-18  lg:px-16  xl:px-24">
            <div className="mb-4 lg:8">
              <div className="text-sm font-medium tracking-[0.12em] uppercase text-zinc-500 dark:text-sky-700 mb-2.5">Warehouse System</div>
              <h1 className="font-semibold text-[#2C3E50] dark:text-zinc-100 leading-[1.2] tracking-[-0.02em] text-xl lg:text-3xl">Login to your account</h1>
              <div className="flex items-center gap-2.5 mt-4">
                <div className="h-0.5 bg-linear-to-r from-sky-700 dark:from-sky-400 to-transparent flex-1 max-w-84 rounded-sm" />
                <div className="w-1.5 h-1.5 bg-sky-700 dark:bg-sky-700 rotate-45 rounded-[1px]" />
              </div>
            </div>
            <div>
              <p></p>
            </div>

            <LoginForm openModal={() => setShowModal(true)} />
          </div>
        </div>

        <div className="flex-6 relative overflow-hidden bg-[#2C3E50] max-lg:flex-none max-lg:order-1 min-h-[20vh]">
          <Image src="/warehouse2.jpg" width={500} height={500} alt="Gunjaya Warehouse" priority className="w-full h-full object-cover object-center absolute top-0 left-0" />
          <div className="absolute inset-0 bg-linear-to-br from-[rgba(44,62,80,0.2)] to-[rgba(44,62,80,0.05)] z-1" />
          <div className="hidden xl:block absolute top-8 right-8 w-14 h-14 border-t-3 border-r-3 border-zinc-50 rounded-tr-md opacity-40 pointer-events-none" />

          <div className="absolute bottom-10 right-10 left-10 text-right z-2 max-lg:bottom-6 max-lg:right-6 max-lg:left-6">
            <div className=" text-sm font-semibold tracking-[0.12em] uppercase text-white opacity-95">Est. 2026 · Gunjaya</div>
            <div className=" text-sm font-normal text-white/80 mt-1.5">Warehouse Management System</div>
          </div>
        </div>
      </div>

     
      {showModal && (
       <div></div>
      )}
    </>
  );
}
