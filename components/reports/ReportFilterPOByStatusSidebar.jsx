"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { useForm } from "react-hook-form"

import { itemService } from "@/service/itemService"

export default function ReportFilterPOByStatusSidebar({
    onProcess
}) {

    const [statusOpen, setStatusOpen] = useState(false)

    const [open, setOpen] =
        useState(false)

    const [warehouses, setWarehouses] =
        useState([])

    const [items, setItems] =
        useState([])

    const [warehouseOpen, setWarehouseOpen] =
        useState(false)

    const [itemOpen, setItemOpen] =
        useState(false)

    const [warehouseSearch, setWarehouseSearch] =
        useState("")

    const [itemSearch, setItemSearch] =
        useState("")

    const warehouseRef = useRef(null)
    const itemRef = useRef(null)
    const statusRef = useRef(null)

    const {
        register,
        watch,
        handleSubmit,
        reset,
        setValue
    } = useForm({
        defaultValues: {
            from_date: "",
            to_date: "",
            warehouse_ids: [],
            item_ids: [],
            status: []
        }
    })

    const values = watch()

    useEffect(() => {

        fetchWarehouse()
        fetchItems()

    }, [])

    useEffect(() => {

        const warehouseIds =
            values.warehouse_ids

        if (
            warehouseIds &&
            warehouseIds.length > 0
        ) {

            fetchItemByWarehouse(
                warehouseIds[0]
            )

        } else {

            fetchItems()
        }

    }, [values.warehouse_ids])

    useEffect(() => {

        const handleClickOutside =
            (event) => {

                if (
                    warehouseRef.current &&
                    !warehouseRef.current.contains(
                        event.target
                    )
                ) {
                    setWarehouseOpen(false)
                }

                if (
                    itemRef.current &&
                    !itemRef.current.contains(
                        event.target
                    )
                ) {
                    setItemOpen(false)
                }

                if (
                    statusRef.current &&
                    !statusRef.current.contains(
                        event.target
                    )
                ) {
                    setStatusOpen(false)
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

    const fetchWarehouse =
        async () => {

            const response =
                await warehouseService.getAll()

            setWarehouses(
                response.data || []
            )
        }

    const fetchItems =
        async () => {

            const response =
                await itemService.getAll()

            setItems(
                response.data || []
            )
        }

    const fetchItemByWarehouse =
        async (id) => {

            const response =
                await itemService
                    .getByWarehouse(id)

            setItems(
                response.data || []
            )
        }

    const filteredWarehouses =
        useMemo(() => {

            return warehouses.filter(
                (item) =>
                    item.name
                        ?.includes(
                            warehouseSearch
                        )
            )

        }, [
            warehouses,
            warehouseSearch
        ])

    const filteredItems =
        useMemo(() => {

            return items.filter(
                (item) =>
                    item.item_name
                        ?.includes(
                            itemSearch
                        )
            )

        }, [
            items,
            itemSearch
        ])

    const selectedWarehouseNames =
        warehouses
            .filter((warehouse) =>
                values
                    .warehouse_ids
                    ?.includes(
                        String(
                            warehouse.id
                        )
                    )
            )
            .map(
                (warehouse) =>
                    warehouse.name
            )

    const selectedItemNames =
        items
            .filter((item) =>
                values
                    .item_ids
                    ?.includes(
                        String(
                            item.id
                        )
                    )
            )
            .map(
                (item) =>
                    item.item_name
            )

    const toggleWarehouse =
        (id) => {

            const current =
                values.warehouse_ids || []

            if (
                current.includes(
                    String(id)
                )
            ) {

                setValue(
                    "warehouse_ids",
                    current.filter(
                        (item) =>
                            item !==
                            String(id)
                    )
                )

            } else {

                setValue(
                    "warehouse_ids",
                    [
                        ...current,
                        String(id)
                    ]
                )
            }
        }

    const toggleItem =
        (id) => {

            const current =
                values.item_ids || []

            if (
                current.includes(
                    String(id)
                )
            ) {

                setValue(
                    "item_ids",
                    current.filter(
                        (item) =>
                            item !==
                            String(id)
                    )
                )

            } else {

                setValue(
                    "item_ids",
                    [
                        ...current,
                        String(id)
                    ]
                )
            }
        }

    const onSubmit =
        (data) => {

            const payload = {

                from_date:
                    data.from_date,

                to_date:
                    data.to_date
            }

            if (
                data.warehouse_ids?.length > 0
            ) {

                payload.warehouse_ids =
                    data.warehouse_ids.map(
                        Number
                    )
            }

            if (
                data.item_ids?.length > 0
            ) {

                payload.item_ids =
                    data.item_ids.map(
                        Number
                    )
            }

            if (
                data.status?.length > 0
            ) {

                payload.status =
                    data.status
            }

            onProcess(payload)

            setOpen(false)
        }

    const handleReset =
        () => {

            reset({
                from_date: "",
                to_date: "",
                warehouse_ids: [],
                item_ids: [],
                status: []
            })

            onProcess(null)
        }

    return (
        <>

            <button
                onClick={() =>
                    setOpen(true)
                }
                className="
                    px-4
                    py-2
                    rounded-xl
                    border
                    bg-white
                    hover:bg-gray-50
                    transition
                    text-sm
                    font-medium
                "
            >
                Filters
            </button>

            {/* Backdrop */}

            {open && (

                <div
                    onClick={() =>
                        setOpen(false)
                    }
                    className="
                        fixed
                        inset-0
                        bg-black/30
                        z-40
                    "
                />

            )}


            <div
                className={`
                    fixed
                    top-0
                    right-0
                    pt-40
                    h-screen
                    w-[380px]
                    bg-white
                    z-50
                    shadow-2xl
                    transition-transform
                    duration-300
                    flex
                    flex-col
                    ${open
                        ? "translate-x-0"
                        : "translate-x-full"
                    }
                `}
            >

                {/* Header */}

                <div
                    className="
                        px-6
                        py-5
                        border-b
                        flex
                        items-center
                        justify-between
                    "
                >

                    <div>

                        <h2
                            className="
                                text-lg
                                font-semibold
                            "
                        >
                            Report Filters
                        </h2>

                        <p
                            className="
                                text-sm
                                text-gray-500
                                mt-1
                            "
                        >
                            Filter purchase
                            order report
                        </p>

                    </div>

                    <button
                        onClick={() =>
                            setOpen(false)
                        }
                        className="
                            text-gray-500
                            hover:text-black
                        "
                    >
                        ✕
                    </button>

                </div>

                {/* Body */}

                <form
                    id="filter-form"
                    onSubmit={
                        handleSubmit(
                            onSubmit
                        )
                    }
                    className="
                        flex-1
                        overflow-y-auto
                        p-6
                        space-y-6
                    "
                >

                    {/* Date */}

                    <div>

                        <label
                            className="
                                block
                                text-sm
                                font-medium
                                mb-2
                            "
                        >
                            From Date
                        </label>

                        <input
                            type="date"
                            {...register(
                                "from_date"
                            )}
                            className="
                                w-full
                                border
                                rounded-xl
                                px-3
                                py-2.5
                                bg-white
                            "
                        />

                    </div>

                    <div>

                        <label
                            className="
                                block
                                text-sm
                                font-medium
                                mb-2
                            "
                        >
                            To Date
                        </label>

                        <input
                            type="date"
                            {...register(
                                "to_date"
                            )}
                            className="
                                w-full
                                border
                                rounded-xl
                                px-3
                                py-2.5
                                bg-white
                            "
                        />

                    </div>

                    {/* Warehouse */}

                    <div ref={warehouseRef}>

                        <label
                            className="
                                block
                                text-sm
                                font-medium
                                mb-2
                            "
                        >
                            Warehouse
                        </label>

                        <button
                            type="button"
                            onClick={() =>
                                setWarehouseOpen(
                                    !warehouseOpen
                                )
                            }
                            className="
                                w-full
                                border
                                rounded-xl
                                px-3
                                py-2.5
                                bg-white
                                text-left
                                min-h-[44px]
                            "
                        >

                            {selectedWarehouseNames
                                .length > 0
                                ? selectedWarehouseNames.join(", ")
                                : "Select warehouse"}

                        </button>

                        {warehouseOpen && (

                            <div
                                className="
                                    mt-2
                                    border
                                    rounded-xl
                                    bg-white
                                    shadow-lg
                                    p-3
                                "
                            >

                                <input
                                    type="text"
                                    placeholder="Search warehouse..."
                                    value={
                                        warehouseSearch
                                    }
                                    onChange={(e) =>
                                        setWarehouseSearch(
                                            e.target.value
                                        )
                                    }
                                    className="
                                        w-full
                                        border
                                        rounded-lg
                                        px-3
                                        py-2
                                        mb-3
                                    "
                                />

                                <div
                                    className="
                                        max-h-52
                                        overflow-y-auto
                                        space-y-2
                                    "
                                >

                                    {filteredWarehouses.map(
                                        (
                                            warehouse
                                        ) => (

                                            <label
                                                key={
                                                    warehouse.id
                                                }
                                                className="
                                                    flex
                                                    items-center
                                                    gap-3
                                                    px-2
                                                    py-2
                                                    rounded-lg
                                                    hover:bg-gray-50
                                                    cursor-pointer
                                                "
                                            >

                                                <input
                                                    type="checkbox"
                                                    checked={
                                                        values
                                                            .warehouse_ids
                                                            ?.includes(
                                                                String(
                                                                    warehouse.id
                                                                )
                                                            )
                                                    }
                                                    onChange={() =>
                                                        toggleWarehouse(
                                                            warehouse.id
                                                        )
                                                    }
                                                />

                                                <span
                                                    className="
                                                        text-sm
                                                    "
                                                >
                                                    {
                                                        warehouse.name
                                                    }
                                                </span>

                                            </label>

                                        )
                                    )}

                                </div>

                            </div>

                        )}

                    </div>

                    {/* Item */}

                    <div ref={itemRef}>

                        <label
                            className="
                                block
                                text-sm
                                font-medium
                                mb-2
                            "
                        >
                            Items
                        </label>

                        <button
                            type="button"
                            onClick={() =>
                                setItemOpen(
                                    !itemOpen
                                )
                            }
                            className="
                                w-full
                                border
                                rounded-xl
                                px-3
                                py-2.5
                                bg-white
                                text-left
                                min-h-[44px]
                            "
                        >

                            {selectedItemNames
                                .length > 0
                                ? selectedItemNames.join(", ")
                                : "Select items"}

                        </button>

                        {itemOpen && (

                            <div
                                className="
                                    mt-2
                                    border
                                    rounded-xl
                                    bg-white
                                    shadow-lg
                                    p-3
                                "
                            >

                                <input
                                    type="text"
                                    placeholder="Search item..."
                                    value={
                                        itemSearch
                                    }
                                    onChange={(e) =>
                                        setItemSearch(
                                            e.target.value
                                        )
                                    }
                                    className="
                                        w-full
                                        border
                                        rounded-lg
                                        px-3
                                        py-2
                                        mb-3
                                    "
                                />

                                <div
                                    className="
                                        max-h-52
                                        overflow-y-auto
                                        space-y-2
                                    "
                                >

                                    {filteredItems.map(
                                        (
                                            item
                                        ) => (

                                            <label
                                                key={
                                                    item.id
                                                }
                                                className="
                                                    flex
                                                    items-center
                                                    gap-3
                                                    px-2
                                                    py-2
                                                    rounded-lg
                                                    hover:bg-gray-50
                                                    cursor-pointer
                                                "
                                            >

                                                <input
                                                    type="checkbox"
                                                    checked={
                                                        values
                                                            .item_ids
                                                            ?.includes(
                                                                String(
                                                                    item.id
                                                                )
                                                            )
                                                    }
                                                    onChange={() =>
                                                        toggleItem(
                                                            item.id
                                                        )
                                                    }
                                                />

                                                <span
                                                    className="
                                                        text-sm
                                                    "
                                                >
                                                    {
                                                        item.item_name
                                                    }
                                                </span>

                                            </label>

                                        )
                                    )}

                                </div>

                            </div>

                        )}

                    </div>

                    {/* Status */}

                    <div ref={statusRef}>

                        <label
                            className="
            block
            text-sm
            font-medium
            mb-2
        "
                        >
                            Status
                        </label>

                        <button
                            type="button"
                            onClick={() =>
                                setStatusOpen(
                                    !statusOpen
                                )
                            }
                            className="
            w-full
            border
            rounded-xl
            px-3
            py-2.5
            bg-white
            text-left
            min-h-[44px]
        "
                        >

                            {values.status?.length > 0
                                ? values.status.join(", ")
                                : "Select status"}

                        </button>

                        {statusOpen && (

                            <div
                                className="
                mt-2
                border
                rounded-xl
                bg-white
                shadow-lg
                p-3
            "
                            >

                                <div
                                    className="
                    max-h-52
                    overflow-y-auto
                    space-y-2
                "
                                >

                                    {[
                                        "CREATED",
                                        "PROCESSED",
                                        "PARTIAL_RECEIVED",
                                        "COMPLETED",
                                        "CLOSED"
                                    ].map(
                                        (
                                            status
                                        ) => (

                                            <label
                                                key={
                                                    status
                                                }
                                                className="
                                flex
                                items-center
                                gap-3
                                px-2
                                py-2
                                rounded-lg
                                hover:bg-gray-50
                                cursor-pointer
                            "
                                            >

                                                <input
                                                    type="checkbox"
                                                    value={
                                                        status
                                                    }
                                                    {
                                                    ...register(
                                                        "status"
                                                    )
                                                    }
                                                />

                                                <span
                                                    className="
                                    text-sm
                                "
                                                >
                                                    {status}
                                                </span>

                                            </label>

                                        )
                                    )}

                                </div>

                            </div>

                        )}

                    </div>

                </form>

                {/* Footer */}

                <div
                    className="
                        border-t
                        p-6
                        flex
                        gap-3
                    "
                >

                    <button
                        type="button"
                        onClick={
                            handleReset
                        }
                        className="
                            flex-1
                            border
                            rounded-xl
                            py-3
                            text-sm
                            font-medium
                            hover:bg-gray-50
                        "
                    >
                        Reset
                    </button>

                    <button
                        type="submit"
                        form="filter-form"
                        className="
                            flex-1
                            rounded-xl
                            py-3
                            bg-blue-600
                            hover:bg-blue-700
                            text-white
                            text-sm
                            font-medium
                        "
                    >
                        Process Report
                    </button>

                </div>

            </div>

        </>
    )
}