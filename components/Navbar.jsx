"use client";

import Link from "next/link";
import ToggleTheme from "./ToggleTheme";
import { usePathname } from "next/navigation";
import { IconRollercoasterFilled, IconBell, IconHome, IconForklift, IconSettingsSpark, IconCashRegister, IconReportAnalytics, IconUserShield, IconPackageImport, IconChevronDown, IconMenu2Filled, IconXFilled, IconLogout, IconPackage } from "@tabler/icons-react";
import { useEffect, useState, useRef } from "react";
import { useSession, signOut } from "next-auth/react";
import { capitalize, firstTwoName } from "@/lib/helper";

export default function Navbar({ serverSession }) {
  const [isDropDown, setIsDropDown] = useState(false);
  const [profileDropDown, setProfileDropDown] = useState(false);
  const [reportDropDown, setReportDropDown] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const managementDropDownRef = useRef(null);
  const profileDropDownRef = useRef(null);
  const reportDropDownRef = useRef(null);

  const { data: clientSession } = useSession();
  const user = clientSession?.user || serverSession?.user;
  const userRole = user?.role;
  const isAdmin = userRole === "ADMINISTRATOR";
  const isLogistic = userRole === "LOGISTIK";

  const pathname = usePathname();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsDropDown(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (managementDropDownRef.current && !managementDropDownRef.current.contains(event.target)) {
        setIsDropDown(false);
      }

      if (profileDropDownRef.current && !profileDropDownRef.current.contains(event.target)) {
        setProfileDropDown(false);
      }

      if (reportDropDownRef.current && !reportDropDownRef.current.contains(event.target)) {
        setReportDropDown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className="relative flex flex-col justify-between text-md bg-white dark:bg-zinc-800 z-99">
      {/* First Row Navbar*/}
      <div className="flex justify-between items-center px-4 md:px-12 xl:px-18  py-4 border-b border-gray-200 dark:border-zinc-700">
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
          <li ref={profileDropDownRef} className="relative">
            <button onClick={() => setProfileDropDown((prev) => !prev)} className="flex items-center gap-2 cursor-pointer">
              <div className="p-2 bg-sky-700 rounded-lg text-white">
                <IconUserShield size={20} />
              </div>
              <div className="hidden md:flex flex-col items-start hover:text-zinc-800 hover:dark:text-zinc-100 transition-all duration-300">
                <h2 className="text-sm font-medium">{firstTwoName(user?.name)}</h2>
                <p className="text-[13px]">{capitalize(user?.role)}</p>
              </div>
            </button>

            <ul className={`hidden md:block md:absolute w-full rounded-md md:mt-3 border border-zinc-400/25 dark:border-zinc-600/25 bg-white dark:bg-zinc-800 overflow-hidden z-10 text-sm  transition-all duration-300 origin-top ${profileDropDown ? "opacity-100 scale-100 translate-y-0 visible" : "opacity-0 scale-95 -translate-y-2 invisible"}`}>
              <li className="pl-11  md:px-4 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-700/25">
                <Link onClick={() => setIsDropDown(false)} href="" className="block w-full">
                  Profile
                </Link>
              </li>
              <hr className="my-2 mx-2 border-zinc-400/25" />
              <li className="pl-11 md:px-4 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-700/25">
                <Link
                  onClick={() => {
                    signOut();
                  }}
                  href=""
                  className="flex items-center gap-2 justify-between w-full"
                >
                  Logout
                  <span>
                    <IconLogout size={18} />
                  </span>
                </Link>
              </li>
            </ul>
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
        <ul className="flex flex-col md:flex-row md:items-center md:gap-2">
          <li onClick={() => setIsMenuOpen(false)} className={` md:py-2 md:border-b-2 ${pathname === "/home" ? "md:border-b-sky-800" : "md:border-b-transparent"}`}>
            <Link href="/home" className={`flex gap-2 items-center py-3 px-4 ${pathname === "/home" ? "rounded-md bg-zinc-100 text-zinc-700 dark:bg-zinc-700/25 dark:text-zinc-200" : "rounded-md hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-700/25 dark:hover:text-zinc-200"} transition-colors duration-200`}>
              <IconHome size={20} stroke={1.5} />
              <span>Home</span>
            </Link>
          </li>
          <li onClick={() => setIsMenuOpen(false)} className={` md:py-2 md:border-b-2 ${pathname === "/inventory" ? "md:border-b-sky-800" : "md:border-b-transparent"}`}>
            <Link href="/inventory" className={`flex gap-2 items-center py-3 px-4 ${pathname === "/inventory" ? "rounded-md bg-zinc-100 text-zinc-700 dark:bg-zinc-700/25 dark:text-zinc-200" : "rounded-md hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-700/25 dark:hover:text-zinc-200"} transition-colors duration-200`}>
              <IconForklift size={20} stroke={1.5} />
              <span>Inventory</span>
            </Link>
          </li>
          <li onClick={() => setIsMenuOpen(false)} className={` md:py-2 md:border-b-2 ${pathname === "/purchase-order" ? "md:border-b-sky-800" : "md:border-b-transparent"}`}>
            <Link href="/purchase-order" className={`flex gap-2 items-center py-3 px-4 ${pathname === "/purchase-order" ? "rounded-md bg-zinc-100 text-zinc-700 dark:bg-zinc-700/25 dark:text-zinc-200" : "rounded-md hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-700/25 dark:hover:text-zinc-200"} transition-colors duration-200`}>
              <IconCashRegister size={20} stroke={1.5} />
              <span>Purchase Order</span>
            </Link>
          </li>
          <li ref={managementDropDownRef} className={`md:relative md:py-2 md:border-b-2 ${pathname === "/warehouse" || pathname === "/supplier" || pathname === "/user" || pathname === "/category" ? "md:border-b-sky-800" : "md:border-b-transparent"}`}>
            <button onClick={() => setIsDropDown(!isDropDown)} className={`flex gap-2 items-center py-3 px-4 ${pathname === "/warehouse" || pathname === "/supplier" || pathname === "/user" || pathname === "/category" ? "rounded-md bg-zinc-100 text-zinc-700 dark:bg-zinc-700/25 dark:text-zinc-200" : "rounded-md hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-700/25 dark:hover:text-zinc-200"} transition-colors duration-200 cursor-pointer`}>
              <IconSettingsSpark size={20} stroke={1.5} />
              <span className="flex items-center gap-1">
                <span>Management</span>
                <IconChevronDown size={12} />
              </span>
            </button>

            <ul className={`md:block md:absolute w-full rounded-md md:mt-3 md:border border-zinc-400/25 dark:border-zinc-600/25 bg-white dark:bg-zinc-800 overflow-hidden z-10 text-sm transition-all duration-300 ease-in-out origin-top ${isDropDown ? "opacity-100 scale-100 translate-y-0 visible max-h-100" : "opacity-0 scale-95 -translate-y-2 invisible max-h-0"}`}>
              {isAdmin && (
                <li onClick={() => setIsMenuOpen(false)} className="pl-11 md:px-4 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-700/25">
                  <Link onClick={() => setIsDropDown(false)} href="/user" className="block w-full">
                    User
                  </Link>
                </li>
              )}
              <li onClick={() => setIsMenuOpen(false)} className="pl-11 md:px-4 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-700/25">
                <Link onClick={() => setIsDropDown(false)} href="/warehouse" className="block w-full">
                  Warehouse
                </Link>
              </li>
              <li onClick={() => setIsMenuOpen(false)} className="pl-11 md:px-4 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-700/25">
                <Link onClick={() => setIsDropDown(false)} href="/supplier" className="block w-full">
                  Supplier
                </Link>
              </li>
              <li onClick={() => setIsMenuOpen(false)} className="pl-11 md:px-4 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-700/25">
                <Link onClick={() => setIsDropDown(false)} href="/category" className="block w-full">
                  Category
                </Link>
              </li>
              <li onClick={() => setIsMenuOpen(false)} className="pl-11 md:px-4 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-700/25">
                <Link href="" className="block w-full">
                  Setting
                </Link>
              </li>
            </ul>
          </li>
          <li onClick={() => setIsMenuOpen(false)} className={` md:py-2 md:border-b-2 ${pathname === "/items" ? "md:border-b-sky-800" : "md:border-b-transparent"}`}>
            <Link href="/items" className={`flex gap-2 items-center py-3 px-4 ${pathname === "/items" ? "rounded-md bg-zinc-100 text-zinc-700 dark:bg-zinc-700/25 dark:text-zinc-200" : "rounded-md hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-700/25 dark:hover:text-zinc-200"} transition-colors duration-200`}>
              <IconPackage size={20} stroke={1.5} />
              <span>Items</span>
            </Link>
          </li>
          <li onClick={() => setIsMenuOpen(false)} className={` md:py-2 md:border-b-2 ${pathname === "/receive-items" ? "md:border-b-sky-800" : "md:border-b-transparent"}`}>
            <Link href="/receive-items" className={`flex gap-2 items-center py-3 px-4 ${pathname === "/receive-items" ? "rounded-md bg-zinc-100 text-zinc-700 dark:bg-zinc-700/25 dark:text-zinc-200" : "rounded-md hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-700/25 dark:hover:text-zinc-200"} transition-colors duration-200`}>
              <IconPackageImport size={20} stroke={1.5} />
              <span>Receive Items</span>
            </Link>
          </li>
          <li ref={reportDropDownRef} className={`md:relative md:py-2 md:border-b-2 ${pathname === "/report/warehouse" || pathname === "/report/item" || pathname === "/report/status" ? "md:border-b-sky-800" : "md:border-b-transparent"}`}>
            <button
              onClick={() => setReportDropDown(!reportDropDown)}
              className={`flex gap-2 items-center py-3 px-4 ${pathname === "/report/warehouse" || pathname === "/report/item" || pathname === "/report/status" ? "rounded-md bg-zinc-100 text-zinc-700 dark:bg-zinc-700/25 dark:text-zinc-200" : "rounded-md hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-700/25 dark:hover:text-zinc-200"} transition-colors duration-200 cursor-pointer`}
            >
              <IconReportAnalytics size={20} stroke={1.5} />
              <span className="flex items-center gap-1">
                <span>Reports</span>
                <IconChevronDown size={12} />
              </span>
            </button>

            <ul className={`md:absolute w-max rounded-md md:mt-3 md:border border-zinc-400/25 dark:border-zinc-600/25 bg-white dark:bg-zinc-800 overflow-hidden z-10 text-sm transition-all duration-300 ease-in-out origin-top ${reportDropDown ? "opacity-100 scale-100 translate-y-0 visible max-h-100" : "opacity-0 scale-95 -translate-y-2 invisible max-h-0"}`}>
              <li onClick={() => setIsMenuOpen(false)} className="pl-11 md:px-4 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-700/25">
                <Link onClick={() => setReportDropDown(false)} href="/report/warehouse" className="block w-full">
                  Purchase Order by Warehouse
                </Link>
              </li>
              <li onClick={() => setIsMenuOpen(false)} className="pl-11 md:px-4 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-700/25">
                <Link onClick={() => setReportDropDown(false)} href="/report/item" className="block w-full">
                  Purchase Order by Item
                </Link>
              </li>
              <li onClick={() => setIsMenuOpen(false)} className="pl-11 md:px-4 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-700/25">
                <Link onClick={() => setReportDropDown(false)} href="/report/status" className="block w-full">
                  Purchase Order by Status
                </Link>
              </li>
              <li onClick={() => setIsMenuOpen(false)} className="pl-11 md:px-4 py-2 hover:bg-zinc-200 dark:hover:bg-zinc-700/25">
                <Link onClick={() => setReportDropDown(false)} href="/report/receive-item" className="block w-full">
                  Receive Items
                </Link>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </nav>
  );
}