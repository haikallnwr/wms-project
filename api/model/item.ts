import { Prisma } from "@prisma/client"
import { LogResponse } from "./management"

type itemPayload = Prisma.itemsGetPayload<{
    include: {
        category: true
    }
}>

type categoryItemPayload = Prisma.item_categoriesGetPayload<{
    include: {
        items: true
    }
}>

export type CategoryItemRegister = {
    category_name: string
    description: string
}

export type CategoryItemUpdate = {
    category_name?: string
    description?: string
}

export type ItemRegister = {
    sku: string
    item_name: string
    item_brand: string
    category_id: number
    uom: string
    begin_stock: number
}

export type ItemUpdate = {
    sku?: string
    item_name?: string
    item_brand?: string
    category_id?: number
    uom?: string
    begin_stock?: string
}

export type ItemResponse = {
    id: number
    sku: string
    item_name: string
    item_brand: string
    uom: string
    current_stock: number
    begin_stock: number
    category_name: string
    isActive: boolean
    created_at: Date
    updated_at: Date
    logs?: LogResponse[]
}

export type ItemUsed = {
    item_id: number
    reason: string
    qty: number
    warehouse_id: number
}

export function toItemResponse(item: itemPayload, logs?: LogResponse[]): ItemResponse {
    return {
        id: item.id,
        sku: item.sku,
        item_name: item.item_name,
        item_brand: item.item_brand,
        uom: item.uom,
        current_stock: item.current_stock,
        begin_stock: item.begin_stock,
        category_name: item.category.category_name,
        isActive: item.isActive as boolean,
        created_at: item.created_at,
        updated_at: item.updated_at,
        logs: logs
    }
}

export function toItemResponseGetAll(items: itemPayload[]): ItemResponse[] {
    return items.map((item) => ({
        id: item.id,
        sku: item.sku,
        item_name: item.item_name,
        item_brand: item.item_brand,
        uom: item.uom,
        current_stock: item.current_stock,
        begin_stock: item.begin_stock,
        category_name: item.category.category_name,
        isActive: item.isActive as boolean,
        created_at: item.created_at,
        updated_at: item.updated_at
    }))
}