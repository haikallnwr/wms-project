"use client";
import { useItemFetch } from "@/hooks/useItem";

export default function ItemsTable() {
  const { items } = useItemFetch();

  return (
    <div className="w-full rounded-xl border border-zinc-300 overflow-hidden">
      <table className="w-full text-sm">
        <thead className=" border-b border-zinc-300 bg-zinc-50 text-zinc-700 ">
          <tr className="text-left ">
            <th className="py-4 px-4 font-semibold text-center">ID</th>
            <th className="py-4 px-4 font-semibold">Name</th>
            <th className="py-4 px-4 font-semibold">SKU</th>
            <th className="py-4 px-4 font-semibold">Brand</th>
            <th className="py-4 px-4 font-semibold">UOM</th>
            <th className="py-4 px-4 font-semibold">Category</th>
            <th className="py-4 px-4  font-semibold">Warehouse</th>
            <th className="py-4 px-4  font-semibold">Action</th>
          </tr>
        </thead>

        <tbody className=" ">
          {items.map((i) => (
            <tr key={i.id} className="hover:bg-gray-50 transition-colors text-left">
              <td className="py-3 px-4 text-center">{i.id}</td>
              <td className="py-3 px-4">{i.item_name}</td>
              <td className="py-3 px-4 font-medium">{i.sku}</td>
              <td className="py-3 px-4">{i.item_brand}</td>
              <td className="py-3 px-4">{i.uom}</td>
              <td className="py-3 px-4">{i.category_name}</td>
              <td className="py-3 px-4 text-start">
                {i.warehouses.map((w, index) => (
                  <p key={index}>{w.warehouse_name}</p>
                ))}
              </td>
              <td className="py-3 px-4 text-center"></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
