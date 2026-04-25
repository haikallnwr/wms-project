"use client";

import Link from "next/link";
import ToggleTheme from "./ToggleTheme";
import { IconRollercoasterFilled, IconBell, IconMoon, IconHome, IconForklift, IconSettingsSpark, IconCashRegister, IconReportAnalytics, IconUserShield, IconPackageImport, IconChevronDown } from "@tabler/icons-react";
import { useState } from "react";

export default function Navbar() {
  const [isDropDown, setIsDropDown] = useState(false);

  return (
    <nav className="flex flex-col justify-between text-md bg-white dark:bg-zinc-800">
      {/* First Row Navbar*/}
      <div className="flex justify-between items-center px-16 py-4 border-b border-gray-200 dark:border-zinc-700">
        <div>
          <a href="" className="flex items-center gap-2">
            <IconRollercoasterFilled size={26} />
            <span>Gunjaya Warehouse</span>
          </a>
        </div>
        <ul className="flex items-center gap-8">
          <li>
            <ToggleTheme />
          </li>
          <li>
            <button className="relative">
              <div className="absolute w-2.5 h-2.5 ml-5 -mt-2 rounded-full bg-red-500 animate-pulse"></div>
              <IconBell stroke={1.5} />
            </button>
          </li>
          <li>
            <div className="flex items-center gap-2">
              <div className="p-2 bg-emerald-800 rounded-lg text-white">
                <IconUserShield size={20} />
              </div>
              <div>
                <h2 className="text-sm">Username</h2>
                <p className="text-sm">Role</p>
              </div>
            </div>
          </li>
        </ul>
      </div>

      {/* Second Row Navbar*/}
      <div className="px-16 py-4 border-b border-gray-200 dark:border-zinc-700">
        <ul className="flex items-center gap-6">
          <li>
            <Link href="/home" className="flex gap-2 items-center">
              <IconHome size={20} stroke={1.5} />
              <span>Home</span>
            </Link>
          </li>
          <li>
            <Link href="/inventory" className="flex gap-2 items-center">
              <IconForklift size={20} stroke={1.5} />
              <span>Inventory</span>
            </Link>
          </li>
          <li>
            <Link href="purchase-order" className="flex gap-2 items-center">
              <IconCashRegister size={20} stroke={1.5} />
              <span>Purchase Order</span>
            </Link>
          </li>
          <li className="relative">
            <button onClick={() => setIsDropDown(!isDropDown)} className="flex gap-2 items-center">
              <IconSettingsSpark size={20} stroke={1.5} />
              <span className="flex items-center gap-1">
                <span>Management</span>
                <IconChevronDown size={12} />
              </span>
            </button>
            {isDropDown && (
              <ul className="absolute w-full rounded-md mt-4.5 bg-white dark:bg-zinc-800 overflow-hidden ">
                <li className="px-4 py-2 hover:bg-zinc-200">
                  <Link href="/warehouse">Warehouse</Link>
                </li>
                <li className="px-4 py-2 hover:bg-zinc-200">
                  <Link href="/supplier">Supplier</Link>
                </li>
                <li className="px-4 py-2 hover:bg-zinc-200">
                  <Link href="">Setting</Link>
                </li>
              </ul>
            )}
          </li>
          <li>
            <Link href="/receive-items" className="flex gap-2 items-center">
              <IconPackageImport size={20} stroke={1.5} />
              <span>Receive Items</span>
            </Link>
          </li>
          <li>
            <Link href="/report" className="flex gap-2 items-center">
              <IconReportAnalytics size={20} stroke={1.5} />
              <span>Report</span>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
