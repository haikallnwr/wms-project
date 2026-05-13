"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { useForm } from "react-hook-form"
import { itemService } from "@/service/itemService"

export default function ReportFilterPOByItemSidebar({ onProcess }) {

    const [open, setOpen] = useState(false)
    const [items, setItems] = useState([])
    const [itemOpen, setItemOpen] = useState(false)
    const [itemSearch, setItemSearch] = useState("")
    const [selectedItemIds, setSelectedItemIds] = useState([])
    const itemRef = useRef(null)

    const {
        register,
        handleSubmit,
        reset
    } = useForm({
        defaultValues: {
            from_date: "",
            to_date: ""
        }
    })
    useEffect(() => {
        fetchItems()
    }, [])

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                itemRef.current &&
                !itemRef.current.contains(event.target)
            ) {
                setItemOpen(false)
            }

        }
        document.addEventListener(
            "mousedown",
            handleClickOutside
        )
        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            )
        }
    }, [])

    const fetchItems = async () => {
        const response = await itemService.getAll()
        setItems(response.data || [])
    }

    const filteredItems = useMemo(() => {
        return items.filter((item) => item.item_name?.toLowerCase().includes(itemSearch.toLowerCase()))
    }, [
        items,
        itemSearch
    ])

    const selectedItemNames =
        items.filter((item) => selectedItemIds.includes(item.id)).map((item) => item.item_name)

    const toggleItem = (id) => {
        setSelectedItemIds((prev) => {
            if (prev.includes(id)) {
                return prev.filter((itemId) => itemId !== id)
            }
            return [...prev, id]
        })
    }

    const onSubmit = (data) => {
        if (!data.from_date || !data.to_date) {
            alert("From date & to date wajib diisi")
            return
        }

        const payload = { from_date: data.from_date, to_date: data.to_date}

        if (selectedItemIds.length > 0) {
            payload.item_ids = selectedItemIds
        }
        onProcess(payload)
        setOpen(false)

    }

    const handleReset = () => {
        reset({
            from_date: "",
            to_date: ""
        })
        setSelectedItemIds([])
        onProcess(null)

    }

    return (
        <>
            <button onClick={() => setOpen(true)} className="px-4 py-2 rounded-lg border bg-white hover:bg-gray-50 transition text-sm font-medium">
                Filters
            </button>

            {open && (
                <div onClick={() => setOpen(false)} className="fixed inset-0 bg-black/30 z-40" />
            )}

            <div className={`fixed top-0 right-0 h-screen w-[380px] pt-42 bg-white z-50 shadow-2xl transition-transform duration-300 flex flex-col ${open ? "translate-x-0" : "translate-x-full"}`}>
                <div className="px-6 py-5 border-b flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-semibold">
                            Report Filters
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">
                            Filter purchase order report
                        </p>
                    </div>
                    <button onClick={() => setOpen(false)} className="text-gray-500 hover:text-black">
                        ✕
                    </button>
                </div>
                <form id="filter-form" onSubmit={handleSubmit(onSubmit)} className="flex-1 overflow-y-auto p-6 space-y-5">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-2">
                                From Date
                            </label>
                            <input type="date" {...register("from_date")} className="w-full border rounded-lg px-3 py-2.5 bg-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">
                                To Date
                            </label>
                            <input type="date" {...register("to_date")} className="w-full border rounded-lg px-3 py-2.5 bg-white" />
                        </div>
                    </div>
                    <div ref={itemRef}>
                        <label className="block text-sm font-medium mb-2">
                            Items
                        </label>
                        <button type="button" onClick={() => setItemOpen(!itemOpen)} className="w-full border rounded-lg px-3 py-2.5 bg-white text-left min-h-[44px]">
                            <div className="flex flex-wrap gap-2">
                                {selectedItemNames.length > 0 ? (
                                    selectedItemNames.map((name) => (
                                        <div key={name} className="px-2.5 py-1 rounded-md bg-blue-100 text-blue-700 text-xs border border-blue-200">
                                            {name}
                                        </div>
                                    ))
                                ) : (

                                    <span className="text-sm text-gray-500">
                                        Select items
                                    </span>
                                )}
                            </div>
                        </button>
                        {itemOpen && (
                            <div className="mt-2 border rounded-xl bg-white shadow-lg p-3 space-y-3">
                                <input type="text" placeholder="Search item..." value={itemSearch} onChange={(e) => setItemSearch(e.target.value)} className="w-full border rounded-lg px-3 py-2" />
                                <div className="max-h-60 overflow-y-auto space-y-1">
                                    {filteredItems.map((item) => {
                                        const selected =
                                            selectedItemIds.includes(
                                                item.id
                                            )
                                        return (
                                            <button
                                                type="button"
                                                key={item.id}
                                                onClick={() =>
                                                    toggleItem(item.id)
                                                }
                                                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg border transition text-sm ${selected ? "bg-blue-50 border-blue-300 text-blue-700" : "bg-white hover:bg-gray-50 border-gray-200"}`}
                                            >
                                                <span className="truncate">
                                                    {item.item_name}
                                                </span>

                                                {selected && (
                                                    <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                                                )}
                                            </button>
                                        )

                                    })}
                                    {filteredItems.length === 0 && (
                                        <div className="text-sm text-gray-500 text-center py-4">
                                            No items found
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </form>

                <div className="border-t p-6 flex gap-3">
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