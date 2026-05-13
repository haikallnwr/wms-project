"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { itemService } from "@/service/itemService"
import MultiSelectCustom from "../ui/multiSelect"
import { supplierService } from "@/service/supplierService"
import { warehouseService } from "@/service/warehouseService"


export default function ReportFilterReceiveItem({ onProcess }) {

    const [open, setOpen] = useState(false)
    const [items, setItems] = useState([])
    const [warehouses, setWarehouses] = useState([])
    const [suppliers, setSuppliers] = useState([])

    const {
        register,
        handleSubmit,
        reset,
        setValue,
        watch
    } = useForm({
        defaultValues: {
            from_date: "",
            to_date: "",
            item_ids: [],
            warehouse_ids: [],
            supplier_ids: []

        }
    })

    const selectedItemIds = watch("item_ids") ?? []
    const selectedWarehouseIds = watch("warehouse_ids") ?? []
    const selectedSupplierIds = watch("supplier_ids") ?? []

    useEffect(() => {
        fetchItems()
        fetchWarehouse()
        fetchSuppliers()
    }, [])

    const fetchItems = async () => {
        const response = await itemService.getAll()
        setItems(response.data || [])
    }

    const fetchWarehouse = async () => {
        const response = await warehouseService.getAll()
        setWarehouses(response.data || [])
    }

    const fetchSuppliers = async () => {
        const response = await supplierService.getAll()
        setSuppliers(response.data || [])
    }

    const onSubmit = (data) => {
        if (!data.from_date || !data.to_date) {
            alert("From date & to date wajib diisi")
            return
        }

        const payload = { from_date: data.from_date, to_date: data.to_date }

        if (data.item_ids?.length > 0) {
            payload.item_ids = data.item_ids
        }

        if (data.warehouse_ids?.length > 0) {
            payload.warehouse_ids = data.warehouse_ids
        }

        if (data.supplier_ids?.length > 0) {
            payload.supplier_ids = data.supplier_ids
        }

        onProcess(payload)
        setOpen(false)
    }

    const handleReset = () => {
        reset({
            from_date: "",
            to_date: "",
            item_ids: [],
            warehouse_ids: [],
            supplier_ids: []
        })
        onProcess(null)
    }

    return (
        <>
            <button onClick={() => setOpen(true)} className="px-4 py-2 rounded-lg border border-blue-200 bg-blue-600 hover:bg-blue-800 text-white transition text-sm font-medium">
                Filters
            </button>

            {open && (
                <div onClick={() => setOpen(false)} className="fixed inset-0 bg-black/30 z-[99]" />
            )}

            <div className={`fixed top-0 right-0 h-full w-full sm:sm:w-[380px] bg-white z-[100] bg-white shadow-2xl transition-transform duration-300 flex flex-col ${open ? "translate-x-0" : "translate-x-full"}`}>
                <div className="px-6 py-5 border-b flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-semibold">
                            Report Filters
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">
                            Filter purchase order report
                        </p>
                    </div>
                    <button onClick={() => setOpen(false)} className="w-8 h-8 text-gray-500 hover:text-black">
                        ✕
                    </button>
                </div>

                <form id="filter-form" onSubmit={handleSubmit(onSubmit)} className="flex-1 overflow-y-auto p-6 space-y-5">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="relative group">
                            <label className="block text-xs font-semibold tracking-wide text-gray-500 uppercase mb-1.5 transition-colors group-focus-within:text-indigo-500">
                                From Date
                            </label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-400 pointer-events-none transition-colors">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </span>
                                <input
                                    type="date"
                                    {...register("from_date")}
                                    onClick={(e) => e.target.showPicker?.()}
                                    className="w-full pl-9 pr-3 py-2.5 text-sm text-gray-700 border rounded-lg
                                        transition-all duration-200 outline-none appearance-none cursor-pointer
                                        hover:border-gray-300 hover:bg-white
                                        focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100
                                        [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:cursor-pointer"
                                />
                            </div>
                        </div>
                        <div className="relative group">
                            <label className="block text-xs font-semibold tracking-wide text-gray-500 uppercase mb-1.5 transition-colors group-focus-within:text-indigo-500">
                                To Date
                            </label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-400 pointer-events-none transition-colors">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </span>
                                <input
                                    type="date"
                                    {...register("to_date")}
                                    onClick={(e) => e.target.showPicker?.()}
                                    className="w-full pl-9 pr-3 py-2.5 text-sm text-gray-700  border rounded-lg
                                        transition-all duration-200 outline-none appearance-none cursor-pointer
                                        hover:border-gray-300 hover:bg-white
                                        focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100
                                        [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:cursor-pointer"
                                />
                            </div>
                        </div>
                    </div>

                    <MultiSelectCustom
                        label="Items"
                        name="item_ids"
                        placeholder="Select items..."
                        options={items.map((item) => ({
                            value: item.id,
                            label: item.item_name,
                        }))}
                        value={selectedItemIds}
                        onChange={(vals) => setValue("item_ids", vals)}
                    />

                    <MultiSelectCustom
                        label="Warehouses"
                        name="warehouse_ids"
                        placeholder="Select warehouse..."
                        options={warehouses.map((item) => ({
                            value: item.id,
                            label: item.name,
                        }))}
                        value={selectedWarehouseIds}
                        onChange={(vals) => setValue("warehouse_ids", vals)}
                    />

                    <MultiSelectCustom
                        label="Supplier"
                        name="supplier_ids"
                        placeholder="Select warehouse..."
                        options={suppliers.map((item) => ({
                            value: item.id,
                            label: item.name,
                        }))}
                        value={selectedSupplierIds}
                        onChange={(vals) => setValue("supplier_ids", vals)}
                    />
                </form>

                <div className="border-t p-6 flex gap-3 shink-0">
                    <button type="button" onClick={handleReset} className="flex-1 border rounded-lg py-3 text-sm font-medium hover:bg-gray-50">
                        Reset
                    </button>
                    <button type="submit" form="filter-form" className="flex-1 rounded-lg py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium">
                        Process Report
                    </button>
                </div>
            </div>
        </>
    )
}