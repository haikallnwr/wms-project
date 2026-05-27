"use client";

import Image from "next/image";
import { useSession } from "next-auth/react";
import PurchaseOrderChart from "@/components/dashboard/PurchaseOrderChart";
import PoStats from "@/components/dashboard/PoStats";

export default function Home() {
  const { data: clientSession } = useSession();
  const user = clientSession?.user;

  return (
    <div className="">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-2 py-8">
        <div className="flex flex-col">
          <h1 className="font-medium text-xl text-zinc-700 dark:text-zinc-200">Dashboard</h1>
          <p className="text-md">Overview statistics</p>
        </div>
      </div>
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 md:col-span-6 border rounded-xl p-6 flex items-center justify-between bg-zinc-50 border-zinc-300 dark:border-zinc-700 dark:bg-zinc-800">
          <div className="flex flex-col gap-12">
            <div>
              <h1 className="text-xl font-medium text-zinc-700 dark:text-zinc-200">Welcome Back, {user?.name?.split(" ")[0]}</h1>
              <p className="dark:text-zinc-400 text-sm">What would you like to manage today?</p>
            </div>
            <div>
              <PoStats />
            </div>
          </div>
          <div className="mr-8">
            <Image src={"/asset-illustrasi-wms.svg"} alt="robot" width={200} height={200} />
          </div>
        </div>
        <div className="col-span-12 md:col-span-3 border  rounded-xl p-4 bg-zinc-50 border-zinc-300 dark:border-zinc-700 dark:bg-zinc-800">
          <h1>Low Stock</h1>
        </div>
        <div className="col-span-12 md:col-span-3 border rounded-xl p-4 bg-zinc-50 border-zinc-300 dark:border-zinc-700 dark:bg-zinc-800">
          <h1>Recent Purchases</h1>
        </div>

        <div className="col-span-12 md:col-span-3 border rounded-xl p-5 bg-zinc-50 border-zinc-300 dark:border-zinc-700 dark:bg-zinc-800">
          <PurchaseOrderChart />
        </div>
      </div>
    </div>
  );
}
