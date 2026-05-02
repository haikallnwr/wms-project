"use client";

import { useState } from "react";
import LoginForm from "@/components/LoginForm";
import Image from "next/image";
import { IconKey, IconX, IconCheck, IconShield, IconEye, IconEyeOff, IconLock } from "@tabler/icons-react";

export default function LoginPage() {
  const [showModal, setShowModal] = useState(false);
  const [showOldPass, setShowOldPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  return (
    <>
      <div className="flex w-full h-screen overflow-hidden max-lg:flex-col">
        {/* Left Side - Form */}
        <div className="flex-5 flex lg:items-center justify-center relative overflow-y-auto max-lg:flex-none max-lg:order-2 max-lg:min-h-[50vh] bg-zinc-50 dark:bg-zinc-900">
          <div className="hidden xl:block absolute top-8 left-8 w-14 h-14 border-t-3 border-l-3 border-blue-500 rounded-tl-md opacity-40 pointer-events-none" />

          <div className="w-full py-8 px-6 md:px-18  lg:px-16  xl:px-24">
            <div className="mb-4 lg:8">
              <div className="text-sm font-medium tracking-[0.12em] uppercase text-[#3498DB] dark:text-blue-400 mb-2.5">Warehouse System</div>
              <h1 className="font-semibold text-[#2C3E50] dark:text-zinc-100 leading-[1.2] tracking-[-0.02em] text-xl lg:text-3xl">Login to your account</h1>
              <div className="flex items-center gap-2.5 mt-4">
                <div className="h-0.5 bg-linear-to-r from-[#3498DB] dark:from-blue-400 to-transparent flex-1 max-w-84 rounded-sm" />
                <div className="w-1.5 h-1.5 bg-[#3498DB] dark:bg-blue-400 rotate-45 rounded-[1px]" />
              </div>
            </div>
            <div>
              <p></p>
            </div>

            <LoginForm openModal={() => setShowModal(true)} />
          </div>
        </div>

        {/* Right Side - Image 60% */}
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

      {/* Change Password */}
      {showModal && (
        <div className="fixed inset-0 bg-[rgba(44,62,80,0.8)] backdrop-blur-xs z-50 flex items-center justify-center p-6 animate-fadeIn" onClick={(e) => e.target === e.currentTarget && setShowModal(false)}>
          <div className="bg-white w-full max-w-110 rounded-xl shadow-[0_30px_60px_rgba(0,0,0,0.2)] animate-slideUp overflow-hidden">
            <div className="bg-linear-to-br from-[#2C3E50] to-[#2471A3] px-7 pt-6 pb-5 relative">
              <div className=" text-[10px] font-medium tracking-[0.12em] uppercase text-white/70 mb-1">Keamanan Akun</div>
              <h2 className=" text-[22px] font-semibold text-white">Ganti Password</h2>
              <button className="absolute top-5 right-5 bg-white/10 border-none text-white cursor-pointer flex items-center justify-center w-8 h-8 rounded-md transition-colors duration-200 hover:bg-white/20" onClick={() => setShowModal(false)} aria-label="Tutup">
                <IconX size={16} />
              </button>
            </div>

            <div className="px-7 pt-7 pb-6">
              <div className="h-px bg-linear-to-r from-[#3498DB] via-[#E1E8F0] to-transparent mb-6" />

              {successMsg && (
                <div className="flex items-center gap-2.5 bg-[rgba(52,152,219,0.08)] border-[1.5px] border-[#3498DB] rounded-lg px-4 py-3 mb-4 text-[#2471A3]  text-sm animate-fadeIn [&_svg]:text-[#3498DB] [&_svg]:shrink-0">
                  <IconCheck size={18} />
                  {successMsg}
                </div>
              )}

              <form>
                <div className="mb-5">
                  <label className="block  text-[11px] font-medium tracking-[0.04em] uppercase text-[#6B7B8D] mb-2">Password Lama</label>
                  <div className="relative flex items-center">
                    <span className="absolute left-3.5 text-[#6B7B8D] pointer-events-none flex items-center">
                      <IconShield size={18} />
                    </span>
                    <input
                      type={showOldPass ? "text" : "password"}
                      className="w-full py-3 pr-3.5 pl-11 bg-white border-[1.5px] border-[#E1E8F0] rounded-[10px]  text-[15px] text-[#1A2A3A] outline-none transition-all duration-200 ease-in-out placeholder:text-[#6B7B8D] placeholder:opacity-60 focus:border-[#3498DB] focus:shadow-[0_0_0_3px_rgba(52,152,219,0.08)]"
                      placeholder="Password saat ini"
                      required
                    />
                    <button type="button" className="absolute right-3 bg-none border-none text-[#6B7B8D] cursor-pointer flex items-center p-1 transition-colors duration-200 hover:text-[#3498DB]" onClick={() => setShowOldPass(!showOldPass)}>
                      {showOldPass ? <IconEyeOff size={17} /> : <IconEye size={17} />}
                    </button>
                  </div>
                </div>

                <div className="mb-5">
                  <label className="block  text-[11px] font-medium tracking-[0.04em] uppercase text-[#6B7B8D] mb-2">Password Baru</label>
                  <div className="relative flex items-center">
                    <span className="absolute left-3.5 text-[#6B7B8D] pointer-events-none flex items-center">
                      <IconLock size={18} />
                    </span>
                    <input
                      type={showNewPass ? "text" : "password"}
                      className="w-full py-3 pr-3.5 pl-11 bg-white border-[1.5px] border-[#E1E8F0] rounded-[10px]  text-[15px] text-[#1A2A3A] outline-none transition-all duration-200 ease-in-out placeholder:text-[#6B7B8D] placeholder:opacity-60 focus:border-[#3498DB] focus:shadow-[0_0_0_3px_rgba(52,152,219,0.08)]"
                      placeholder="Password baru"
                      required
                    />
                    <button type="button" className="absolute right-3 bg-none border-none text-[#6B7B8D] cursor-pointer flex items-center p-1 transition-colors duration-200 hover:text-[#3498DB]" onClick={() => setShowNewPass(!showNewPass)}>
                      {showNewPass ? <IconEyeOff size={17} /> : <IconEye size={17} />}
                    </button>
                  </div>
                </div>

                <div className="mb-5">
                  <label className="block  text-[11px] font-medium tracking-[0.04em] uppercase text-[#6B7B8D] mb-2">Konfirmasi Password Baru</label>
                  <div className="relative flex items-center">
                    <span className="absolute left-3.5 text-[#6B7B8D] pointer-events-none flex items-center">
                      <IconLock size={18} />
                    </span>
                    <input
                      type={showConfirmPass ? "text" : "password"}
                      className="w-full py-3 pr-3.5 pl-11 bg-white border-[1.5px] border-[#E1E8F0] rounded-[10px]  text-[15px] text-[#1A2A3A] outline-none transition-all duration-200 ease-in-out placeholder:text-[#6B7B8D] placeholder:opacity-60 focus:border-[#3498DB] focus:shadow-[0_0_0_3px_rgba(52,152,219,0.08)]"
                      placeholder="Ulangi password baru"
                      required
                    />
                    <button type="button" className="absolute right-3 bg-none border-none text-[#6B7B8D] cursor-pointer flex items-center p-1 transition-colors duration-200 hover:text-[#3498DB]" onClick={() => setShowConfirmPass(!showConfirmPass)}>
                      {showConfirmPass ? <IconEyeOff size={17} /> : <IconEye size={17} />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#3498DB] border-none rounded-[10px]  text-[13px] font-medium tracking-[0.06em] uppercase text-white cursor-pointer mt-3 transition-all duration-200 ease-in-out shadow-[0_2px_8px_rgba(52,152,219,0.3)] hover:bg-[#2471A3] hover:-translate-y-px hover:shadow-[0_4px_12px_rgba(52,152,219,0.4)] active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  Simpan Password Baru
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
