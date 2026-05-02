"use client";

import Link from "next/link";
import ToggleTheme from "./ToggleTheme";
import { usePathname } from "next/navigation";
import { IconRollercoasterFilled, IconBell, IconMoon, IconHome, IconForklift, IconSettingsSpark, IconCashRegister, IconReportAnalytics, IconUserShield, IconPackageImport, IconChevronDown, IconMenu2Filled, IconXFilled } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import capitalize from "@/lib/utils";

export default function Navbar() {
  const [isDropDown, setIsDropDown] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { user } = useAuth();

  const pathname = usePathname();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsDropDown(false);
  }, [pathname]);

  return (
    <nav className="relative flex flex-col justify-between text-md bg-white dark:bg-zinc-800">
      {/* First Row Navbar*/}
      <div className="flex justify-between items-center px-4 md:px-12 xl:px-16  py-4 border-b border-gray-200 dark:border-zinc-700">
        <div>
          <a href="" className="hidden md:flex items-center gap-2">
            <IconRollercoasterFilled size={26} />
            <span>Gunjaya Warehouse</span>
          </a>
          <button className="md:hidden relative w-6 h-6" onClick={() => setIsMenuOpen((prev) => !prev)}>
            <span className={`absolute inset-0 transition-all duration-200 ${isMenuOpen ? "opacity-0 scale-75 rotate-90" : "opacity-100 scale-100 rotate-0"}`}>
              <IconMenu2Filled />
            </span>

            <span className={`absolute inset-0 transition-all duration-200 ${isMenuOpen ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-75 -rotate-90"}`}>
              <IconXFilled />
            </span>
          </button>
        </div>
        <ul className="flex items-center gap-8">
          <li>
            <ToggleTheme />
          </li>
          <li>
            <button className="relative cursor-pointer">
              <div className="absolute w-2.5 h-2.5 ml-5 -mt-2 rounded-full bg-red-500 animate-pulse"></div>
              <IconBell stroke={1.5} />
            </button>
          </li>
          <li>
            <div className="flex items-center gap-2">
              <div className="p-2 bg-emerald-700 rounded-lg text-white">
                <IconUserShield size={20} />
              </div>
              <div className="hidden md:block">
                <h2 className="text-sm font-medium">{user?.full_name}</h2>
                <p className="text-[13px]">{capitalize(user?.role)}</p>
              </div>
            </div>
          </li>
        </ul>
      </div>

      {/* Second Row Navbar*/}
      <div
        className={`text-sm md:text-md md:px-12 xl:px-16 
    md:static absolute left-0 top-full w-full
    bg-white dark:bg-zinc-800
    border-b border-gray-200 dark:border-zinc-700
    transition-all duration-300 ease-out

    ${isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"}
    
    md:opacity-100 md:translate-y-0 md:pointer-events-auto
  `}
      >
        <ul className="flex flex-col md:flex-row md:items-center md:gap-2 xl:gap-4">
          <li className={` md:py-2 md:border-b-2 ${pathname === "/home" ? "md:border-b-emerald-700" : "md:border-b-transparent"}`}>
            <Link href="/home" className={`flex gap-2 items-center py-3 px-4 ${pathname === "/home" ? "rounded-md bg-zinc-100 text-zinc-700 dark:bg-zinc-700/25 dark:text-zinc-200" : "rounded-md hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-700/25 dark:hover:text-zinc-200"} transition-colors duration-200`}>
              <IconHome size={20} stroke={1.5} />
              <span>Home</span>
            </Link>
          </li>
          <li className={` md:py-2 md:border-b-2 ${pathname === "/inventory" ? "md:border-b-emerald-700" : "md:border-b-transparent"}`}>
            <Link href="/inventory" className={`flex gap-2 items-center py-3 px-4 ${pathname === "/inventory" ? "rounded-md bg-zinc-100 text-zinc-700 dark:bg-zinc-700/25 dark:text-zinc-200" : "rounded-md hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-700/25 dark:hover:text-zinc-200"} transition-colors duration-200`}>
              <IconForklift size={20} stroke={1.5} />
              <span>Inventory</span>
            </Link>
          </li>
          <li className={` md:py-2 md:border-b-2 ${pathname === "/purchase-order" ? "md:border-b-emerald-700" : "md:border-b-transparent"}`}>
            <Link href="purchase-order" className={`flex gap-2 items-center py-3 px-4 ${pathname === "/purchase-order" ? "rounded-md bg-zinc-100 text-zinc-700 dark:bg-zinc-700/25 dark:text-zinc-200" : "rounded-md hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-700/25 dark:hover:text-zinc-200"} transition-colors duration-200`}>
              <IconCashRegister size={20} stroke={1.5} />
              <span>Purchase Order</span>
            </Link>
          </li>
          <li className={`md:relative md:py-2 md:border-b-2 ${pathname === "/warehouse" || pathname === "/supplier" ? "md:border-b-emerald-700" : "md:border-b-transparent"}`}>
            <button onClick={() => setIsDropDown(!isDropDown)} className={`flex gap-2 items-center py-3 px-4 ${pathname === "/warehouse" || pathname === "/supplier" ? "rounded-md bg-zinc-100 text-zinc-700 dark:bg-zinc-700/25 dark:text-zinc-200" : "rounded-md hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-700/25 dark:hover:text-zinc-200"} transition-colors duration-200 cursor-pointer`}>
              <IconSettingsSpark size={20} stroke={1.5} />
              <span className="flex items-center gap-1">
                <span>Management</span>
                <IconChevronDown size={12} />
              </span>
            </button>
            {isDropDown && (
              <ul className="md:absolute w-full rounded-md md:mt-4.5 bg-white dark:bg-zinc-800 overflow-hidden ">
                <li className="pl-11  md:px-4 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-700/25">
                  <Link onClick={() => setIsDropDown(false)} href="/warehouse" className="block w-full">
                    Warehouse
                  </Link>
                </li>
                <li className="pl-11 md:px-4 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-700/25">
                  <Link onClick={() => setIsDropDown(false)} href="/supplier" className="block w-full">
                    Supplier
                  </Link>
                </li>
                <li className="pl-11 md:px-4 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-700/25">
                  <Link href="" className="block w-full">
                    Setting
                  </Link>
                </li>
              </ul>
            )}
          </li>
          <li className={` md:py-2 md:border-b-2 ${pathname === "/receive-items" ? "md:border-b-emerald-700" : "md:border-b-transparent"}`}>
            <Link href="/receive-items" className={`flex gap-2 items-center py-3 px-4 ${pathname === "/receive-items" ? "rounded-md bg-zinc-100 text-zinc-700 dark:bg-zinc-700/25 dark:text-zinc-200" : "rounded-md hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-700/25 dark:hover:text-zinc-200"} transition-colors duration-200`}>
              <IconPackageImport size={20} stroke={1.5} />
              <span>Receive Items</span>
            </Link>
          </li>
          <li className={` md:py-2 md:border-b-2 ${pathname === "/report" ? "md:border-b-emerald-700" : "md:border-b-transparent"}`}>
            <Link href="/report" className={`flex gap-2 items-center py-3 px-4 ${pathname === "/report" ? "rounded-md bg-zinc-100 text-zinc-700 dark:bg-zinc-700/25 dark:text-zinc-200" : "rounded-md hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-700/25 dark:hover:text-zinc-200"} transition-colors duration-200`}>
              <IconReportAnalytics size={20} stroke={1.5} />
              <span>Report</span>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
